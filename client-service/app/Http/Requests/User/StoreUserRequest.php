<?php

namespace App\Http\Requests\User;

use App\Facades\ApiResponse;
use App\Models\Role;
use Illuminate\Contracts\Validation\Validator;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Http\Exceptions\HttpResponseException;
use Illuminate\Validation\Rule;

class StoreUserRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'name'                  => ['required', 'string', 'max:255'],
            'email'                 => ['required', 'email', 'max:255', 'unique:users,email'],
            'password'              => ['required', 'string', 'min:8', 'confirmed'],
            'password_confirmation' => ['required', 'string'],
            'role'                  => ['required', Rule::in(Role::pluck('name')->toArray())],
            'is_active'             => ['sometimes', 'boolean'],
        ];
    }

    public function messages(): array
    {
        return [
            'name.required'   => __('validation.required', ['attribute' => __('users.field_name')]),
            'name.max'        => __('validation.max.string', ['attribute' => __('users.field_name'), 'max' => 255]),
            'email.required'  => __('validation.required', ['attribute' => __('users.field_email')]),
            'email.email'     => __('validation.email', ['attribute' => __('users.field_email')]),
            'email.unique'    => __('validation.unique', ['attribute' => __('users.field_email')]),
            'password.required'  => __('validation.required', ['attribute' => __('users.field_password')]),
            'password.min'       => __('validation.min.string', ['attribute' => __('users.field_password'), 'min' => 8]),
            'password.confirmed' => __('validation.confirmed', ['attribute' => __('users.field_password')]),
            'role.required'   => __('validation.required', ['attribute' => __('users.field_role')]),
            'role.in'         => __('validation.in', ['attribute' => __('users.field_role')]),
        ];
    }

    protected function failedValidation(Validator $validator): void
    {
        throw new HttpResponseException(
            ApiResponse::validation($validator->errors()->toArray(), 'validation.validation_error')
        );
    }
}
