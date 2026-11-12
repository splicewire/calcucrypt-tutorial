<?php

namespace App\Data;

use App\Data\Graph\CalculatorGraphData;
use App\Models\Calculator;
use Illuminate\Database\Eloquent\Builder;
use Schemastud\DataSchemas\Attributes\Title;
use Spatie\LaravelData\Data;
use Spatie\TypeScriptTransformer\Attributes\TypeScript;
use Splicewire\Beam\Particle\Attributes\ParticleResource;

/**
 * The read projection for the `calculators` particle resource, and its declaration site: every
 * published Calculator, addressed by slug, readable by anyone and writable by no one.
 *
 * `graph` is the calculator's node graph (nodes, outputs, and an optional chart and table), declared
 * as {@see CalculatorGraphData} so its client type is generated like every other shape here. The
 * model and the engine keep the array; only this wire member is typed, built from it in project().
 *
 * The attribute declares; the host routes. `routes/api.php` mounts it, and the tool page renders
 * the same projection.
 */
#[ParticleResource(
    key: 'calculators',
    backing: Calculator::class,
    input: false,
    // A guest reads this same class, so `project()` runs for a guest too.
    publicRead: CalculatorSpecData::class,
    includes: ['category'],
    readOnly: true,
    routeKey: 'slug',
)]
#[Title('Calculator')]
#[TypeScript]
class CalculatorSpecData extends Data
{
    public function __construct(
        public string $slug,
        public string $name,
        public ?string $summary,
        public string $key,
        public ?string $category,
        public CalculatorGraphData $graph,
    ) {}

    /**
     * Only live calculators exist on this resource: a draft or expired one is a 404.
     *
     * @param  Builder<Calculator>  $query
     * @return Builder<Calculator>
     */
    public static function scope(Builder $query): Builder
    {
        return $query->published();
    }

    public static function project(Calculator $calculator): self
    {
        return new self(
            slug: $calculator->slug,
            name: $calculator->name,
            summary: $calculator->summary,
            key: $calculator->key,
            category: $calculator->category?->name,
            graph: CalculatorGraphData::from($calculator->graph),
        );
    }
}
