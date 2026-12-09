<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Hash;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        // 1. Akun Admin & Pelanggan
        User::create([
            'name' => 'Admin Seven Smarts',
            'email' => 'admin@sevensmarts.id',
            'password' => Hash::make('password'),
            'role' => 'admin',
        ]);

        User::create([
            'name' => 'Pelanggan Satu',
            'email' => 'pelanggan@gmail.com',
            'password' => Hash::make('password'),
            'role' => 'pelanggan',
        ]);

        // 2. Data Layanan Awal CV Seven Smarts Indonesia
        DB::table('services')->insert([
            [
                'name' => 'Pembuatan Website & Sistem Informasi',
                'description' => 'Layanan perancangan dan pengembangan website profil perusahaan, e-commerce, maupun sistem informasi berbasis web.',
                'created_at' => now(),
                'updated_at' => now(),
            ],
            [
                'name' => 'Pengembangan Aplikasi Mobile',
                'description' => 'Pembuatan aplikasi Android dan iOS sesuai kebutuhan operasional bisnis maupun instansi.',
                'created_at' => now(),
                'updated_at' => now(),
            ],
            [
                'name' => 'Konsultasi IT & Maintenance Sistem',
                'description' => 'Layanan pendampingan teknis, pemeliharaan server, serta pembaruan fitur sistem secara berkala.',
                'created_at' => now(),
                'updated_at' => now(),
            ],
        ]);
    }
}