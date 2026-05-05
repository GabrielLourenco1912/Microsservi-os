<?php

namespace App\Policies;

use App\Enums\PermissionEnum;
use App\Models\User;

class UserPolicy
{
    /**
     * Listar usuários
     */
    public function viewAny(User $user): bool
    {
        return $user->hasPermissionTo(PermissionEnum::USERS_VIEW->value);
    }

    /**
     * Visualizar um usuário específico
     */
    public function view(User $user, User $model): bool
    {
        return $user->hasPermissionTo(PermissionEnum::USERS_VIEW->value);
    }

    /**
     * Criar usuários
     */
    public function create(User $user): bool
    {
        return $user->hasPermissionTo(PermissionEnum::USERS_CREATE->value);
    }

    /**
     * Atualizar usuário
     */
    public function update(User $user, User $model): bool
    {
        return $user->hasPermissionTo(PermissionEnum::USERS_UPDATE->value);
    }

    /**
     * Excluir usuário
     */
    public function delete(User $user, User $model): bool
    {
        return $user->hasPermissionTo(PermissionEnum::USERS_DELETE->value);
    }

    /**
     * Restaurar usuário (soft delete)
     */
    public function restore(User $user, User $model): bool
    {
        return $user->hasPermissionTo(PermissionEnum::USERS_UPDATE->value);
    }

    /**
     * Exclusão permanente (regra mais restrita)
     */
    public function forceDelete(User $user, User $model): bool
    {
        return $user->hasRole('admin');
    }
}
