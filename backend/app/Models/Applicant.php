<?php

namespace App\Models;

use Database\Factories\ApplicantFactory;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsToMany;

class Applicant extends Model
{
    use HasFactory;
    /**
     * The attributes that are mass assignable.
     *
     * @var list<string>
     */
    protected $fillable = [
        'first_name',
        'last_name',
        'email',
        'phone',
        'resume_url',
        'cover_letter',
        'status',
    ];

    protected static function newFactory()
    {
        return ApplicantFactory::new();
    }

    /**
     * The attributes that should be cast.
     *
     * @var array<string, string>
     */
    protected $casts = [];

    public function jobPosts(): BelongsToMany
    {
        return $this->belongsToMany(JobPost::class, 'job_post_applicant')
            ->withPivot('applied_at')
            ->withTimestamps()
            ->orderBy('job_post_applicant.applied_at', 'desc');
    }

    public function scopeWithStatus($query, string $status)
    {
        return $query->where('status', $status);
    }

    public function scopePending($query)
    {
        return $query->where('status', 'pending');
    }

    public function scopeReviewed($query)
    {
        return $query->where('status', 'reviewed');
    }

    public function scopeAccepted($query)
    {
        return $query->where('status', 'accepted');
    }

    public function scopeRejected($query)
    {
        return $query->where('status', 'rejected');
    }

    public function getFullNameAttribute(): string
    {
        return "{$this->first_name} {$this->last_name}";
    }

    public function getApplicationCountAttribute(): int
    {
        return $this->jobPosts()->count();
    }

    public function getLatestApplicationDateAttribute()
    {
        return $this->jobPosts()->latest('job_post_applicant.applied_at')->first()?->pivot?->applied_at;
    }

    public function hasAppliedTo(JobPost $jobPost): bool
    {
        return $this->jobPosts()->where('job_post_id', $jobPost->id)->exists();
    }
}
