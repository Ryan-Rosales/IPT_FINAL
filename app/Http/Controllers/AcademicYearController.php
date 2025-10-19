<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;

class AcademicYearController extends Controller
{
    /**
     * Display a listing of the resource.
     *
     * @return \Illuminate\Http\Response
     */
    public function index()
    {
        return response()->json(\App\Models\AcademicYear::all());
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
            'year' => 'required|string|max:50',
            'status' => 'nullable|string|in:Active,Inactive',
        ]);
        $year = \App\Models\AcademicYear::create($data);
        return response()->json($year, 201);
    }

    /**
     * Display the specified resource.
     *
     * @param  int  $id
     * @return \Illuminate\Http\Response
     */
    public function show($id)
    {
        return response()->json(\App\Models\AcademicYear::findOrFail($id));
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
        $year = \App\Models\AcademicYear::findOrFail($id);
        $data = $request->validate([
            'year' => 'sometimes|string|max:50',
            'status' => 'sometimes|string|in:Active,Inactive',
        ]);
        $year->update($data);
        return response()->json($year);
    }

    /**
     * Remove the specified resource from storage.
     *
     * @param  int  $id
     * @return \Illuminate\Http\Response
     */
    public function destroy($id)
    {
        $year = \App\Models\AcademicYear::findOrFail($id);
        $year->delete();
        return response()->json(null, 204);
    }
}
