<?php

namespace Database\Factories;

use App\Models\Applicant;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends \Illuminate\Database\Eloquent\Factories\Factory<\App\Models\Applicant>
 */
class ApplicantFactory extends Factory
{

    protected $model = Applicant::class;

    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        $statuses = ['pending', 'reviewed', 'accepted', 'rejected'];
        $statusWeights = [40, 30, 20, 10]; // Weighted distribution

        $coverLetterTemplates = [
            'I am excited to apply for this position. With my background in {field}, I believe I would be a great fit for your team.',
            'I am writing to express my interest in this opportunity. My experience in {field} has prepared me well for this role.',
            'I am a passionate professional with expertise in {field}. I would love to contribute to your organization.',
            'With my strong background in {field}, I am confident that I can make a valuable contribution to your team.',
            'I am eager to bring my {field} skills to this position and help drive your company\'s success.',
        ];

        $fields = [
            'software development',
            'product management',
            'user experience design',
            'data analysis',
            'marketing strategy',
            'customer success',
            'sales and business development',
            'quality assurance',
            'business analysis',
            'project management',
        ];

        $field = $this->faker->randomElement($fields);
        $template = $this->faker->randomElement($coverLetterTemplates);
        $coverLetter = str_replace('{field}', $field, $template) . ' ' . $this->faker->paragraph(2);

        return [
            'first_name' => $this->faker->firstName(),
            'last_name' => $this->faker->lastName(),
            'email' => $this->faker->unique()->safeEmail(),
            'phone' => $this->faker->optional(0.8)->phoneNumber(),
            'resume_url' => $this->faker->optional(0.9)->url() . '/resume.pdf',
            'cover_letter' => $this->faker->optional(0.7)->passthrough($coverLetter),
            'status' => $this->faker->randomElement($statuses, $statusWeights),
            'created_at' => $this->faker->dateTimeBetween('-30 days', 'now'),
            'updated_at' => function (array $attributes) {
                return $this->faker->dateTimeBetween($attributes['created_at'], 'now');
            },
        ];
    }

    public function withStatus(string $status): static
    {
        return $this->state(fn(array $attributes) => [
            'status' => $status,
        ]);
    }

    public function pending(): static
    {
        return $this->withStatus('pending');
    }

    public function reviewed(): static
    {
        return $this->withStatus('reviewed');
    }

    public function accepted(): static
    {
        return $this->withStatus('accepted');
    }

    public function rejected(): static
    {
        return $this->withStatus('rejected');
    }

    public function complete(): static
    {
        return $this->state(fn(array $attributes) => [
            'phone' => $this->faker->phoneNumber(),
            'resume_url' => $this->faker->url() . '/resume.pdf',
            'cover_letter' => $this->faker->paragraphs(3, true),
        ]);
    }
}
