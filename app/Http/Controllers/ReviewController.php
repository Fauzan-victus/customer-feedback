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

        // Pengecekan anti rating ganda sebelum validasi/simpan
        if (Review::existsFor($userId, $service->id)) {
            return back()->with('error', 'Anda sudah pernah menilai layanan ini.');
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

        return back()->with('success', 'Terima kasih! Rating dan ulasan Anda berhasil dikirim.');
    }
}