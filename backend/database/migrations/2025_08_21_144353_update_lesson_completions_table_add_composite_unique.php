<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;
use Illuminate\Support\Facades\DB; // Importer la façade DB pour les requêtes brutes si nécessaire

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::table('lesson_completions', function (Blueprint $table) {
            // --- FIX CLÉ ICI : Supprimer la contrainte d'unicité incorrecte par son nom exact ---
            // Le nom 'lesson_completions_user_id_foreign' est celui qui apparaît dans votre erreur SQL.
            // C'est TRÈS inhabituel pour un index unique, cela suggère une FK qui a été rendue unique par erreur.
            // La syntaxe `dropUnique` peut prendre un array de colonnes ou le nom de l'index.
            // Puisque l'erreur donne un nom précis, nous allons essayer de le cibler.
            
            // Vérifier si la contrainte existe avant de tenter de la supprimer.
            // La façon la plus fiable de vérifier l'existence d'un index est de faire une requête DB brute,
            // car Schema::hasTable / hasColumn ne vérifient pas les indexes par nom.
            $tableName = 'lesson_completions';
            $indexName = 'lesson_completions_user_id_foreign'; // Le nom de la contrainte problématique

            // Tenter de supprimer la contrainte unique par son nom explicite
            // Utiliser DB::statement pour plus de flexibilité si Schema::dropUnique ne fonctionne pas
            // ou si la cont contrainte est une Foreign Key accidentellement unique.
            try {
                // Vérifier si l'index existe avant de le supprimer pour éviter les erreurs
                $sm = Schema::getConnection()->getDoctrineSchemaManager();
                $indexes = $sm->listTableIndexes($tableName);
                if (isset($indexes[strtolower($indexName)])) { // Les noms d'index Doctrine sont en minuscule
                    $table->dropUnique($indexName);
                } else {
                    // Si l'index avec ce nom n'est pas trouvé, cela signifie qu'il est peut-être déjà parti,
                    // ou qu'il a un autre nom. Votre capture d'écran montre des index avec le préfixe "supprimer_".
                    // Si l'erreur persiste après cette tentative, il faudra inspecter le nom exact dans votre DB.
                    // Pour le moment, nous allons également tenter de supprimer l'index par sa colonne si le nom ne fonctionne pas,
                    // selon la convention Laravel (table_column_unique).
                    try {
                        $table->dropUnique(['user_id']); // Tentative de suppression par convention
                    } catch (\Exception $e) {
                        // Ignorer si l'index n'existe pas ou a un nom différent
                    }
                }
            } catch (\Exception $e) {
                // Gestion d'erreur au cas où la table n'existerait pas ou autre problème
                // dd($e->getMessage()); // Décommenter pour déboguer si la migration échoue ici
            }


            // --- ÉTAPE 3: Ajouter la contrainte d'unicité correcte (composite) ---
            // Cette ligne permettra à un user_id d'avoir plusieurs lesson_id, mais chaque combinaison est unique.
            // Nous donnons un nouveau nom clair et distinct à cet index.
            $table->unique(['user_id', 'lesson_id'], 'user_lesson_completion_unique'); 
        });
    }

    /**
     * Annule les migrations.
     */
    public function down(): void
    {
        Schema::table('lesson_completions', function (Blueprint $table) {
            // --- Annuler l'ajout de la contrainte composite ---
            // Supprime l'index composite que nous avons ajouté.
            $table->dropUnique('user_lesson_completion_unique'); 

            // --- OPTIONNEL : Recréer l'ancienne contrainte si nécessaire (mais probablement pas) ---
            // Si vous avez réussi à supprimer 'lesson_completions_user_id_foreign' dans 'up',
            // et que vous vouliez le restaurer en cas de rollback, vous le feriez ici.
            // Mais comme c'était la source du problème, nous ne le recréerons pas ici.
        });
    }
};
