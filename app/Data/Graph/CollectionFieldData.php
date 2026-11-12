<?php

declare(strict_types=1);

namespace App\Data\Graph;

use Illuminate\Validation\Rule;
use Spatie\LaravelData\Data;
use Spatie\LaravelData\Optional;
use Spatie\TypeScriptTransformer\Attributes\LiteralTypeScriptType;
use Spatie\TypeScriptTransformer\Attributes\Optional as OptionalInTypeScript;
use Spatie\TypeScriptTransformer\Attributes\TypeScript;

/**
 * A field within a collection row. `symbol` picks a live asset (it drives per-row refs), `toggle` is an
 * include/exclude boolean, and `number` is a per-row numeric input.
 */
#[TypeScript]
class CollectionFieldData extends Data
{
    /** The field kinds; the TypeScript literal on `$type` spells the same three. */
    public const TYPES = ['symbol', 'toggle', 'number'];

    /**
     * @param  list<string>|Optional  $options
     */
    public function __construct(
        public string $id,
        #[LiteralTypeScriptType("'symbol' | 'toggle' | 'number'")]
        public string $type,
        public string $label,
        public array|Optional $options,
        public int|float|string|bool|Optional $default,
        public string|Optional $unit,
        #[LiteralTypeScriptType("number | 'any'"), OptionalInTypeScript]
        public int|float|string|Optional $step,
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
            'type' => ['required', Rule::in(self::TYPES)],
            'label' => ['present', 'string'],
            'options' => ['sometimes', 'array', 'list'],
            'options.*' => ['string'],
            'default' => ['sometimes', GraphRules::scalar()],
            'unit' => ['sometimes', 'string'],
            'step' => ['sometimes', GraphRules::numberOrAny()],
        ];
    }
}
