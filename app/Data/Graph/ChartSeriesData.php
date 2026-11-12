<?php

declare(strict_types=1);

namespace App\Data\Graph;

use Spatie\LaravelData\Data;
use Spatie\TypeScriptTransformer\Attributes\TypeScript;

/**
 * One charted series: the node it plots and its legend label.
 */
#[TypeScript]
class ChartSeriesData extends Data
{
    public function __construct(
        public string $id,
        public string $label,
    ) {}

    /**
     * The member constraints the declared TypeScript type states and PHP's types alone do not; see {@see GraphRules}.
     *
     * @return array<string, list<mixed>>
     */
    public static function rules(): array
    {
        return [
            'id' => ['required', 'string'],
            'label' => ['present', 'string'],
        ];
    }
}
