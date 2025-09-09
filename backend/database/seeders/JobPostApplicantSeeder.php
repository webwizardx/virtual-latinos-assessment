<?php

namespace Database\Seeders;

use App\Models\Applicant;
use App\Models\JobPost;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class JobPostApplicantSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        // Get all job posts and applicants
        $jobPosts = JobPost::all();
        $applicants = Applicant::all();

        // Create specific relationships for the first 10 job posts with predefined applicants
        $specificApplications = [
            // Senior Full-Stack Developer (Job ID: 1) - 3 applicants
            ['job_post_id' => 1, 'applicant_id' => 1, 'applied_at' => now()->subDays(5)],
            ['job_post_id' => 1, 'applicant_id' => 11, 'applied_at' => now()->subDays(6)],
            ['job_post_id' => 1, 'applicant_id' => 3, 'applied_at' => now()->subDays(4)],

            // Product Manager (Job ID: 2) - 2 applicants
            ['job_post_id' => 2, 'applicant_id' => 2, 'applied_at' => now()->subDays(8)],
            ['job_post_id' => 2, 'applicant_id' => 12, 'applied_at' => now()->subDays(9)],

            // UX/UI Designer (Job ID: 3) - 2 applicants
            ['job_post_id' => 3, 'applicant_id' => 3, 'applied_at' => now()->subDays(12)],
            ['job_post_id' => 3, 'applicant_id' => 13, 'applied_at' => now()->subDays(11)],

            // DevOps Engineer (Job ID: 4) - 2 applicants
            ['job_post_id' => 4, 'applicant_id' => 4, 'applied_at' => now()->subDays(3)],
            ['job_post_id' => 4, 'applicant_id' => 14, 'applied_at' => now()->subDays(5)],

            // Marketing Specialist (Job ID: 5) - 2 applicants
            ['job_post_id' => 5, 'applicant_id' => 5, 'applied_at' => now()->subDays(7)],
            ['job_post_id' => 5, 'applicant_id' => 15, 'applied_at' => now()->subDays(3)],

            // Data Scientist (Job ID: 6) - 1 applicant
            ['job_post_id' => 6, 'applicant_id' => 6, 'applied_at' => now()->subDays(2)],

            // Customer Success Manager (Job ID: 7) - 1 applicant
            ['job_post_id' => 7, 'applicant_id' => 7, 'applied_at' => now()->subDays(10)],

            // Sales Representative (Job ID: 8) - 1 applicant (inactive job)
            ['job_post_id' => 8, 'applicant_id' => 8, 'applied_at' => now()->subDays(1)],

            // Quality Assurance Engineer (Job ID: 9) - 1 applicant
            ['job_post_id' => 9, 'applicant_id' => 9, 'applied_at' => now()->subDays(4)],

            // Business Analyst (Job ID: 10) - 1 applicant
            ['job_post_id' => 10, 'applicant_id' => 10, 'applied_at' => now()->subHours(12)],

            // Some applicants applied to multiple positions
            ['job_post_id' => 1, 'applicant_id' => 2, 'applied_at' => now()->subDays(3)], // Michael Chen also applied to Full-Stack Developer
            ['job_post_id' => 3, 'applicant_id' => 1, 'applied_at' => now()->subDays(2)], // Sarah Johnson also applied to UX/UI Designer
            ['job_post_id' => 4, 'applicant_id' => 11, 'applied_at' => now()->subDays(1)], // Amanda Taylor also applied to DevOps
        ];

        // Create the specific applications
        foreach ($specificApplications as $application) {
            $jobPost = $jobPosts->find($application['job_post_id']);
            $applicant = $applicants->find($application['applicant_id']);

            if ($jobPost && $applicant) {
                $jobPost->applicants()->attach($applicant->id, [
                    'applied_at' => $application['applied_at'],
                    'created_at' => $application['applied_at'],
                    'updated_at' => $application['applied_at'],
                ]);
            }
        }

        // Create random applications for the remaining job posts and applicants
        $remainingJobPosts = $jobPosts->skip(10); // Skip the first 10 that already have specific applications
        $remainingApplicants = $applicants->skip(15); // Skip the first 15 that already have specific applications

        foreach ($remainingJobPosts as $jobPost) {
            // Each job post gets 0-8 random applicants
            $numberOfApplicants = rand(0, 8);
            $randomApplicants = $remainingApplicants->random($numberOfApplicants);

            foreach ($randomApplicants as $applicant) {
                $appliedAt = now()->subDays(rand(1, 30));

                $jobPost->applicants()->attach($applicant->id, [
                    'applied_at' => $appliedAt,
                    'created_at' => $appliedAt,
                    'updated_at' => $appliedAt,
                ]);
            }
        }

        // Create some cross-applications (applicants applying to multiple jobs)
        $crossApplicants = $applicants->random(20);
        foreach ($crossApplicants as $applicant) {
            $additionalJobs = $jobPosts->random(rand(1, 3));

            foreach ($additionalJobs as $jobPost) {
                // Check if applicant hasn't already applied to this job
                if (!$applicant->hasAppliedTo($jobPost)) {
                    $appliedAt = now()->subDays(rand(1, 25));

                    $jobPost->applicants()->attach($applicant->id, [
                        'applied_at' => $appliedAt,
                        'created_at' => $appliedAt,
                        'updated_at' => $appliedAt,
                    ]);
                }
            }
        }
    }
}
