<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Spatie\Permission\Models\Role;
use App\Models\User;
use App\Models\InstructorProfile; // NOUVEAU: Importe le modèle InstructorProfile
use App\Models\StudentProfile;    // NOUVEAU: Importe le modèle StudentProfile
use Illuminate\Support\Facades\Hash;

class RolesAndSuperAdminSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        app()[\Spatie\Permission\PermissionRegistrar::class]->forgetCachedPermissions();

        // 1. Créer les rôles s'ils n'existent pas
        $superAdminRole = Role::firstOrCreate(['name' => 'super_admin', 'guard_name' => 'web']);
        $adminRole = Role::firstOrCreate(['name' => 'admin', 'guard_name' => 'web']);
        $instructorRole = Role::firstOrCreate(['name' => 'instructor', 'guard_name' => 'web']);
        $studentRole = Role::firstOrCreate(['name' => 'student', 'guard_name' => 'web']);

        $this->command->info('Rôles créés ou vérifiés.');

        // 2. Créer un Super Admin si aucun n'existe
        $superAdminUser = User::firstOrCreate(
            ['email' => 'superadmin@example.com'],
            [
                'name' => 'Super Admin',
                'password' => Hash::make('password'),
                'email_verified_at' => now(),
            ]
        );
        if (!$superAdminUser->hasRole('super_admin')) {
            $superAdminUser->assignRole('super_admin');
            $this->command->info('Super Admin créé et rôle assigné : superadmin@example.com');
        } else {
            $this->command->info('Super Admin existe déjà et a le rôle.');
        }

        // 3. Créer un Admin si aucun n'existe (pour les tests)
        $adminUser = User::firstOrCreate(
            ['email' => 'admin@example.com'],
            [
                'name' => 'Admin',
                'password' => Hash::make('password'),
                'email_verified_at' => now(),
            ]
        );
        if (!$adminUser->hasRole('admin')) {
            $adminUser->assignRole('admin');
            $this->command->info('Admin créé et rôle assigné : admin@example.com');
        } else {
            $this->command->info('Admin existe déjà et a le rôle.');
        }

        // 4. Créer un Instructeur si aucun n'existe (pour les tests)
        $instructorUser = User::firstOrCreate(
            ['email' => 'instructor@example.com'],
            [
                'name' => 'Instructor',
                'password' => Hash::make('password'),
                'email_verified_at' => now(),
            ]
        );
        if (!$instructorUser->hasRole('instructor')) {
            $instructorUser->assignRole('instructor');
            $this->command->info('Instructeur créé et rôle assigné : instructor@example.com');
            // NOUVEAU: Créer un profil instructeur et l'approuver pour le test
            $instructorUser->instructorProfile()->create([
                'bio' => 'Experienced instructor in web development.',
                'specialization' => 'Web Development',
                'is_approved' => true, // Approuvé pour le test
            ]);
            $this->command->info('Profil instructeur créé pour instructor@example.com');
        } else {
            $this->command->info('Instructeur existe déjà et a le rôle.');
            // Assurez-vous que le profil existe et est approuvé si l'utilisateur existe déjà
            if (!$instructorUser->instructorProfile()->exists()) {
                $instructorUser->instructorProfile()->create([
                    'bio' => 'Experienced instructor in web development.',
                    'specialization' => 'Web Development',
                    'is_approved' => true,
                ]);
                $this->command->info('Profil instructeur créé pour instructor@example.com (existant).');
            } else if (!$instructorUser->instructorProfile->is_approved) {
                $instructorUser->instructorProfile->update(['is_approved' => true]);
                $this->command->info('Profil instructeur mis à jour (approuvé) pour instructor@example.com.');
            }
        }

        // 5. Créer un Étudiant si aucun n'existe (pour les tests)
        $studentUser = User::firstOrCreate(
            ['email' => 'student@example.com'],
            [
                'name' => 'Student',
                'password' => Hash::make('password'),
                'email_verified_at' => now(),
            ]
        );
        if (!$studentUser->hasRole('student')) {
            $studentUser->assignRole('student');
            $this->command->info('Étudiant créé et rôle assigné : student@example.com');
            // NOUVEAU: Créer un profil étudiant
            $studentUser->studentProfile()->create([
                'date_of_birth' => '2000-01-01',
                'enrollment_date' => now(),
            ]);
            $this->command->info('Profil étudiant créé pour student@example.com');
        } else {
            $this->command->info('Étudiant existe déjà et a le rôle.');
            // Assurez-vous que le profil existe si l'utilisateur existe déjà
            if (!$studentUser->studentProfile()->exists()) {
                $studentUser->studentProfile()->create([
                    'date_of_birth' => '2000-01-01',
                    'enrollment_date' => now(),
                ]);
                $this->command->info('Profil étudiant créé pour student@example.com (existant).');
            }
        }
    }
}
