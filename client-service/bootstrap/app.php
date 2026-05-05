<?php

use Illuminate\Foundation\Application;
use Illuminate\Foundation\Configuration\Exceptions;
use Illuminate\Foundation\Configuration\Middleware;
use App\Facades\ApiResponse;

return Application::configure(basePath: dirname(__DIR__))
    ->withRouting(
        web: __DIR__.'/../routes/web.php',
        api: __DIR__.'/../routes/api.php',
        commands: __DIR__.'/../routes/console.php',
        health: '/up',
    )
    ->withMiddleware(function (Middleware $middleware): void {
        $middleware->append([\App\Http\Middlewares\SetLocaleMiddleware::class]);

        $middleware->alias([
            'role' => \Spatie\Permission\Middleware\RoleMiddleware::class,
            'permission' => \Spatie\Permission\Middleware\PermissionMiddleware::class,
            'role_or_permission' => \Spatie\Permission\Middleware\RoleOrPermissionMiddleware::class,
        ]);
    })
    ->withExceptions(function (Exceptions $exceptions): void {
        $exceptions->render(function (
            \Illuminate\Http\Exceptions\ThrottleRequestsException $e
        ) {
            $retryAfter = $e->getHeaders()['Retry-After'] ?? 60;
            return \App\Facades\ApiResponse::tooManyRequests('auth.throttle', $retryAfter);
        });

        $exceptions->render(function (\Illuminate\Database\Eloquent\ModelNotFoundException $e) {
            return \App\Facades\ApiResponse::notFound('resource.not_found');
        });

        $exceptions->render(function (\PHPOpenSourceSaver\JWTAuth\Exceptions\JWTException $e) {
            return \App\Facades\ApiResponse::notFound('auth.not_refreshed');
        });

        $exceptions->render(function (\Exception $e) {
            if (request()->is('api/*')) {
                return ApiResponse::genericError($e->getMessage(), $e->getCode() ?: 500);
            }
        });

        $exceptions->render(function (\Throwable $e) {
            if (request()->is('api/*')) {
                return ApiResponse::internalServerError('resource.internal_server_error');
            }
        });
    })->create();
