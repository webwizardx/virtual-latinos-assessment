<?php

namespace Database\Seeders;

use App\Models\Applicant;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class ApplicantSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        // Create specific applicants with predefined data
        $specificApplicants = [
            [
                'first_name' => 'Sarah',
                'last_name' => 'Johnson',
                'email' => 'sarah.johnson@email.com',
                'phone' => '+1-555-0123',
                'resume_url' => '/resumes/sarah_johnson_resume.pdf',
                'cover_letter' => 'I am excited to apply for the Senior Full-Stack Developer position. With over 6 years of experience in React and Laravel development, I believe I would be a great fit for your team.',
                'status' => 'pending',
                'created_at' => now()->subDays(5),
                'updated_at' => now()->subDays(5),
            ],
            [
                'first_name' => 'Michael',
                'last_name' => 'Chen',
                'email' => 'michael.chen@email.com',
                'phone' => '+1-555-0124',
                'resume_url' => '/resumes/michael_chen_resume.pdf',
                'cover_letter' => 'As a passionate Product Manager with 4 years of experience in agile environments, I am eager to contribute to your product development initiatives.',
                'status' => 'reviewed',
                'created_at' => now()->subDays(8),
                'updated_at' => now()->subDays(2),
            ],
            [
                'first_name' => 'Emily',
                'last_name' => 'Rodriguez',
                'email' => 'emily.rodriguez@email.com',
                'phone' => '+1-555-0125',
                'resume_url' => '/resumes/emily_rodriguez_resume.pdf',
                'cover_letter' => 'I am a creative UX/UI Designer with a strong portfolio in user-centered design. I would love to bring my design expertise to your team.',
                'status' => 'accepted',
                'created_at' => now()->subDays(12),
                'updated_at' => now()->subDays(1),
            ],
            [
                'first_name' => 'David',
                'last_name' => 'Kim',
                'email' => 'david.kim@email.com',
                'phone' => '+1-555-0126',
                'resume_url' => '/resumes/david_kim_resume.pdf',
                'cover_letter' => 'With extensive experience in cloud infrastructure and automation, I am excited about the DevOps Engineer opportunity at your company.',
                'status' => 'pending',
                'created_at' => now()->subDays(3),
                'updated_at' => now()->subDays(3),
            ],
            [
                'first_name' => 'Jessica',
                'last_name' => 'Williams',
                'email' => 'jessica.williams@email.com',
                'phone' => '+1-555-0127',
                'resume_url' => '/resumes/jessica_williams_resume.pdf',
                'cover_letter' => 'I am a results-driven Marketing Specialist with expertise in digital campaigns and analytics. I would be thrilled to join your marketing team.',
                'status' => 'reviewed',
                'created_at' => now()->subDays(7),
                'updated_at' => now()->subDays(1),
            ],
            [
                'first_name' => 'Alex',
                'last_name' => 'Thompson',
                'email' => 'alex.thompson@email.com',
                'phone' => '+1-555-0128',
                'resume_url' => '/resumes/alex_thompson_resume.pdf',
                'cover_letter' => 'As a Data Scientist with a PhD in Statistics and 5 years of industry experience, I am excited about the opportunity to work with your data team.',
                'status' => 'pending',
                'created_at' => now()->subDays(2),
                'updated_at' => now()->subDays(2),
            ],
            [
                'first_name' => 'Maria',
                'last_name' => 'Garcia',
                'email' => 'maria.garcia@email.com',
                'phone' => '+1-555-0129',
                'resume_url' => '/resumes/maria_garcia_resume.pdf',
                'cover_letter' => 'I am a dedicated Customer Success Manager with a proven track record of improving client satisfaction and retention rates.',
                'status' => 'rejected',
                'created_at' => now()->subDays(10),
                'updated_at' => now()->subDays(3),
            ],
            [
                'first_name' => 'James',
                'last_name' => 'Brown',
                'email' => 'james.brown@email.com',
                'phone' => '+1-555-0130',
                'resume_url' => '/resumes/james_brown_resume.pdf',
                'cover_letter' => 'With 8 years of B2B sales experience and a strong network in the tech industry, I am confident I can drive revenue growth for your company.',
                'status' => 'pending',
                'created_at' => now()->subDays(1),
                'updated_at' => now()->subDays(1),
            ],
            [
                'first_name' => 'Lisa',
                'last_name' => 'Davis',
                'email' => 'lisa.davis@email.com',
                'phone' => '+1-555-0131',
                'resume_url' => '/resumes/lisa_davis_resume.pdf',
                'cover_letter' => 'I am a meticulous QA Engineer with expertise in both manual and automated testing. I would love to ensure the quality of your software products.',
                'status' => 'reviewed',
                'created_at' => now()->subDays(4),
                'updated_at' => now()->subDays(1),
            ],
            [
                'first_name' => 'Robert',
                'last_name' => 'Wilson',
                'email' => 'robert.wilson@email.com',
                'phone' => '+1-555-0132',
                'resume_url' => '/resumes/robert_wilson_resume.pdf',
                'cover_letter' => 'As a Business Analyst with strong analytical skills and experience in process optimization, I am excited about the opportunity to work with your team.',
                'status' => 'pending',
                'created_at' => now()->subHours(12),
                'updated_at' => now()->subHours(12),
            ],
            [
                'first_name' => 'Amanda',
                'last_name' => 'Taylor',
                'email' => 'amanda.taylor@email.com',
                'phone' => '+1-555-0133',
                'resume_url' => '/resumes/amanda_taylor_resume.pdf',
                'cover_letter' => 'I am a passionate Full-Stack Developer with experience in modern web technologies. I am excited about the opportunity to contribute to your engineering team.',
                'status' => 'pending',
                'created_at' => now()->subDays(6),
                'updated_at' => now()->subDays(6),
            ],
            [
                'first_name' => 'Christopher',
                'last_name' => 'Anderson',
                'email' => 'christopher.anderson@email.com',
                'phone' => '+1-555-0134',
                'resume_url' => '/resumes/christopher_anderson_resume.pdf',
                'cover_letter' => 'With a background in product strategy and user research, I am eager to apply for the Product Manager position and drive innovation at your company.',
                'status' => 'accepted',
                'created_at' => now()->subDays(9),
                'updated_at' => now()->subDays(1),
            ],
            [
                'first_name' => 'Jennifer',
                'last_name' => 'Martinez',
                'email' => 'jennifer.martinez@email.com',
                'phone' => '+1-555-0135',
                'resume_url' => '/resumes/jennifer_martinez_resume.pdf',
                'cover_letter' => 'I am a creative designer with a focus on user experience and accessibility. I would love to bring my design skills to your UX/UI team.',
                'status' => 'pending',
                'created_at' => now()->subDays(11),
                'updated_at' => now()->subDays(11),
            ],
            [
                'first_name' => 'Kevin',
                'last_name' => 'Lee',
                'email' => 'kevin.lee@email.com',
                'phone' => '+1-555-0136',
                'resume_url' => '/resumes/kevin_lee_resume.pdf',
                'cover_letter' => 'As a DevOps Engineer with expertise in containerization and CI/CD pipelines, I am excited about the opportunity to optimize your infrastructure.',
                'status' => 'reviewed',
                'created_at' => now()->subDays(5),
                'updated_at' => now()->subDays(2),
            ],
            [
                'first_name' => 'Rachel',
                'last_name' => 'White',
                'email' => 'rachel.white@email.com',
                'phone' => '+1-555-0137',
                'resume_url' => '/resumes/rachel_white_resume.pdf',
                'cover_letter' => 'I am a data-driven Marketing Specialist with experience in growth marketing and campaign optimization. I would be thrilled to join your marketing team.',
                'status' => 'pending',
                'created_at' => now()->subDays(3),
                'updated_at' => now()->subDays(3),
            ],
        ];
        foreach ($specificApplicants as $applicantData) {
            Applicant::create($applicantData);
        }

        // Generate additional random applicants using factory
        Applicant::factory()
            ->count(50)
            ->create();

        Applicant::factory()
            ->count(10)
            ->pending()
            ->complete()
            ->create();

        Applicant::factory()
            ->count(5)
            ->accepted()
            ->complete()
            ->create();

        Applicant::factory()
            ->count(8)
            ->rejected()
            ->create();
    }
}
