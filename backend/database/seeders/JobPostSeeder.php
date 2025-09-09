<?php

namespace Database\Seeders;

use App\Models\JobPost;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class JobPostSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        // Create specific job posts with predefined data
        $specificJobs = [
            [
                'title' => 'Senior Full-Stack Developer',
                'description' => 'We are seeking an experienced Full-Stack Developer to join our dynamic team. You will be responsible for developing and maintaining web applications using modern technologies including React, Laravel, and PostgreSQL. The ideal candidate should have 5+ years of experience in both frontend and backend development.',
                'department' => 'Engineering',
                'is_active' => true,
                'created_at' => now()->subDays(15),
                'updated_at' => now()->subDays(15),
            ],
            [
                'title' => 'Product Manager',
                'description' => 'Join our product team as a Product Manager to drive the development of innovative solutions. You will work closely with engineering, design, and business teams to define product requirements, prioritize features, and ensure successful product launches. Experience with Agile methodologies and user research is essential.',
                'department' => 'Product',
                'is_active' => true,
                'created_at' => now()->subDays(12),
                'updated_at' => now()->subDays(12),
            ],
            [
                'title' => 'UX/UI Designer',
                'description' => 'We are looking for a creative UX/UI Designer to create intuitive and engaging user experiences. You will be responsible for designing user interfaces, conducting user research, creating wireframes and prototypes, and collaborating with development teams. Proficiency in Figma, Adobe Creative Suite, and user testing methodologies required.',
                'department' => 'Design',
                'is_active' => true,
                'created_at' => now()->subDays(10),
                'updated_at' => now()->subDays(10),
            ],
            [
                'title' => 'DevOps Engineer',
                'description' => 'Seeking a DevOps Engineer to manage our cloud infrastructure and deployment pipelines. You will work with AWS, Docker, Kubernetes, and CI/CD tools to ensure reliable and scalable systems. Experience with monitoring, security, and automation is crucial for this role.',
                'department' => 'Engineering',
                'is_active' => true,
                'created_at' => now()->subDays(8),
                'updated_at' => now()->subDays(8),
            ],
            [
                'title' => 'Marketing Specialist',
                'description' => 'Join our marketing team to develop and execute digital marketing campaigns. You will be responsible for content creation, social media management, email marketing, and analytics. Experience with marketing automation tools and data analysis is preferred.',
                'department' => 'Marketing',
                'is_active' => true,
                'created_at' => now()->subDays(6),
                'updated_at' => now()->subDays(6),
            ],
            [
                'title' => 'Data Scientist',
                'description' => 'We are seeking a Data Scientist to analyze complex datasets and provide actionable insights. You will work with machine learning algorithms, statistical analysis, and data visualization tools. Strong programming skills in Python or R and experience with big data technologies are required.',
                'department' => 'Data & Analytics',
                'is_active' => true,
                'created_at' => now()->subDays(4),
                'updated_at' => now()->subDays(4),
            ],
            [
                'title' => 'Customer Success Manager',
                'description' => 'Join our customer success team to ensure client satisfaction and retention. You will work directly with customers to understand their needs, provide support, and identify opportunities for growth. Excellent communication skills and experience with CRM systems are essential.',
                'department' => 'Customer Success',
                'is_active' => true,
                'created_at' => now()->subDays(2),
                'updated_at' => now()->subDays(2),
            ],
            [
                'title' => 'Sales Representative',
                'description' => 'We are looking for a motivated Sales Representative to drive revenue growth. You will be responsible for prospecting, qualifying leads, conducting sales presentations, and closing deals. Experience in B2B sales and CRM management is required.',
                'department' => 'Sales',
                'is_active' => false,
                'created_at' => now()->subDays(20),
                'updated_at' => now()->subDays(5),
            ],
            [
                'title' => 'Quality Assurance Engineer',
                'description' => 'Seeking a QA Engineer to ensure the quality of our software products. You will be responsible for creating test plans, executing manual and automated tests, and identifying bugs. Experience with testing frameworks and bug tracking tools is required.',
                'department' => 'Engineering',
                'is_active' => true,
                'created_at' => now()->subDays(1),
                'updated_at' => now()->subDays(1),
            ],
            [
                'title' => 'Business Analyst',
                'description' => 'Join our business analysis team to bridge the gap between business needs and technical solutions. You will gather requirements, analyze business processes, and work with stakeholders to define project scope. Strong analytical skills and experience with business process modeling are essential.',
                'department' => 'Business Operations',
                'is_active' => true,
                'created_at' => now(),
                'updated_at' => now(),
            ],
        ];

        foreach ($specificJobs as $jobData) {
            JobPost::create($jobData);
        }

        // Generate additional random job posts using factory
        JobPost::factory()
            ->count(15)
            ->create();
    }
}
