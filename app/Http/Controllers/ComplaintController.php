<?php

namespace App\Http\Controllers;

use App\Models\Complaint;
use App\Models\ComplaintReply;
use App\Models\Service;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;

class ComplaintController extends Controller
{
    // Halaman Form Keluhan/Saran (Pelanggan)
    public function create()
    {
        $services = Service::orderBy('name')->get(['id', 'name']);

        return Inertia::render('Pelanggan/Complaints/Create', [
            'services' => $services,
        ]);
    }

    // Simpan Keluhan/Saran (Pelanggan)
    public function store(Request $request)
    {
        $validated = $request->validate([
            'type' => 'required|in:keluhan,saran',
            'service_id' => 'nullable|exists:services,id',
            'subject' => 'required|string|max:150',
            'message' => 'required|string',
        ]);

        Complaint::create([
            'user_id' => Auth::id(),
            'service_id' => $validated['service_id'] ?: null,
            'type' => $validated['type'],
            'subject' => $validated['subject'],
            'message' => $validated['message'],
            'status' => 'menunggu',
        ]);

        return redirect()->route('pelanggan.complaints.history')
            ->with('success', 'Keluhan/saran berhasil dikirim dan menunggu tanggapan admin.');
    }

    // Halaman Riwayat Keluhan & Balasan (Pelanggan)
    public function history()
    {
        $complaints = Complaint::with(['service:id,name', 'replies.admin:id,name'])
            ->where('user_id', Auth::id())
            ->latest()
            ->get()
            ->map(function ($complaint) {
                return [
                    'id' => $complaint->id,
                    'type' => $complaint->type,
                    'service_name' => $complaint->service?->name,
                    'subject' => $complaint->subject,
                    'message' => $complaint->message,
                    'status' => $complaint->status,
                    'created_at' => $complaint->created_at->format('d-m-Y H:i'),
                    'replies' => $complaint->replies->map(function ($reply) {
                        return [
                            'id' => $reply->id,
                            'admin_name' => $reply->admin->name,
                            'reply' => $reply->reply,
                            'created_at' => $reply->created_at->format('d-m-Y H:i'),
                        ];
                    }),
                ];
            });

        return Inertia::render('Pelanggan/Complaints/History', [
            'complaints' => $complaints,
        ]);
    }

    // Halaman Daftar Keluhan dengan Filter Status (Admin)
    public function adminIndex(Request $request)
    {
        $statusFilter = $request->query('status', 'semua');

        $query = Complaint::with(['user:id,name', 'service:id,name'])->latest();

        if (in_array($statusFilter, ['menunggu', 'dibalas'])) {
            $query->where('status', $statusFilter);
        }

        $complaints = $query->get()->map(function ($complaint) {
            return [
                'id' => $complaint->id,
                'user_name' => $complaint->user->name,
                'service_name' => $complaint->service?->name,
                'type' => $complaint->type,
                'subject' => $complaint->subject,
                'status' => $complaint->status,
                'created_at' => $complaint->created_at->format('d-m-Y'),
            ];
        });

        return Inertia::render('Admin/Complaints/Index', [
            'complaints' => $complaints,
            'currentStatus' => $statusFilter,
        ]);
    }

    // Halaman Form Balas Keluhan (Admin)
    public function showReply(Complaint $complaint)
    {
        $complaint->load(['user:id,name,email', 'service:id,name', 'replies.admin:id,name']);

        return Inertia::render('Admin/Complaints/Reply', [
            'complaint' => [
                'id' => $complaint->id,
                'user_name' => $complaint->user->name,
                'service_name' => $complaint->service?->name,
                'type' => $complaint->type,
                'subject' => $complaint->subject,
                'message' => $complaint->message,
                'status' => $complaint->status,
                'created_at' => $complaint->created_at->format('d-m-Y H:i'),
                'replies' => $complaint->replies->map(function ($reply) {
                    return [
                        'id' => $reply->id,
                        'admin_name' => $reply->admin->name,
                        'reply' => $reply->reply,
                        'created_at' => $reply->created_at->format('d-m-Y H:i'),
                    ];
                }),
            ],
        ]);
    }

    // Simpan Balasan & Ubah Status menjadi 'dibalas' (Admin)
    public function reply(Request $request, Complaint $complaint)
    {
        $validated = $request->validate([
            'reply' => 'required|string',
        ]);

        ComplaintReply::create([
            'complaint_id' => $complaint->id,
            'admin_id' => Auth::id(),
            'reply' => $validated['reply'],
        ]);

        $complaint->markReplied();

        return redirect()->route('admin.complaints.index')
            ->with('success', 'Balasan berhasil dikirim ke pelanggan.');
    }
}