<?php

namespace Database\Seeders;

use App\Models\User;
// use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        // Create admin user
        User::factory()->admin()->create([
            'name' => 'Jonathan Alvarado',
            'email' => 'jonathan.alvarado@virtuallatinos.com',
            'password' => bcrypt('password'),
        ]);

        // Create test regular user
        User::factory()->regular()->create([
            'name' => 'Susan Ospina',
            'email' => 'susan.ospina@virtuallatinos.com',
            'password' => bcrypt('password'),
        ]);

        // Seed job posts, applicants, and their relationships
        $this->call([
            JobPostSeeder::class,
            ApplicantSeeder::class,
            JobPostApplicantSeeder::class,
        ]);
    }
}
