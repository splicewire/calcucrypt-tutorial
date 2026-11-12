<?php

declare(strict_types=1);

namespace App\Data\Graph;

use Spatie\TypeScriptTransformer\Attributes\LiteralTypeScriptType;
use Spatie\TypeScriptTransformer\Attributes\TypeScript;

/**
 * A choice from a fixed list of options, starting at `default`.
 */
#[TypeScript]
class EnumControlData extends NodeControlData
{
    /**
     * @param  list<string>  $options
     */
    public function __construct(
        #[LiteralTypeScriptType("'enum'")]
        public string $type,
        public string $default,
        public array $options,
    ) {}

    /**
     * The member constraints the declared TypeScript type states and PHP's types alone do not; see {@see GraphRules}.
     *
     * @return array<string, list<mixed>>
     */
    public static function rules(): array
    {
        return [
            'default' => ['required', 'string'],
            'options' => ['present', 'array', 'list'],
            'options.*' => ['string'],
        ];
    }
}
