<?php

declare(strict_types=1);

namespace App\Data\Graph;

use App\Enums\NodeFormat;
use App\Enums\NodeKind;
use App\Enums\Reducer;
use Spatie\LaravelData\Data;
use Spatie\LaravelData\Optional;
use Spatie\TypeScriptTransformer\Attributes\TypeScript;

/**
 * One node of a calculator's graph. One flat class for every {@see NodeKind}: which members a node
 * carries depends on its kind, and an absent member is absent on the wire, not null.
 *
 * The properties are declared in the order the authored definitions write them, so the projected
 * graph serializes byte for byte as the definition's array did.
 */
#[TypeScript]
class CalculatorNodeData extends Data
{
    /**
     * @param  string|Optional  $over  `each`/`aggregate`/vector-`ref`: the collection node id this node iterates over
     * @param  Reducer|Optional  $reducer  `aggregate`: how the vector folds to a scalar
     * @param  string|Optional  $of  `aggregate`: the vector node id being folded
     * @param  string|int|Optional  $count  `fold`: how many periods to iterate — a scalar node id or a literal count
     * @param  string|Optional  $init  `fold`: expression for the seed value (period 0), over the outer scalars
     * @param  string|Optional  $step  `fold`: per-period recurrence; in scope: outer scalars, `acc` (previous value), `i` (1-based period)
     * @param  list<string>|Optional  $deps
     * @param  NumberControlData|EnumControlData|CollectionControlData|Optional  $control
     */
    public function __construct(
        public string $id,
        public NodeKind $kind,
        public string $label,
        public string|Optional $over,
        public Reducer|Optional $reducer,
        public string|Optional $of,
        public string|int|Optional $count,
        public string|Optional $init,
        public string|Optional $step,
        public string|Optional $expr,
        public array|Optional $deps,
        public NodeControlData|Optional $control,
        public NodeFormat|Optional $format,
        public NodeRefData|Optional $ref,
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
            'over' => ['sometimes', 'string'],
            'of' => ['sometimes', 'string'],
            'count' => ['sometimes', GraphRules::stringOrInt()],
            'init' => ['sometimes', 'string'],
            'step' => ['sometimes', 'string'],
            'expr' => ['sometimes', 'string'],
            'deps' => ['sometimes', 'array', 'list'],
            'deps.*' => ['string'],
        ];
    }
}
