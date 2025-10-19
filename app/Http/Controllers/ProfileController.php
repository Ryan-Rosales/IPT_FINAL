<?php

namespace App\Http\Controllers;

use App\Models\User;
use Illuminate\Http\Request;

class ProfileController extends Controller
{
    /**
     * Return the authenticated user's profile.
     */
    public function show(Request $request)
    {
        return response()->json($request->user());
    }

    /**
     * Update the current user's profile (placeholder: user id 1).
     */
    public function update(Request $request)
    {
        $data = $request->validate([
            'name' => 'sometimes|string|max:255',
            'email' => 'sometimes|email|max:255',
            'role' => 'sometimes|string|max:50',
            'status' => 'sometimes|string|in:Active,Inactive',
            'admin_id' => 'sometimes|nullable|string|max:255',
            'employee_number' => 'sometimes|nullable|string|max:255',
            'username' => 'sometimes|nullable|string|max:255',
            'user_ref_id' => 'sometimes|nullable|integer',
            'first_name' => 'sometimes|nullable|string|max:255',
            'last_name' => 'sometimes|nullable|string|max:255',
            'position' => 'sometimes|nullable|string|max:255',
            'phone' => 'sometimes|nullable|string|max:255',
        ]);

        $user = $request->user();
        $user->update($data);
        return response()->json($user);
    }
}
