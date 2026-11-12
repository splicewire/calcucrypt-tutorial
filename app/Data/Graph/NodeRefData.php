<?php

declare(strict_types=1);

namespace App\Data\Graph;

use Spatie\LaravelData\Data;
use Spatie\LaravelData\Optional;
use Spatie\TypeScriptTransformer\Attributes\TypeScript;

/**
 * A `ref` node's live fact: which connector and metric, for a fixed `symbol` or for the symbol a
 * collection row holds in its `symbolFrom` field.
 */
#[TypeScript]
class NodeRefData extends Data
{
    public function __construct(
        public string $connector,
        public string $metric,
        public string|Optional $symbolFrom,
        public string|Optional $symbol,
    ) {}

    /**
     * The member constraints the declared TypeScript type states and PHP's types alone do not; see {@see GraphRules}.
     *
     * @return array<string, list<mixed>>
     */
    public static function rules(): array
    {
        return [
            'connector' => ['required', 'string'],
            'metric' => ['required', 'string'],
            'symbolFrom' => ['sometimes', 'string'],
            'symbol' => ['sometimes', 'string'],
        ];
    }
}
