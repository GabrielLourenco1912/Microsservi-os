<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Seeder;
use Ramsey\Uuid\Uuid;
use Spatie\Permission\Models\Role;

class AdminUserSeeder extends Seeder
{
    public function run(): void
    {
        $adminRole = Role::query()->where('name', 'admin')->firstOrFail();

        $users = [
            [
                'email' => 'luccaas.lourenco@gmail.dev',
                'name' => 'Lucas Lourenço',
                'password' => 'senha@1234',
            ],
            [
                'email' => 'gabri02gomes@gmail.dev',
                'name' => 'Gabriel Lourenço',
                'password' => 'senha@1234',
            ],
        ];

        foreach ($users as $data) {
            $user = User::query()->updateOrCreate(
                ['email' => $data['email']],
                [
                    'uuid' => Uuid::uuid7()->toString(),
                    'name' => $data['name'],
                    'password' =>  $data['password'],
                    'is_active' => true,
                    'email_verified_at' => now(),
                ]
            );

            $user->syncRoles([$adminRole]);
        }
    }
}
