<?php

declare(strict_types=1);

namespace App\Data\Graph;

use Spatie\LaravelData\Attributes\DataCollectionOf;
use Spatie\LaravelData\Data;
use Spatie\LaravelData\Optional;
use Spatie\TypeScriptTransformer\Attributes\TypeScript;

/**
 * A calculator's graph as it crosses the wire: its nodes, the node ids it reports as outputs, and an
 * optional chart and results table.
 *
 * Only the wire is typed. The model cast, the definitions and the PHP engine keep reading and returning
 * the array; {@see \App\Data\CalculatorSpecData::project()} builds this from it, and `content:sync` builds
 * it from every definition so a graph that does not fit fails there, naming the node.
 */
#[TypeScript]
class CalculatorGraphData extends Data
{
    /**
     * @param  list<CalculatorNodeData>  $nodes
     * @param  list<string>  $outputs
     */
    public function __construct(
        #[DataCollectionOf(CalculatorNodeData::class)]
        public array $nodes,
        public array $outputs,
        public ChartSpecData|Optional $chart,
        public TableSpecData|Optional $table,
    ) {}

    /**
     * The member constraints the declared TypeScript type states and PHP's types alone do not; see {@see GraphRules}.
     *
     * @return array<string, list<mixed>>
     */
    public static function rules(): array
    {
        return [
            'nodes' => ['present', 'array', 'list'],
            'outputs' => ['present', 'array', 'list'],
            'outputs.*' => ['string'],
        ];
    }
}
