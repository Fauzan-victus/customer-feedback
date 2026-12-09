<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Service extends Model
{
    use HasFactory;

    protected $fillable = [
        'name',
        'description',
    ];

    public function reviews()
    {
        return $this->hasMany(Review::class);
    }

    public function complaints()
    {
        return $this->hasMany(Complaint::class);
    }

    public function reviewCount(): int
    {
        return $this->relationLoaded('reviews')
            ? $this->reviews->count()
            : $this->reviews()->count();
    }

    public function averageRating(): float
    {
        if ($this->reviewCount() === 0) {
            return 0;
        }

        $avg = $this->relationLoaded('reviews')
            ? $this->reviews->avg('rating')
            : $this->reviews()->avg('rating');

        return round((float) $avg, 1);
    }

    public function starDistribution(): array
    {
        $reviews = $this->relationLoaded('reviews')
            ? $this->reviews
            : $this->reviews()->get(['rating']);

        $distribution = [];
        for ($n = 1; $n <= 5; $n++) {
            $distribution[$n] = $reviews->where('rating', $n)->count();
        }

        return $distribution;
    }

    public function satisfactionScore(): float
    {
        if ($this->reviewCount() === 0) {
            return 0;
        }

        return round(($this->averageRating() / 5) * 100, 1);
    }
}