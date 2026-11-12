<?php

declare(strict_types=1);

namespace App\Data\Graph;

use Spatie\LaravelData\Attributes\PropertyForMorph;
use Spatie\LaravelData\Contracts\PropertyMorphableData;
use Spatie\LaravelData\Data;
use Spatie\TypeScriptTransformer\Attributes\Hidden;

/**
 * An input node's control: a number, a choice from a list, or a collection of rows. The arm is chosen
 * by `type`, so building one from an array yields the matching arm, and a `type` no arm claims fails.
 *
 * The client never sees this class: a node's `control` is typed as the union of the three arms
 * ({@see CalculatorNodeData::$control}), each of which declares its `type` as a literal, so
 * `control.type === 'collection'` narrows.
 */
#[Hidden]
abstract class NodeControlData extends Data implements PropertyMorphableData
{
    #[PropertyForMorph]
    public string $type;

    /**
     * @param  array<string, mixed>  $properties
     */
    public static function morph(array $properties): ?string
    {
        return match ($properties['type'] ?? null) {
            'number' => NumberControlData::class,
            'enum' => EnumControlData::class,
            'collection' => CollectionControlData::class,
            default => null,
        };
    }
}
