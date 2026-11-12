<?php

declare(strict_types=1);

namespace App\Data\Graph;

use App\Enums\NodeFormat;
use Illuminate\Validation\Rule;
use Spatie\LaravelData\Data;
use Spatie\LaravelData\Optional;
use Spatie\TypeScriptTransformer\Attributes\LiteralTypeScriptType;
use Spatie\TypeScriptTransformer\Attributes\TypeScript;

/**
 * One column of a collection calculator's results grid: a row field of the collection (`symbol`) or a
 * vector node id (`allocation`).
 */
#[TypeScript]
class TableColumnData extends Data
{
    /** Where a column's value comes from; the TypeScript literal on `$source` spells the same two. */
    public const SOURCES = ['field', 'vector'];

    public function __construct(
        #[LiteralTypeScriptType("'field' | 'vector'")]
        public string $source,
        public string $id,
        public string $label,
        public NodeFormat|Optional $format,
    ) {}

    /**
     * The member constraints the declared TypeScript type states and PHP's types alone do not; see {@see GraphRules}.
     *
     * @return array<string, list<mixed>>
     */
    public static function rules(): array
    {
        return [
            'source' => ['required', Rule::in(self::SOURCES)],
            'id' => ['required', 'string'],
            'label' => ['present', 'string'],
        ];
    }
}
