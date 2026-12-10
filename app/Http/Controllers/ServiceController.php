<?php

namespace App\Http\Controllers;

use App\Models\Review;
use App\Models\Service;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;

class ServiceController extends Controller
{
    // Halaman Daftar Layanan (Pelanggan)
    public function index()
    {
        $reviewedServiceIds = Review::where('user_id', Auth::id())
            ->pluck('service_id')
            ->toArray();

        $services = Service::with('reviews')->get()->map(function ($service) use ($reviewedServiceIds) {
            return [
                'id' => $service->id,
                'name' => $service->name,
                'description' => $service->description,
                'average_rating' => $service->averageRating(),
                'review_count' => $service->reviewCount(),
                'has_reviewed' => in_array($service->id, $reviewedServiceIds),
            ];
        });

        return Inertia::render('Pelanggan/Services/Index', [
            'services' => $services,
        ]);
    }

    // Halaman Detail Layanan & Form Rating (Pelanggan)
    public function show(Service $service)
    {
        $service->load(['reviews.user']);

        $userReview = Review::where('user_id', Auth::id())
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