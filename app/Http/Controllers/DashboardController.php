<?php

namespace App\Http\Controllers;

use App\Models\Service;
use Inertia\Inertia;

class DashboardController extends Controller
{
    // Halaman Dashboard Admin (Gambar 2.19)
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

        return Inertia::render('Admin/Dashboard', [
            'services' => $serviceStats,
            'chartData' => $chartData,
        ]);
    }

    // Halaman Detail Rating Layanan (Gambar 2.20)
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