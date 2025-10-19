<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Validation\Rule;
use Illuminate\Database\QueryException;

class DepartmentController extends Controller
{
    /**
     * Display a listing of the resource.
     *
     * @return \Illuminate\Http\Response
     */
    public function index()
    {
        return response()->json(\App\Models\Department::all());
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
                // Enforce global uniqueness per DB schema
                Rule::unique('departments', 'code'),
            ],
            'status' => 'nullable|string|in:Active,Inactive',
        ]);

        try {
            $department = \App\Models\Department::create($data);
        } catch (QueryException $e) {
            // Handle duplicate key race conditions gracefully
            if ($e->getCode() === '23000') {
                return response()->json([
                    'message' => 'The department code has already been taken.',
                    'errors' => [ 'code' => ['The department code has already been taken.'] ],
                ], 422);
            }
            throw $e;
        }
        return response()->json($department, 201);
    }

    /**
     * Display the specified resource.
     *
     * @param  int  $id
     * @return \Illuminate\Http\Response
     */
    public function show($id)
    {
        return response()->json(\App\Models\Department::findOrFail($id));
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
        $department = \App\Models\Department::findOrFail($id);
        $data = $request->validate([
            'name' => 'sometimes|string|max:255',
            'code' => [
                'sometimes',
                'string',
                'max:50',
                // Ignore current record for uniqueness check on update
                Rule::unique('departments', 'code')->ignore($department->id),
            ],
            'status' => 'sometimes|string|in:Active,Inactive',
        ]);

        try {
            $department->update($data);
        } catch (QueryException $e) {
            if ($e->getCode() === '23000') {
                return response()->json([
                    'message' => 'The department code has already been taken.',
                    'errors' => [ 'code' => ['The department code has already been taken.'] ],
                ], 422);
            }
            throw $e;
        }
        return response()->json($department);
    }

    /**
     * Remove the specified resource from storage.
     *
     * @param  int  $id
     * @return \Illuminate\Http\Response
     */
    public function destroy($id)
    {
        $department = \App\Models\Department::findOrFail($id);
        $department->delete();
        return response()->json(null, 204);
    }
}
