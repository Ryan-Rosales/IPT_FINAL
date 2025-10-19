<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;

class StudentController extends Controller
{
    /**
     * Display a listing of the resource.
     *
     * @return \Illuminate\Http\Response
     */
    public function index()
    {
        return response()->json(\App\Models\Student::with(['department', 'course'])->get());
    }

    /**
     * List archived (soft-deleted) students
     */
    public function archived()
    {
        $items = \App\Models\Student::onlyTrashed()->with(['department', 'course'])->get();
        return response()->json($items);
    }

    /**
     * Store a newly created resource in storage.
     *
     * @param  \Illuminate\Http\Request  $request
     * @return \Illuminate\Http\Response
     */
    public function store(Request $request)
    {
        $validated = $request->validate([
            'number' => 'required|unique:students,number',
            'name' => 'required|string',
            'department_id' => 'nullable|exists:departments,id',
            'course_id' => 'nullable|exists:courses,id',
            'yearLevel' => 'nullable|string',
            'academicYear' => 'nullable|string',
            'status' => 'required|in:Active,Inactive',
        ]);

        $student = \App\Models\Student::create($validated);
        return response()->json($student->load(['department', 'course']), 201);
    }

    /**
     * Display the specified resource.
     *
     * @param  int  $id
     * @return \Illuminate\Http\Response
     */
    public function show($id)
    {
        return response()->json(\App\Models\Student::findOrFail($id));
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
        $student = \App\Models\Student::findOrFail($id);
        
        $validated = $request->validate([
            'number' => 'sometimes|required|unique:students,number,' . $id,
            'name' => 'sometimes|required|string',
            'department_id' => 'nullable|exists:departments,id',
            'course_id' => 'nullable|exists:courses,id',
            'yearLevel' => 'nullable|string',
            'academicYear' => 'nullable|string',
            'status' => 'sometimes|required|in:Active,Inactive',
        ]);

        $student->update($validated);
        return response()->json($student->load(['department', 'course']));
    }

    /**
     * Remove the specified resource from storage.
     *
     * @param  int  $id
     * @return \Illuminate\Http\Response
     */
    public function destroy($id)
    {
        $student = \App\Models\Student::findOrFail($id);
        $student->delete();
        return response()->json(null, 204);
    }

    /**
     * Permanently delete a student (hard delete)
     */
    public function destroyForce($id)
    {
        $student = \App\Models\Student::withTrashed()->findOrFail($id);
        $student->forceDelete();
        return response()->json(null, 204);
    }

    /**
     * Restore an archived student
     */
    public function restore($id)
    {
        $student = \App\Models\Student::withTrashed()->findOrFail($id);
        $student->restore();
        return response()->json($student->load(['department', 'course']));
    }
}
