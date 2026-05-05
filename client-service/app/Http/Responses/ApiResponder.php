<?php

namespace App\Http\Responses;

use Illuminate\Http\JsonResponse;
use Illuminate\Http\Resources\Json\JsonResource;
use Symfony\Component\HttpFoundation\Response;

class ApiResponder
{
    public function ok(
        string $messageKey,
        JsonResource|array $data = []
    ): JsonResponse
    {
        return $this->respond($messageKey, $data, Response::HTTP_OK);
    }

    public function created(
        string $messageKey,
        JsonResource|array $data = []
    ): JsonResponse
    {
        return $this->respond($messageKey, $data, Response::HTTP_CREATED);
    }

    public function updated(
        string $messageKey,
        JsonResource|array $data = []
    ): JsonResponse
    {
        return $this->respond($messageKey, $data, Response::HTTP_OK);
    }

    public function deleted(
        string $messageKey
    ): JsonResponse
    {
        return $this->respond($messageKey, [], Response::HTTP_OK);
    }

    public function listed(
        string $messageKey,
        JsonResource|array $data = []
    ): JsonResponse
    {
        return $this->respond($messageKey, $data, Response::HTTP_OK);
    }

    public function found(
        string $messageKey,
        JsonResource|array $data = []
    ): JsonResponse
    {
        return $this->respond($messageKey, $data, Response::HTTP_OK);
    }

    private function respond(
        string $messageKey,
        JsonResource|array $data,
        int    $status
    ): JsonResponse
    {
        $message = __($messageKey);

        if ($data instanceof JsonResource) {
            return $data->additional([
                'message' => $message,
            ])->response()->setStatusCode($status);
        }

        return response()->json([
            'message' => $message,
            'dataSchema' => $data,
        ], $status);
    }

    public function notFound(
        string $messageKey = 'errors.not_found'
    ): JsonResponse
    {
        return $this->error($messageKey, Response::HTTP_NOT_FOUND);
    }

    public function unauthorized(
        string $messageKey = 'errors.unauthorized'
    ): JsonResponse
    {
        return $this->error($messageKey, Response::HTTP_UNAUTHORIZED);
    }

    public function forbidden(
        string $messageKey = 'errors.forbidden'
    ): JsonResponse
    {
        return $this->error($messageKey, Response::HTTP_FORBIDDEN);
    }

    public function validation(
        array  $errors,
        string $messageKey = 'errors.validation'
    ): JsonResponse
    {
        return response()->json([
            'message' => __($messageKey),
            'errors' => $errors,
        ], 422);
    }

    public function genericError(
        string $messageKey = 'errors.generic',
        int    $statusCode = Response::HTTP_INTERNAL_SERVER_ERROR
    ): JsonResponse
    {
        return $this->error($messageKey, $statusCode);
    }

    public function internalServerError(
        string $messageKey = 'errors.unprocessable'
    ): JsonResponse
    {
        return $this->error($messageKey, Response::HTTP_INTERNAL_SERVER_ERROR);
    }

    private function error(
        string $messageKey,
        int    $status
    ): JsonResponse
    {
        return response()->json([
            'message' => __($messageKey),
        ], $status);
    }

    public function tooManyRequests(
        string $messageKey = 'auth.throttle',
        ?int   $seconds = null
    ): JsonResponse
    {
        return response()->json([
            'message' => __(
                $messageKey,
                $seconds !== null ? ['seconds' => $seconds] : []
            ),
        ], Response::HTTP_TOO_MANY_REQUESTS);
    }
}
