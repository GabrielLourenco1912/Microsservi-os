<?php

namespace App\Models;

use App\Models\Concerns\HasUuid;
use Illuminate\Database\Eloquent\Attributes\Fillable;
use Spatie\Permission\Models\Role as SpatieRole;

/**
 * @method static whereUuid(string $uuid)
 * @property mixed $label
 * @property mixed $uuid
 */

#[Fillable(['name', 'guard_name', 'label'])]
class Role extends SpatieRole
{
    use HasUuid;

    protected static function booted(): void
    {
        static::creating(function (self $role) {
            if (!empty($role->label)) {
                $role->name = self::slugifyLabel($role->label);
            }
        });

        static::updating(function (self $role) {
            if ($role->isDirty('label') && !empty($role->label)) {
                $role->name = self::slugifyLabel($role->label);
            }
        });
    }

    public static function slugifyLabel(string $label): string
    {
        $slug = iconv('UTF-8', 'ASCII//TRANSLIT', $label);
        $slug = strtolower($slug);
        $slug = preg_replace('/[^a-z0-9]+/', '_', $slug);
        return trim($slug, '_');
    }

    public function getLabelAttribute(?string $value): string
    {
        return $value ?? ucfirst($this->name);
    }
}
