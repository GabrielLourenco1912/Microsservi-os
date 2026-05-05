<?php

namespace App\Enums;

enum PermissionEnum: string
{
    // Users
    case USERS_VIEW = 'users.view';
    case USERS_CREATE = 'users.create';
    case USERS_UPDATE = 'users.update';
    case USERS_DELETE = 'users.delete';

    // Roles
    case ROLES_VIEW = 'roles.view';
    case ROLES_CREATE = 'roles.create';

    // Dashboard
    case DASHBOARD_ACCESS = 'dashboard.access';

    public static function values(): array
    {
        return array_column(self::cases(), 'value');
    }
}
