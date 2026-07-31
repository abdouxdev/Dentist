<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('family_groups', function (Blueprint $table) {
            $table->foreignId('primary_patient_id')->nullable()->constrained('patients')->nullOnDelete()->after('id');
        });

        Schema::table('patients', function (Blueprint $table) {
            $table->string('relationship_to_primary')->nullable()->after('is_family_member');
        });

        Schema::table('appointments', function (Blueprint $table) {
            $table->uuid('booking_batch_id')->nullable()->after('family_group_id')->index();
        });
    }

    public function down(): void
    {
        Schema::table('appointments', function (Blueprint $table) {
            $table->dropColumn('booking_batch_id');
        });
        Schema::table('patients', function (Blueprint $table) {
            $table->dropColumn('relationship_to_primary');
        });
        Schema::table('family_groups', function (Blueprint $table) {
            $table->dropColumn('primary_patient_id');
        });
    }
};
