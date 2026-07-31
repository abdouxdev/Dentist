<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Patient extends Model
{
    protected $fillable = [
        'user_id', 'first_name', 'last_name', 'phone', 'email',
        'date_of_birth', 'gender', 'address', 'notes',
        'family_group_id', 'is_family_member', 'relationship_to_primary',
    ];

    protected function casts(): array
    {
        return [
            'date_of_birth' => 'date',
            'is_family_member' => 'boolean',
        ];
    }

    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }

    public function familyGroup(): BelongsTo
    {
        return $this->belongsTo(FamilyGroup::class);
    }

    public function appointments(): HasMany
    {
        return $this->hasMany(Appointment::class);
    }
}
