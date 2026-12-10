<?php

namespace App\Http\Controllers;

use App\Models\Service;
use App\Models\User;
use Inertia\Inertia;

class DashboardController extends Controller
{
    // Halaman Dashboard Admin
    public function index()
    {
        $services = Service::with('reviews')->get();

        $serviceStats = $services->map(function ($service) {
            return [
                'id' => $service->id,
                'name' => $service->name,
                'average_rating' => $service->averageRating(),
                'review_count' => $service->reviewCount(),
                'satisfaction_score' => $service->satisfactionScore(),
                'star_distribution' => $service->starDistribution(),
            ];
        });

        // Agregasi distribusi bintang untuk grafik batang Recharts
        $totalDistribution = [1 => 0, 2 => 0, 3 => 0, 4 => 0, 5 => 0];
        foreach ($serviceStats as $stat) {
            for ($star = 1; $star <= 5; $star++) {
                $totalDistribution[$star] += $stat['star_distribution'][$star];
            }
        }

        $chartData = [];
        for ($star = 1; $star <= 5; $star++) {
            $chartData[] = [
                'bintang' => $star . '★',
                'jumlah' => $totalDistribution[$star],
            ];
        }

        // Data Daftar Pelanggan beserta detail aktivitasnya
        $customers = User::where('role', 'pelanggan')
            ->with(['reviews.service:id,name', 'complaints.service:id,name'])
            ->latest()
            ->get()
            ->map(function ($user) {
                return [
                    'id' => $user->id,
                    'name' => $user->name,
                    'email' => $user->email,
                    'joined_at' => $user->created_at->format('d-m-Y'),
                    'reviews_count' => $user->reviews->count(),
                    'complaints_count' => $user->complaints->count(),
                    'reviews' => $user->reviews->map(function ($review) {
                        return [
                            'id' => $review->id,
                            'service_name' => $review->service?->name ?? '-',
                            'rating' => $review->rating,
                            'comment' => $review->comment,
                            'created_at' => $review->created_at->format('d-m-Y'),
                        ];
                    }),
                    'complaints' => $user->complaints->map(function ($complaint) {
                        return [
                            'id' => $complaint->id,
                            'type' => $complaint->type,
                            'service_name' => $complaint->service?->name,
                            'subject' => $complaint->subject,
                            'status' => $complaint->status,
                            'created_at' => $complaint->created_at->format('d-m-Y'),
                        ];
                    }),
                ];
            });

        return Inertia::render('Admin/Dashboard', [
            'services' => $serviceStats,
            'chartData' => $chartData,
            'customers' => $customers,
        ]);
    }

    // Halaman Detail Rating Layanan
    public function show(Service $service)
    {
        $service->load(['reviews.user:id,name']);

        $dist = $service->starDistribution();
        $chartData = [];
        for ($star = 1; $star <= 5; $star++) {
            $chartData[] = [
                'bintang' => $star . '★',
                'jumlah' => $dist[$star],
            ];
        }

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

        return Inertia::render('Admin/Services/Show', [
            'service' => [
                'id' => $service->id,
                'name' => $service->name,
                'average_rating' => $service->averageRating(),
                'review_count' => $service->reviewCount(),
                'satisfaction_score' => $service->satisfactionScore(),
            ],
            'chartData' => $chartData,
            'reviews' => $reviews,
        ]);
    }
}