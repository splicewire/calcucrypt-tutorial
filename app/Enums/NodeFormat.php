<?php

declare(strict_types=1);

namespace App\Enums;

use Spatie\TypeScriptTransformer\Attributes\TypeScript;

/**
 * How a node's value is displayed: as money, a percentage, or a plain number. A graph node and a
 * results-table column carry it.
 */
#[TypeScript]
enum NodeFormat: string
{
    case Currency = 'currency';
    case Percent = 'percent';
    case Number = 'number';
}
