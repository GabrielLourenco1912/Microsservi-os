<?php

namespace Database\Seeders;

use App\Enums\PermissionEnum;
use Illuminate\Database\Seeder;
use Spatie\Permission\Models\Role;

class RoleSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $admin = Role::query()->firstOrCreate(['name' => 'admin', 'guard_name' => 'api']);
        $admin->syncPermissions(PermissionEnum::values());

        $user = Role::query()->firstOrCreate(['name' => 'user', 'guard_name' => 'api']);
        $user->syncPermissions([
            PermissionEnum::DASHBOARD_ACCESS->value,
        ]);
    }

}
