<?php

namespace App\Http\Controllers\User;

use App\Facades\ApiResponse;
use App\Http\Controllers\Controller;
use App\Http\Requests\User\StoreUserRequest;
use App\Http\Requests\User\UserRequest;
use App\Http\Resources\UserResource;
use App\Models\User;
use Illuminate\Http\Request;

class UserController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        $users = User::orderBy('uuid')->cursorPaginate(6);
        $users->load(['roles', 'permissions']);
        return UserResource::collection($users);
    }

    /**
     * Show the form for creating a new resource.
     */
    public function store(StoreUserRequest $request)
    {
        $request->validated();

        $user = User::create($request->all());
        $user->assignRole($request->input('role', 'user'));
        $user->load(['roles', 'permissions']);

        return ApiResponse::found('Usuário criado com sucesso.', [
            'user' => new UserResource($user),
        ]);
    }

    /**
     * Display the specified resource.
     */
    public function show(User $user)
    {
        $user->load(['roles', 'permissions']);
        return ApiResponse::found('Usuário encontrado.', [
            'user' => new UserResource($user),
        ]);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(UserRequest $request, User $user)
    {
        $request->validated();

        $user->update($request->all());
        $user->load(['roles', 'permissions']);

        return ApiResponse::ok('Usuário atualizado com sucesso.', [
            'user' => new UserResource($user),
        ]);
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(User $user)
    {
        $user->delete();
        return ApiResponse::ok('Usuário deletado com sucesso.', []);
    }
}
