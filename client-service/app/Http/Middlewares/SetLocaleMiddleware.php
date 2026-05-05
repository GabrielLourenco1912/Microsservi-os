<?php

namespace App\Http\Middlewares;

use Closure;
use Illuminate\Http\Request;
use PHPOpenSourceSaver\JWTAuth\Http\Middleware\BaseMiddleware;
use Symfony\Component\HttpFoundation\Response;

class SetLocaleMiddleware extends BaseMiddleware
{
    /**
     * Handle an incoming request.
     *
     * @param  Closure(Request): (Response)  $next
     */
    public function handle(Request $request, Closure $next): Response
    {
        $locale = $request->header('Accept-Language', config('app.locale'));

        if (str_contains($locale, ',')) {
            $locale = explode(',', $locale)[0];
        }

        if (str_contains($locale, '-')) {
            $locale = str_replace('-', '_', $locale);
        }

        if (in_array($locale, ['pt_BR', 'en', 'es'])) {
            app()->setLocale($locale);
        }

        return $next($request);
    }
}
