<?php

declare(strict_types=1);

namespace App\Data\Graph;

use Closure;

/**
 * The validation rules for the graph members whose declared type PHP cannot state on its own: a literal union
 * (`number | 'any'`), a scalar row value, a node count that is a node id or a number. Each graph Data class's
 * `rules()` uses them, so `validateAndCreate()` refuses a member that does not fit its generated TypeScript type.
 *
 * A literal list that the TypeScript side spells in `#[LiteralTypeScriptType]` is spelled once more here as a
 * class constant; the test that round-trips the authored graphs and the refusal cases keep the two in step.
 */
final class GraphRules
{
    /** A step: a number, or exactly `any` (free entry). */
    public static function numberOrAny(): Closure
    {
        return static function (string $attribute, mixed $value, Closure $fail): void {
            if (! (is_int($value) || is_float($value) || $value === 'any')) {
                $fail("The {$attribute} must be a number or 'any'.");
            }
        };
    }

    /** A collection row's value, or a field's default: a number, a string or a boolean. */
    public static function scalar(): Closure
    {
        return static function (string $attribute, mixed $value, Closure $fail): void {
            if (! (is_int($value) || is_float($value) || is_string($value) || is_bool($value))) {
                $fail("The {$attribute} must be a number, a string or a boolean.");
            }
        };
    }

    /** A `fold` node's count: a scalar node id or a literal count. */
    public static function stringOrInt(): Closure
    {
        return static function (string $attribute, mixed $value, Closure $fail): void {
            if (! (is_string($value) || is_int($value))) {
                $fail("The {$attribute} must be a node id or an integer.");
            }
        };
    }
}
