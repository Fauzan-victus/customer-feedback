<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('service_user', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->constrained()->cascadeOnDelete();
            $table->foreignId('service_id')->constrained()->cascadeOnDelete();
            $table->timestamps();

            $table->unique(['user_id', 'service_id']);
        });

        // Beri akses otomatis untuk pelanggan lama yang sudah pernah mengulas layanan
        if (Schema::hasTable('reviews')) {
            $existingReviews = DB::table('reviews')
                ->select('user_id', 'service_id')
                ->distinct()
                ->get();

            $now = now();
            foreach ($existingReviews as $review) {
                DB::table('service_user')->insertOrIgnore([
                    'user_id' => $review->user_id,
                    'service_id' => $review->service_id,
                    'created_at' => $now,
                    'updated_at' => $now,
                ]);
            }
        }
    }

    public function down(): void
    {
        Schema::dropIfExists('service_user');
    }
};