<?php

namespace App\Models;

use Database\Factories\JobPostFactory;
use Illuminate\Database\Eloquent\Casts\Attribute;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsToMany;

class JobPost extends Model
{
    use HasFactory;
    /**
     * The attributes that are mass assignable.
     *
     * @var list<string>
     */
    protected $fillable = [
        'title',
        'description',
        'department',
        'is_active',
    ];

    /**
     * The accessors to append to the model's array form.
     *
     * @var array
     */
    protected $appends = [
        'status',
    ];

    protected static function newFactory()
    {
        return JobPostFactory::new();
    }

    /**
     * Get the attributes that should be cast.
     *
     * @return array<string, string>
     */
    protected $casts = [
        'is_active' => 'boolean',
    ];

    public function applicants(): BelongsToMany
    {
        return $this->belongsToMany(Applicant::class, 'job_post_applicant')
            ->withPivot('applied_at')
            ->withTimestamps()
            ->orderBy('job_post_applicant.applied_at', 'desc');
    }

    public function scopeActive($query)
    {
        return $query->where('is_active', true);
    }

    public function scopeInactive($query)
    {
        return $query->where('is_active', false);
    }

    public function scopeByDepartment($query, string $department)
    {
        return $query->where('department', $department);
    }

    public function getApplicantCountAttribute(): int
    {
        return $this->applicants()->count();
    }

    public function getLatestApplicationDateAttribute()
    {
        return $this->applicants()->latest('job_post_applicant.applied_at')->first()?->pivot?->applied_at;
    }

    public function status(): Attribute
    {
        return Attribute::make(
            get: fn() => $this->is_active ? 'Active' : 'Inactive',
        );
    }
}
