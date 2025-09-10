<?php

namespace App\Http\Controllers;

use App\Models\JobPost;
use Illuminate\Http\Request;
use Illuminate\Http\JsonResponse;
use Illuminate\Validation\Rule;

class JobPostController extends Controller
{
    public function index(Request $request): JsonResponse
    {
        $query = JobPost::with('applicants');

        if ($request->has('department')) {
            $query->byDepartment($request->department);
        }

        if ($request->has('is_active')) {
            $isActive = filter_var($request->is_active, FILTER_VALIDATE_BOOLEAN);
            $query->where('is_active', $isActive);
        }


        if ($request->has('search')) {
            $query->where('title', 'like', '%' . $request->search . '%');
        }

        $perPage = $request->get('per_page', 15);
        $perPage = min($perPage, 100);
        $paginator = $query->paginate($perPage);

        return response()->json([
            'message' => 'Job posts fetched successfully',
            'data' => $paginator->items(),
            'meta' => [
                'current_page' => $paginator->currentPage(),
                'last_page' => $paginator->lastPage(),
                'per_page' => $paginator->perPage(),
                'total' => $paginator->total(),
            ],
        ]);
    }

    public function store(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'title' => 'required|string|max:255',
            'description' => 'required|string',
            'department' => 'nullable|string|max:255',
            'is_active' => 'boolean',
        ]);

        $jobPost = JobPost::create($validated);

        return response()->json([
            'message' => 'Job post created successfully',
            'data' => $jobPost,
        ], 201);
    }

    public function show(JobPost $jobPost): JsonResponse
    {
        $jobPost->load('applicants');

        return response()->json([
            'message' => 'Job post fetched successfully',
            'data' => $jobPost,
        ]);
    }

    public function update(Request $request, JobPost $jobPost): JsonResponse
    {
        $validated = $request->validate([
            'title' => 'sometimes|required|string|max:255',
            'description' => 'sometimes|required|string',
            'department' => 'nullable|string|max:255',
            'is_active' => 'sometimes|boolean',
        ]);

        $jobPost->update($validated);

        return response()->json([
            'message' => 'Job post updated successfully',
            'data' => $jobPost,
        ]);
    }

    public function destroy(JobPost $jobPost): JsonResponse
    {
        $jobPost->delete();

        return response()->json(['message' => 'Job post deleted successfully', 'data' => $jobPost]);
    }

    public function applicants(Request $request, JobPost $jobPost): JsonResponse
    {
        $query = $jobPost->applicants();

        if ($request->has('status')) {
            $query->withStatus($request->status);
        }
        if ($request->has('search')) {
            $search = $request->search;
            $query->where(function ($q) use ($search) {
                $q->where('first_name', 'like', '%' . $search . '%')
                    ->orWhere('last_name', 'like', '%' . $search . '%')
                    ->orWhere('email', 'like', '%' . $search . '%');
            });
        }

        $perPage = $request->get('per_page', 15);
        $perPage = min($perPage, 100);
        $paginator = $query->paginate($perPage);

        return response()->json([
            'message' => 'Applicants fetched successfully',
            'data' => $paginator->items(),
            'meta' => [
                'current_page' => $paginator->currentPage(),
                'last_page' => $paginator->lastPage(),
                'per_page' => $paginator->perPage(),
                'total' => $paginator->total(),
            ],
        ]);
    }
}
