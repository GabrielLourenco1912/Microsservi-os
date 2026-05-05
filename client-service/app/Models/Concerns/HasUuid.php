<?php

namespace App\Models\Concerns;

use Illuminate\Database\Eloquent\Builder;
use Ramsey\Uuid\Uuid;
trait HasUuid
{
    protected static function bootHasUuid(): void
    {
        static::creating(function ($model) {
            if (empty($model->uuid)) {
                $model->uuid = Uuid::uuid7()->toString();
            }
        });
    }

    public function scopeWhereUuid(Builder $query, string $uuid): Builder
    {
        return $query->where('uuid', $uuid);
    }

    public function getRouteKeyName(): string
    {
        return 'uuid';
    }
}
