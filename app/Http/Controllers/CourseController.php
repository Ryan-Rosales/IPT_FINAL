<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Validation\Rule;
use Illuminate\Database\QueryException;

class CourseController extends Controller
{
    /**
     * Display a listing of the resource.
     *
     * @return \Illuminate\Http\Response
     */
    public function index()
    {
        return response()->json(\App\Models\Course::with('department')->get());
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
            'name' => 'required|string|max:255',
            'code' => [
                'required',
                'string',
                'max:50',
                // Global uniqueness on code (per current DB schema)
                Rule::unique('courses', 'code'),
            ],
            'department_id' => 'nullable|exists:departments,id',
            'status' => 'nullable|string|in:Active,Inactive',
        ]);

        try {
            $course = \App\Models\Course::create($data);
        } catch (QueryException $e) {
            // Handle race condition or DB-level unique constraint violations gracefully
            if ($e->getCode() === '23000') {
                return response()->json([
                    'message' => 'The course code has already been taken.',
                    'errors' => [ 'code' => ['The course code has already been taken.'] ],
                ], 422);
            }
            throw $e;
        }

        return response()->json($course->load('department'), 201);
    }

    /**
     * Display the specified resource.
     *
     * @param  int  $id
     * @return \Illuminate\Http\Response
     */
    public function show($id)
    {
        return response()->json(\App\Models\Course::findOrFail($id));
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
        $course = \App\Models\Course::findOrFail($id);
        $data = $request->validate([
            'name' => 'sometimes|string|max:255',
            'code' => [
                'sometimes',
                'string',
                'max:50',
                // Ignore current record when checking uniqueness
                Rule::unique('courses', 'code')->ignore($course->id),
            ],
            'department_id' => 'sometimes|nullable|exists:departments,id',
            'status' => 'sometimes|string|in:Active,Inactive',
        ]);

        try {
            $course->update($data);
        } catch (QueryException $e) {
            if ($e->getCode() === '23000') {
                return response()->json([
                    'message' => 'The course code has already been taken.',
                    'errors' => [ 'code' => ['The course code has already been taken.'] ],
                ], 422);
            }
            throw $e;
        }
        return response()->json($course->load('department'));
    }

    /**
     * Remove the specified resource from storage.
     *
     * @param  int  $id
     * @return \Illuminate\Http\Response
     */
    public function destroy($id)
    {
        $course = \App\Models\Course::findOrFail($id);
        $course->delete();
        return response()->json(null, 204);
    }
}
