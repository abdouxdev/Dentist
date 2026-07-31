<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;

class FamilyGroup extends Model
{
    protected $fillable = [
        'name', 'phone', 'address', 'notes', 'primary_patient_id',
    ];

    public function patients(): HasMany
    {
        return $this->hasMany(Patient::class);
    }

    public function appointments(): HasMany
    {
        return $this->hasMany(Appointment::class);
    }

    public function primaryPatient()
    {
        return $this->belongsTo(Patient::class, 'primary_patient_id');
    }
}
