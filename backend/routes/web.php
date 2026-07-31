<?php

use App\Http\Controllers\AppointmentController;
use App\Http\Controllers\DoctorController;
use App\Http\Controllers\FamilyGroupController;
use App\Http\Controllers\PatientController;
use App\Http\Controllers\ProfileController;
use Illuminate\Foundation\Application;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

Route::get('/', function () {
    return Inertia::render('Welcome', [
        'canLogin'      => Route::has('login'),
        'canRegister'   => Route::has('register'),
        'laravelVersion'=> Application::VERSION,
        'phpVersion'    => PHP_VERSION,
    ]);
})->name('home');

// ─── Patient Routes ────────────────────────────────────────────────────────────
Route::middleware(['auth', 'role:patient'])->group(function () {
    Route::get('/dashboard', [PatientController::class, 'dashboard'])->name('patient.dashboard');
    Route::get('/appointments/create', [AppointmentController::class, 'create'])->name('patient.appointments.create');
    Route::post('/appointments', [AppointmentController::class, 'store'])->name('patient.appointments.store');
    Route::post('/appointments/family', [AppointmentController::class, 'familyStore'])->name('patient.appointments.family-store');
    Route::get('/appointments/consecutive-slots', [AppointmentController::class, 'consecutiveSlots'])->name('patient.appointments.consecutive-slots');
    Route::get('/my-appointments', [AppointmentController::class, 'index'])->name('patient.appointments');

    // Family Group Management
    Route::get('/family', [FamilyGroupController::class, 'index'])->name('patient.family.index');
    Route::post('/family', [FamilyGroupController::class, 'store'])->name('patient.family.store');
    Route::delete('/family/{member}', [FamilyGroupController::class, 'destroy'])->name('patient.family.destroy');
});

// ─── Doctor Routes ─────────────────────────────────────────────────────────────
Route::middleware(['auth', 'role:doctor'])->group(function () {
    Route::get('/doctor/dashboard', [DoctorController::class, 'dashboard'])->name('doctor.dashboard');
    Route::get('/doctor/appointments', [AppointmentController::class, 'doctorIndex'])->name('doctor.appointments');
    Route::patch('/appointments/{appointment}/status', [AppointmentController::class, 'updateStatus'])->name('doctor.appointments.status');
    Route::get('/doctor/patients', [DoctorController::class, 'patients'])->name('doctor.patients');
    Route::get('/doctor/patients/{patient}', [DoctorController::class, 'showPatient'])->name('doctor.patient.show');
});

// ─── General Dashboard Redirect ────────────────────────────────────────────────
Route::middleware('auth')->get('/redirect-dashboard', function () {
    $user = auth()->user();
    if ($user->role === 'doctor') {
        return redirect()->route('doctor.dashboard');
    }
    return redirect()->route('patient.dashboard');
})->name('dashboard');

// ─── Shared Auth Routes ────────────────────────────────────────────────────────
Route::middleware('auth')->group(function () {
    Route::get('/profile', [ProfileController::class, 'edit'])->name('profile.edit');
    Route::patch('/profile', [ProfileController::class, 'update'])->name('profile.update');
    Route::patch('/profile/locale', [ProfileController::class, 'updateLocale'])->name('profile.locale');
    Route::delete('/profile', [ProfileController::class, 'destroy'])->name('profile.destroy');
});

require __DIR__.'/auth.php';
