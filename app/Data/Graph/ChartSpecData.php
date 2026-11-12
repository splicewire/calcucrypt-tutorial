<?php

declare(strict_types=1);

namespace App\Data\Graph;

use Spatie\LaravelData\Attributes\DataCollectionOf;
use Spatie\LaravelData\Data;
use Spatie\LaravelData\Optional;
use Spatie\TypeScriptTransformer\Attributes\TypeScript;

/**
 * A calculator's chart hint. For a collection calculator, `overNode`, `valueNode` and `labelField` chart
 * a vector one bar or slice per row.
 */
#[TypeScript]
class ChartSpecData extends Data
{
    /**
     * @param  list<ChartSeriesData>  $series
     */
    public function __construct(
        public string $type,
        public string|Optional $title,
        public string|Optional $overNode,
        public string|Optional $valueNode,
        public string|Optional $labelField,
        #[DataCollectionOf(ChartSeriesData::class)]
        public array $series,
    ) {}

    /**
     * The member constraints the declared TypeScript type states and PHP's types alone do not; see {@see GraphRules}.
     *
     * @return array<string, list<mixed>>
     */
    public static function rules(): array
    {
        return [
            'type' => ['required', 'string'],
            'title' => ['sometimes', 'string'],
            'overNode' => ['sometimes', 'string'],
            'valueNode' => ['sometimes', 'string'],
            'labelField' => ['sometimes', 'string'],
            'series' => ['present', 'array', 'list'],
        ];
    }
}
