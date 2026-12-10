<?php

namespace App\Http\Controllers;

use App\Models\Review;
use App\Models\Service;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;

class ReviewController extends Controller
{
    public function store(Request $request, Service $service)
    {
        $userId = Auth::id();

        if (Review::existsFor($userId, $service->id)) {
            return redirect()->route('pelanggan.services.index')
                ->with('error', 'Anda sudah pernah menilai layanan ini.');
        }

        $validated = $request->validate([
            'rating' => 'required|integer|min:1|max:5',
            'comment' => 'required|string|max:1000',
        ]);

        Review::create([
            'user_id' => $userId,
            'service_id' => $service->id,
            'rating' => $validated['rating'],
            'comment' => $validated['comment'],
        ]);

        return redirect()->route('pelanggan.services.index')
            ->with('success', 'Terima kasih! Rating dan ulasan Anda berhasil dikirim.');
    }

    public function update(Request $request, Service $service)
    {
        $review = Review::where('user_id', Auth::id())
            ->where('service_id', $service->id)
            ->firstOrFail();

        $validated = $request->validate([
            'rating' => 'required|integer|min:1|max:5',
            'comment' => 'required|string|max:1000',
        ]);

        $review->update([
            'rating' => $validated['rating'],
            'comment' => $validated['comment'],
        ]);

        return redirect()->route('pelanggan.services.index')
            ->with('success', 'Rating dan ulasan Anda berhasil diperbarui.');
    }
}