<?php

namespace App\Http\Controllers;

use App\Models\FamilyGroup;
use App\Models\Patient;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;
use Inertia\Response;

class FamilyGroupController extends Controller
{
    public function index(): Response
    {
        $user = Auth::user();
        $patient = $user->patients()->first();

        $familyMembers = collect();
        $familyGroup = null;

        if ($patient && $patient->family_group_id) {
            $familyGroup = FamilyGroup::with('patients.user')->find($patient->family_group_id);
            $familyMembers = $familyGroup?->patients ?? collect();
        }

        return Inertia::render('Patient/FamilyMembers', [
            'familyGroup' => $familyGroup ? [
                'id' => $familyGroup->id,
                'name' => $familyGroup->name,
                'primary_patient_id' => $familyGroup->primary_patient_id,
            ] : null,
            'familyMembers' => $familyMembers->map(function ($member) use ($patient) {
                return [
                    'id' => $member->id,
                    'full_name' => $member->user->name ?? ($member->first_name . ' ' . $member->last_name),
                    'first_name' => $member->first_name,
                    'last_name' => $member->last_name,
                    'date_of_birth' => $member->date_of_birth?->format('Y-m-d'),
                    'relationship' => $member->relationship_to_primary,
                    'has_account' => $member->user_id !== null,
                    'is_primary' => $member->id === $patient->id,
                    'phone' => $member->phone,
                ];
            }),
            'isPrimary' => $patient ? $patient->id === ($familyGroup?->primary_patient_id) : false,
        ]);
    }

    public function store(Request $request): RedirectResponse
    {
        $user = Auth::user();
        $patient = $user->patients()->first();

        if (!$patient) {
            return redirect()->back()->withErrors(['error' => 'Patient record not found.']);
        }

        $request->validate([
            'first_name' => 'required|string|max:255',
            'last_name' => 'required|string|max:255',
            'date_of_birth' => 'nullable|date',
            'relationship' => 'nullable|string|in:child,spouse,other',
            'phone' => 'nullable|string|max:20',
        ]);

        $familyGroup = $patient->familyGroup;
        if (!$familyGroup) {
            $familyGroup = FamilyGroup::create([
                'name' => 'عائلة ' . ($patient->first_name ?? $user->name),
                'primary_patient_id' => $patient->id,
                'phone' => $patient->phone,
            ]);
            $patient->update(['family_group_id' => $familyGroup->id]);
        }

        $existingCount = Patient::where('family_group_id', $familyGroup->id)->count();
        if ($existingCount >= 4) {
            return redirect()->back()->withErrors(['error' => 'Maximum 4 family members allowed per group.']);
        }

        Patient::create([
            'user_id' => null,
            'family_group_id' => $familyGroup->id,
            'first_name' => $request->first_name,
            'last_name' => $request->last_name,
            'phone' => $request->phone ?? $patient->phone,
            'date_of_birth' => $request->date_of_birth,
            'relationship_to_primary' => $request->relationship ?? 'child',
            'is_family_member' => true,
        ]);

        return redirect()->route('patient.family.index');
    }

    public function destroy(Patient $member): RedirectResponse
    {
        $user = Auth::user();
        $patient = $user->patients()->first();

        if (!$patient || $member->id === $patient->id) {
            return redirect()->back()->withErrors(['error' => 'Cannot remove yourself from the family group.']);
        }

        $familyGroup = $patient->familyGroup;
        if (!$familyGroup || $member->family_group_id !== $familyGroup->id) {
            return redirect()->back()->withErrors(['error' => 'This patient is not in your family group.']);
        }

        if ($familyGroup->primary_patient_id !== $patient->id) {
            return redirect()->back()->withErrors(['error' => 'Only the primary account holder can remove family members.']);
        }

        $member->delete();

        return redirect()->route('patient.family.index');
    }
}
