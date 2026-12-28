<?php

namespace App\Http\Controllers;

use App\Models\Service;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;
use Illuminate\Validation\Rule;
use Inertia\Inertia;

class CustomerController extends Controller
{
    public function index()
    {
        $customers = User::where('role', 'pelanggan')
            ->with('services:id,name')
            ->withCount(['reviews', 'complaints'])
            ->latest()
            ->get()
            ->map(function ($customer) {
                return [
                    'id' => $customer->id,
                    'name' => $customer->name,
                    'email' => $customer->email,
                    'joined_at' => $customer->created_at->format('d-m-Y'),
                    'reviews_count' => $customer->reviews_count,
                    'complaints_count' => $customer->complaints_count,
                    'service_ids' => $customer->services->pluck('id')->values()->toArray(),
                    'services' => $customer->services->map(fn ($service) => [
                        'id' => $service->id,
                        'name' => $service->name,
                    ])->values(),
                ];
            });

        $services = Service::select('id', 'name')
            ->orderBy('name')
            ->get();

        return Inertia::render('Admin/Customers/Index', [
            'customers' => $customers,
            'services' => $services,
        ]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'email' => 'required|email|max:255|unique:users,email',
            'password' => 'required|string|min:8',
            'service_ids' => 'nullable|array',
            'service_ids.*' => 'integer|exists:services,id',
        ]);

        $customer = User::create([
            'name' => $validated['name'],
            'email' => $validated['email'],
            'password' => Hash::make($validated['password']),
            'role' => 'pelanggan',
        ]);

        $customer->services()->sync($validated['service_ids'] ?? []);

        return back()->with('success', 'Akun pelanggan berhasil dibuat dan hak akses layanan telah disimpan.');
    }

    public function update(Request $request, User $customer)
    {
        abort_if($customer->role !== 'pelanggan', 404);

        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'email' => ['required', 'email', 'max:255', Rule::unique('users', 'email')->ignore($customer->id)],
            'password' => 'nullable|string|min:8',
            'service_ids' => 'nullable|array',
            'service_ids.*' => 'integer|exists:services,id',
        ]);

        $updateData = [
            'name' => $validated['name'],
            'email' => $validated['email'],
        ];

        if (! empty($validated['password'])) {
            $updateData['password'] = Hash::make($validated['password']);
        }

        $customer->update($updateData);
        $customer->services()->sync($validated['service_ids'] ?? []);

        return back()->with('success', 'Data pelanggan dan akses layanan berhasil diperbarui.');
    }

    public function destroy(User $customer)
    {
        abort_if($customer->role !== 'pelanggan', 404);

        $customer->delete();

        return back()->with('success', 'Akun pelanggan berhasil dihapus.');
    }
}