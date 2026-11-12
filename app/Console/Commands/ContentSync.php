<?php

declare(strict_types=1);

namespace App\Console\Commands;

use App\Content\Calculators\CalculatorDefinition;
use App\Content\Calculators\CalculatorRegistry;
use App\Content\CategoryCatalog;
use App\Content\Guides\GuideImporter;
use App\Data\Graph\CalculatorGraphData;
use App\Data\Graph\CalculatorNodeData;
use App\Enums\CalculatorStatus;
use App\Models\Calculator;
use App\Models\Category;
use App\Models\Guide;
use Illuminate\Console\Command;
use Illuminate\Support\Carbon;
use Illuminate\Support\Facades\DB;
use RuntimeException;
use Throwable;

/**
 * Materializes calculator definitions and initially registers authored Guides in UX.
 * Repeated unchanged files preserve UX edits and publication state; changed files refuse
 * explicitly so an operator can reconcile them through UX instead of overwriting an author.
 */
class ContentSync extends Command
{
    protected $signature = 'content:sync';

    protected $description = 'Sync calculators and initially register Guides; refuse changed Guide source.';

    public function __construct(private readonly CalculatorRegistry $registry)
    {
        parent::__construct();
    }

    public function handle(): int
    {
        $definitions = $this->registry->all();
        $this->refuseUndeclaredGraphShapes($definitions);

        DB::transaction(function () use ($definitions): void {
            $categories = $this->ensureCategories($definitions);
            $calculators = $this->syncCalculators($definitions, $categories);
            app(GuideImporter::class)->import();
            $guides = Guide::query()->published()->get()->keyBy('slug')->all();
            $this->applyPrimaryGuides($definitions, $calculators, $guides);
        });

        $this->info(sprintf('content:sync — %d calculators, %d guides.', count($definitions), Guide::query()->published()->count()));

        return self::SUCCESS;
    }

    /**
     * Every graph must fit the shape the wire declares ({@see CalculatorGraphData}), member by member, or the client
     * would be handed a value its generated types do not allow. Each node is validated and built on its own first so a
     * failure names it — an unknown `kind`, a control whose `type` no arm claims, an arm missing a member, or a member
     * whose value is outside its type (each class's `rules()`) — and then the whole graph, for its outputs, chart and
     * table. Building alone does not check a list's elements or a TypeScript-only literal, so this validates. Refused
     * before anything is written.
     *
     * @param  list<CalculatorDefinition>  $definitions
     */
    private function refuseUndeclaredGraphShapes(array $definitions): void
    {
        foreach ($definitions as $definition) {
            $graph = $definition->graph();

            foreach ($graph['nodes'] ?? [] as $node) {
                try {
                    CalculatorNodeData::validateAndCreate($node);
                } catch (Throwable $e) {
                    throw new RuntimeException(sprintf(
                        '`%s` (%s) has a node `%s` that does not fit the declared node shape: %s',
                        $definition::class, $definition->key(), $node['id'] ?? '?', $e->getMessage(),
                    ), previous: $e);
                }
            }

            try {
                CalculatorGraphData::validateAndCreate($graph);
            } catch (Throwable $e) {
                throw new RuntimeException(sprintf(
                    '`%s` (%s) has a graph that does not fit the declared graph shape: %s',
                    $definition::class, $definition->key(), $e->getMessage(),
                ), previous: $e);
            }
        }
    }

    /**
     * @param  list<CalculatorDefinition>  $definitions
     * @return array<string, Category>
     */
    private function ensureCategories(array $definitions): array
    {
        $keys = [];
        foreach ($definitions as $definition) {
            $keys[] = $definition->category();
        }

        $categories = [];
        foreach (array_unique($keys) as $key) {
            $categories[$key] = Category::query()->firstOrCreate(
                ['slug' => $key],
                ['name' => CategoryCatalog::nameFor($key)],
            );
        }

        return $categories;
    }

    /**
     * @param  list<CalculatorDefinition>  $definitions
     * @param  array<string, Category>  $categories
     * @return array<string, Calculator>
     */
    private function syncCalculators(array $definitions, array $categories): array
    {
        $calculators = [];
        foreach ($definitions as $definition) {
            $calculator = Calculator::query()->firstOrNew(['slug' => $definition->slug()]);
            $calculator->fill([
                'name' => $definition->name(),
                'summary' => $definition->summary(),
                'key' => $definition->key(),
                'tags' => $definition->tags(),
                'entitlement' => $definition->entitlement(),
                'category_id' => $categories[$definition->category()]->getKey(),
                'status' => $definition->status(),
                'graph' => $definition->graph(),
            ]);

            // Deterministic on re-sync: only stamp a publish moment when the row first appears.
            if ($definition->status() === CalculatorStatus::Published && $calculator->published_at === null) {
                $calculator->published_at = Carbon::now()->subDay();
            }

            $calculator->save();
            $calculators[$definition->slug()] = $calculator;
        }

        return $calculators;
    }

    /**
     * @param  list<CalculatorDefinition>  $definitions
     * @param  array<string, Calculator>  $calculators
     * @param  array<string, Guide>  $guides
     */
    private function applyPrimaryGuides(array $definitions, array $calculators, array $guides): void
    {
        foreach ($definitions as $definition) {
            $guideSlug = $definition->primaryGuide();
            if ($guideSlug === null) {
                continue;
            }

            $calculator = $calculators[$definition->slug()] ?? null;
            $guide = $guides[$guideSlug] ?? Guide::query()->published()->where('slug', $guideSlug)->first();
            if ($calculator === null || $guide === null) {
                continue;
            }

            if ($calculator->primary_guide_id !== $guide->getKey()) {
                $calculator->primary_guide_id = $guide->getKey();
                $calculator->save();
            }
        }
    }
}
