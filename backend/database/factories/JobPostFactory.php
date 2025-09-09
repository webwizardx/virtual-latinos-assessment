<?php

namespace Database\Factories;

use App\Models\JobPost;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends \Illuminate\Database\Eloquent\Factories\Factory<\App\Models\JobPost>
 */
class JobPostFactory extends Factory
{

    protected $model = JobPost::class;

    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        $departments = [
            'Engineering',
            'Product',
            'Design',
            'Marketing',
            'Data & Analytics',
            'Customer Success',
            'Sales',
            'Business Operations',
            'Human Resources',
            'Finance',
        ];

        $jobTitles = [
            'Senior Full-Stack Developer',
            'Product Manager',
            'UX/UI Designer',
            'DevOps Engineer',
            'Marketing Specialist',
            'Data Scientist',
            'Customer Success Manager',
            'Sales Representative',
            'Quality Assurance Engineer',
            'Business Analyst',
            'Frontend Developer',
            'Backend Developer',
            'Mobile Developer',
            'Security Engineer',
            'Technical Writer',
            'Project Manager',
            'Content Marketing Manager',
            'User Researcher',
            'Data Engineer',
            'Solutions Architect',
        ];

        $descriptions = [
            'We are seeking an experienced professional to join our dynamic team. You will be responsible for developing innovative solutions and collaborating with cross-functional teams.',
            'Join our team as we build cutting-edge products that make a difference. You will work with talented individuals in a fast-paced, collaborative environment.',
            'We are looking for a passionate individual to drive our initiatives forward. This role offers excellent growth opportunities and the chance to work on exciting projects.',
            'Come be part of our mission to deliver exceptional value to our customers. You will have the opportunity to shape our products and make a real impact.',
            'We are seeking a dedicated professional to help us scale our operations. This role combines technical expertise with strategic thinking.',
        ];

        return [
            'title' => $this->faker->randomElement($jobTitles),
            'description' => $this->faker->randomElement($descriptions) . ' ' . $this->faker->paragraph(3),
            'department' => $this->faker->randomElement($departments),
            'is_active' => $this->faker->boolean(85), // 85% chance of being active
            'created_at' => $this->faker->dateTimeBetween('-30 days', 'now'),
            'updated_at' => function (array $attributes) {
                return $this->faker->dateTimeBetween($attributes['created_at'], 'now');
            },
        ];
    }

    public function active(): static
    {
        return $this->state(fn(array $attributes) => [
            'is_active' => true,
        ]);
    }

    public function inactive(): static
    {
        return $this->state(fn(array $attributes) => [
            'is_active' => false,
        ]);
    }

    public function department(string $department): static
    {
        return $this->state(fn(array $attributes) => [
            'department' => $department,
        ]);
    }
}
