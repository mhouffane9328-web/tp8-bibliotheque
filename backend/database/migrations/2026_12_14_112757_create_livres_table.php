<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('livres', function (Blueprint $table) {
            $table->id();
            $table->string('titre', 255);
            $table->string('auteur', 150);
            $table->decimal('prix', 10, 2);
            $table->integer('quantite');
            $table->timestamps();
        });

        DB::statement('ALTER TABLE livres ADD CONSTRAINT chk_livres_prix_positif_ou_nul CHECK (prix >= 0)');
        DB::statement('ALTER TABLE livres ADD CONSTRAINT chk_livres_quantite_positif_ou_nul CHECK (quantite >= 0)');
    }

    public function down(): void
    {
        Schema::dropIfExists('livres');
    }
};