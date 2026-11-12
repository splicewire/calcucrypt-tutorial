<?php

declare(strict_types=1);

namespace App\Providers;

use Spatie\LaravelTypeScriptTransformer\TypeScriptTransformerApplicationServiceProvider as BaseTypeScriptTransformerServiceProvider;
use Spatie\TypeScriptTransformer\Formatters\PrettierFormatter;
use Spatie\TypeScriptTransformer\TypeScriptTransformerConfigFactory;
use Spatie\TypeScriptTransformer\Writers\GlobalNamespaceWriter;
use Splicewire\Beam\Codegen\BeamTypeScriptTransformerExtension;

/**
 * Generates `resources/js/types/generated.d.ts`: every type the frontend reads, from one run
 * (laravel-beam `docs/agents/typescript-generation.md`, ADR-0241). Beam's extension supplies the
 * reach (declared particle shapes and route types, `app_path()`, and every package-declared type
 * root), the Data and enum transformers and the date mapping. Run via `npm run types:generate`
 * (→ `php artisan typescript:transform`), or as part of `splicewire:beam:generate:assets`.
 */
class TypeScriptTransformerServiceProvider extends BaseTypeScriptTransformerServiceProvider
{
    protected function configure(TypeScriptTransformerConfigFactory $config): void
    {
        $config
            ->extension(new BeamTypeScriptTransformerExtension)
            // An ambient satellite: the frontend reads `Vendor.Pkg.Data.X` from one declaration file,
            // in resources/js/types (beam.client.types.dir's default), not Spatie's resources/js/generated.
            ->outputDirectory(resource_path('js/types'))
            ->writer(new GlobalNamespaceWriter('generated.d.ts'))
            // The file is committed and `npm run format:check` covers it, so it is written prettier-formatted.
            ->formatter(PrettierFormatter::class);
    }
}
