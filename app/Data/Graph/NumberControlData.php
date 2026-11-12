<?php

declare(strict_types=1);

namespace App\Data\Graph;

use Spatie\LaravelData\Optional;
use Spatie\TypeScriptTransformer\Attributes\LiteralTypeScriptType;
use Spatie\TypeScriptTransformer\Attributes\Optional as OptionalInTypeScript;
use Spatie\TypeScriptTransformer\Attributes\TypeScript;

/**
 * A numeric input: its starting value, optional bounds, a step (`'any'` for free entry) and a unit.
 */
#[TypeScript]
class NumberControlData extends NodeControlData
{
    public function __construct(
        #[LiteralTypeScriptType("'number'")]
        public string $type,
        public int|float $default,
        public int|float|Optional $min,
        public int|float|Optional $max,
        #[LiteralTypeScriptType("number | 'any'"), OptionalInTypeScript]
        public int|float|string|Optional $step,
        public string|Optional $unit,
    ) {}

    /**
     * The member constraints the declared TypeScript type states and PHP's types alone do not; see {@see GraphRules}.
     *
     * @return array<string, list<mixed>>
     */
    public static function rules(): array
    {
        return [
            'default' => ['required', 'numeric'],
            'min' => ['sometimes', 'numeric'],
            'max' => ['sometimes', 'numeric'],
            'step' => ['sometimes', GraphRules::numberOrAny()],
            'unit' => ['sometimes', 'string'],
        ];
    }
}
