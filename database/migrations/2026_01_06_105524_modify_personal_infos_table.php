<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::table('personal_infos', function (Blueprint $table) {
            $table->dropColumn('objective');
            $table->json('display_preferences')->nullable(); // e.g. {"show_image": true, "show_address": true, "show_phone": true, etc.}
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('personal_infos', function (Blueprint $table) {
            $table->text('objective')->nullable();
            $table->dropColumn('display_preferences');
        });
    }
};
