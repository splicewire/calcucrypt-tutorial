<?php

declare(strict_types=1);

namespace App\Data\Graph;

use Spatie\LaravelData\Attributes\DataCollectionOf;
use Spatie\LaravelData\Optional;
use Spatie\TypeScriptTransformer\Attributes\LiteralTypeScriptType;
use Spatie\TypeScriptTransformer\Attributes\TypeScript;

/**
 * A list of rows the reader edits, each row holding one value per field. `default` is the rows the
 * calculator starts with.
 */
#[TypeScript]
class CollectionControlData extends NodeControlData
{
    /**
     * @param  list<CollectionFieldData>  $fields
     * @param  list<array<string, int|float|string|bool>>  $default
     */
    public function __construct(
        #[LiteralTypeScriptType("'collection'")]
        public string $type,
        public string|Optional $addLabel,
        public int|Optional $minRows,
        public int|Optional $maxRows,
        #[DataCollectionOf(CollectionFieldData::class)]
        public array $fields,
        public array $default,
    ) {}

    /**
     * The member constraints the declared TypeScript type states and PHP's types alone do not; see {@see GraphRules}.
     *
     * @return array<string, list<mixed>>
     */
    public static function rules(): array
    {
        return [
            'addLabel' => ['sometimes', 'string'],
            'minRows' => ['sometimes', 'integer'],
            'maxRows' => ['sometimes', 'integer'],
            'fields' => ['present', 'array', 'list'],
            'default' => ['present', 'array', 'list'],
            'default.*' => ['array'],
            'default.*.*' => [GraphRules::scalar()],
        ];
    }
}
