<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Validation\Rule;
use Illuminate\Database\QueryException;

class FacultyController extends Controller
{
    /**
     * Display a listing of the resource.
     *
     * @return \Illuminate\Http\Response
     */
    public function index()
    {
        return response()->json(\App\Models\Faculty::all());
    }

    /**
     * List archived (soft-deleted) faculty
     */
    public function archived()
    {
        return response()->json(\App\Models\Faculty::onlyTrashed()->get());
    }

    /**
     * Store a newly created resource in storage.
     *
     * @param  \Illuminate\Http\Request  $request
     * @return \Illuminate\Http\Response
     */
    public function store(Request $request)
    {
        $data = $request->validate([
            'number' => [
                'required', 'string', 'max:255',
                Rule::unique('faculties', 'number'),
            ],
            'name' => 'required|string|max:255',
            'department' => 'nullable|string|max:255',
            'position' => 'nullable|string|max:255',
            'email' => [
                'required', 'email', 'max:255',
                Rule::unique('faculties', 'email'),
            ],
            'status' => 'nullable|string|in:Active,Inactive',
            'academicYear' => 'nullable|string|max:255',
        ]);

        try {
            $faculty = \App\Models\Faculty::create($data);
        } catch (QueryException $e) {
            if ($e->getCode() === '23000') {
                // Detect which field collided if possible; otherwise provide generic messages
                return response()->json([
                    'message' => 'The faculty number or email has already been taken.',
                    'errors' => [
                        'number' => ['The faculty number has already been taken.'],
                        'email' => ['The email has already been taken.'],
                    ],
                ], 422);
            }
            throw $e;
        }
        return response()->json($faculty, 201);
    }

    /**
     * Display the specified resource.
     *
     * @param  int  $id
     * @return \Illuminate\Http\Response
     */
    public function show($id)
    {
        return response()->json(\App\Models\Faculty::findOrFail($id));
    }

    /**
     * Update the specified resource in storage.
     *
     * @param  \Illuminate\Http\Request  $request
     * @param  int  $id
     * @return \Illuminate\Http\Response
     */
    public function update(Request $request, $id)
    {
        $faculty = \App\Models\Faculty::findOrFail($id);
        $data = $request->validate([
            'number' => [
                'sometimes', 'string', 'max:255',
                Rule::unique('faculties', 'number')->ignore($faculty->id),
            ],
            'name' => 'sometimes|string|max:255',
            'department' => 'sometimes|nullable|string|max:255',
            'position' => 'sometimes|nullable|string|max:255',
            'email' => [
                'sometimes', 'email', 'max:255',
                Rule::unique('faculties', 'email')->ignore($faculty->id),
            ],
            'status' => 'sometimes|string|in:Active,Inactive',
            'academicYear' => 'sometimes|nullable|string|max:255',
        ]);

        try {
            $faculty->update($data);
        } catch (QueryException $e) {
            if ($e->getCode() === '23000') {
                return response()->json([
                    'message' => 'The faculty number or email has already been taken.',
                    'errors' => [
                        'number' => ['The faculty number has already been taken.'],
                        'email' => ['The email has already been taken.'],
                    ],
                ], 422);
            }
            throw $e;
        }
        return response()->json($faculty);
    }

    /**
     * Remove the specified resource from storage.
     *
     * @param  int  $id
     * @return \Illuminate\Http\Response
     */
    public function destroy($id)
    {
        $faculty = \App\Models\Faculty::findOrFail($id);
        $faculty->delete();
        return response()->json(null, 204);
    }

    /**
     * Permanently delete a faculty (hard delete)
     */
    public function destroyForce($id)
    {
        $faculty = \App\Models\Faculty::withTrashed()->findOrFail($id);
        $faculty->forceDelete();
        return response()->json(null, 204);
    }

    /**
     * Restore an archived faculty member
     */
    public function restore($id)
    {
        $faculty = \App\Models\Faculty::withTrashed()->findOrFail($id);
        $faculty->restore();
        return response()->json($faculty);
    }
}
