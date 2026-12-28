<?php

namespace App\Http\Controllers;

use App\Models\Complaint;
use App\Models\Review;
use App\Models\Service;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\DB;
use Inertia\Inertia;

class ServiceController extends Controller
{
    // Halaman Daftar Layanan (Pelanggan)
    public function index()
    {
        $user = Auth::user();
        $userId = $user->id;

        $assignedServiceIds = DB::table('service_user')
            ->where('user_id', $userId)
            ->pluck('service_id')
            ->toArray();

        $userReviewsCollection = Review::with('service:id,name')
            ->where('user_id', $userId)
            ->latest('updated_at')
            ->get();

        $userRatingByService = $userReviewsCollection
            ->pluck('rating', 'service_id')
            ->toArray();

        $services = Service::with('reviews')->get()->map(function ($service) use ($userRatingByService, $assignedServiceIds) {
            $hasReviewed = array_key_exists($service->id, $userRatingByService);

            return [
                'id' => $service->id,
                'name' => $service->name,
                'description' => $service->description,
                'average_rating' => $service->averageRating(),
                'review_count' => $service->reviewCount(),
                'has_reviewed' => $hasReviewed,
                'user_rating' => $hasReviewed ? $userRatingByService[$service->id] : null,
                'can_review' => in_array($service->id, $assignedServiceIds),
            ];
        });

        $userReviews = $userReviewsCollection->map(function ($review) {
            return [
                'id' => $review->id,
                'service_id' => $review->service_id,
                'service_name' => $review->service?->name ?? 'Layanan',
                'rating' => $review->rating,
                'comment' => $review->comment,
                'updated_at' => $review->updated_at->format('d-m-Y'),
            ];
        });

        $complaintsQuery = Complaint::with('service:id,name')
            ->where('user_id', $userId);

        $complaintStats = [
            'total' => (clone $complaintsQuery)->count(),
            'menunggu' => (clone $complaintsQuery)->where('status', 'menunggu')->count(),
            'dibalas' => (clone $complaintsQuery)->where('status', 'dibalas')->count(),
        ];

        $recentComplaints = (clone $complaintsQuery)
            ->latest()
            ->take(3)
            ->get()
            ->map(function ($complaint) {
                return [
                    'id' => $complaint->id,
                    'type' => $complaint->type,
                    'subject' => $complaint->subject,
                    'service_name' => $complaint->service?->name,
                    'status' => $complaint->status,
                    'created_at' => $complaint->created_at->format('d-m-Y'),
                ];
            });

        return Inertia::render('Pelanggan/Services/Index', [
            'services' => $services,
            'userReviews' => $userReviews,
            'complaintStats' => $complaintStats,
            'recentComplaints' => $recentComplaints,
        ]);
    }

    // Halaman Detail Layanan & Form Rating (Pelanggan)
    public function show(Service $service)
    {
        $service->load(['reviews.user']);

        $user = Auth::user();
        $canReview = DB::table('service_user')
            ->where('user_id', $user->id)
            ->where('service_id', $service->id)
            ->exists();

        $userReview = Review::where('user_id', $user->id)
            ->where('service_id', $service->id)
            ->first();

        $reviews = $service->reviews()
            ->with('user:id,name')
            ->latest()
            ->get()
            ->map(function ($review) {
                return [
                    'id' => $review->id,
                    'user_name' => $review->user->name,
                    'rating' => $review->rating,
                    'comment' => $review->comment,
                    'created_at' => $review->created_at->format('d-m-Y'),
                ];
            });

        return Inertia::render('Pelanggan/Services/Show', [
            'service' => [
                'id' => $service->id,
                'name' => $service->name,
                'description' => $service->description,
                'average_rating' => $service->averageRating(),
                'review_count' => $service->reviewCount(),
            ],
            'canReview' => $canReview,
            'userReview' => $userReview ? [
                'id' => $userReview->id,
                'rating' => $userReview->rating,
                'comment' => $userReview->comment,
            ] : null,
            'reviews' => $reviews,
        ]);
    }

    // Halaman Kelola Layanan (Admin)
    public function adminIndex()
    {
        $services = Service::latest()->get(['id', 'name', 'description']);

        return Inertia::render('Admin/Services/Index', [
            'services' => $services,
        ]);
    }

    // Simpan Layanan Baru (Admin)
    public function store(Request $request)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:150|unique:services,name',
            'description' => 'required|string',
        ]);

        Service::create($validated);

        return back()->with('success', 'Layanan berhasil ditambahkan.');
    }

    // Ubah Layanan (Admin)
    public function update(Request $request, Service $service)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:150|unique:services,name,' . $service->id,
            'description' => 'required|string',
        ]);

        $service->update($validated);

        return back()->with('success', 'Data layanan berhasil diperbarui.');
    }

    // Hapus Layanan (Admin)
    public function destroy(Service $service)
    {
        $service->delete();

        return back()->with('success', 'Layanan beserta ulasan terkait berhasil dihapus.');
    }
}