<?php

declare(strict_types=1);

use Illuminate\Support\Facades\Artisan;
use Illuminate\Support\Facades\File;
use Spatie\TypeScriptTransformer\TypeScriptTransformerConfig;

uses(Tests\TestCase::class);

it('generates host page types into the ambient declarations and resolves their package-owned references', function () {
    $configured = app(TypeScriptTransformerConfig::class);
    expect($configured->outputDirectory)->toBe(resource_path('js/types'));
    $directory = sys_get_temp_dir().'/starter-types-'.bin2hex(random_bytes(8));
    // Exercise the real configured providers/writer, with only the output isolated per run.
    app()->instance(TypeScriptTransformerConfig::class, new TypeScriptTransformerConfig(...array_replace(
        get_object_vars($configured),
        ['outputDirectory' => $directory],
    )));

    // The body of one namespace in generated.d.ts, by its dotted path (`App.Data.Pages`), braces matched.
    $namespace = function (string $types, string $path): string {
        foreach (explode('.', $path) as $segment) {
            expect(preg_match('/\bnamespace '.preg_quote($segment, '/').' \{/', $types, $match, PREG_OFFSET_CAPTURE))
                ->toBe(1, "namespace {$segment} of {$path}");
            $open = $match[0][1] + strlen($match[0][0]);
            for ($depth = 1, $at = $open; $depth > 0; $at++) {
                $depth += ['{' => 1, '}' => -1][$types[$at]] ?? 0;
            }
            $types = substr($types, $open, $at - 1 - $open);
        }

        return $types;
    };

    try {
        expect(Artisan::call('typescript:transform'))->toBe(0);
        expect(Artisan::output())->not->toContain('not found in the transformed types');
        $types = File::get($directory.'/generated.d.ts');
        $pages = $namespace($types, 'App.Data.Pages');
        expect($pages)->toContain('export type CanonicalMdxReviewPageData', 'entryId: string');
        // The realm console's props are beam-ux's RealmConsolePageData now (Route::beamRealmConsole), not a host copy.
        expect($pages)->not->toContain('FrameConsolePageData');
        expect($pages)->not->toContain('SitemapResourcePageData');
        expect($pages)->not->toContain('export type ProfilePageData', 'export type SecurityPageData');
        expect($namespace($types, 'Splicewire.Beam.Accounts.Data.Pages'))
            ->toContain('export type ProfilePageData', 'export type SecurityPageData');

        $first = hash('sha256', $types);
        expect(Artisan::call('typescript:transform'))->toBe(0);
        expect(hash('sha256', File::get($directory.'/generated.d.ts')))->toBe($first);
    } finally {
        File::deleteDirectory($directory);
    }
});
