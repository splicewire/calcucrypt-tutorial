<?php

declare(strict_types=1);

namespace App\Data\Graph;

use Spatie\LaravelData\Attributes\DataCollectionOf;
use Spatie\LaravelData\Data;
use Spatie\TypeScriptTransformer\Attributes\TypeScript;

/**
 * A per-row results grid for a collection calculator: the collection node it iterates and its columns.
 */
#[TypeScript]
class TableSpecData extends Data
{
    /**
     * @param  list<TableColumnData>  $columns
     */
    public function __construct(
        public string $over,
        #[DataCollectionOf(TableColumnData::class)]
        public array $columns,
    ) {}

    /**
     * The member constraints the declared TypeScript type states and PHP's types alone do not; see {@see GraphRules}.
     *
     * @return array<string, list<mixed>>
     */
    public static function rules(): array
    {
        return [
            'over' => ['required', 'string'],
            'columns' => ['present', 'array', 'list'],
        ];
    }
}
