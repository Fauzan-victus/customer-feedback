<?php

namespace App\Http\Controllers;

use App\Models\Review;
use App\Models\Service;
use Illuminate\Http\Request;

class ReviewController extends Controller
{
    public function store(Request $request, Service $service)
    {
        $user = $request->user();

        if (! $user->services()->where('services.id', $service->id)->exists()) {
            return redirect()->route('pelanggan.services.index')
                ->with('error', 'Anda belum terdaftar sebagai pengguna layanan ini.');
        }

        if (Review::existsFor($user->id, $service->id)) {
            return redirect()->route('pelanggan.services.index')
                ->with('error', 'Anda sudah pernah menilai layanan ini.');
        }

        $validated = $request->validate([
            'rating' => 'required|integer|min:1|max:5',
            'comment' => 'required|string|max:1000',
        ]);

        Review::create([
            'user_id' => $user->id,
            'service_id' => $service->id,
            'rating' => $validated['rating'],
            'comment' => $validated['comment'],
        ]);

        return redirect()->route('pelanggan.services.index')
            ->with('success', 'Terima kasih! Rating dan ulasan Anda berhasil dikirim.');
    }

    public function update(Request $request, Service $service)
    {
        $user = $request->user();

        if (! $user->services()->where('services.id', $service->id)->exists()) {
            return redirect()->route('pelanggan.services.index')
                ->with('error', 'Anda tidak memiliki akses untuk mengubah ulasan pada layanan ini.');
        }

        $review = Review::where('user_id', $user->id)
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