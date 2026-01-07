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
        Schema::create('cv_content', function (Blueprint $table) {
            $table->id();
            $table->foreignId('cv_section_id')->constrained('cv_sections')->cascadeOnDelete();
            $table->morphs('contentable'); // contentable_type, contentable_id
            $table->integer('order')->default(0);
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('cv_content');
    }
};
