<?php

namespace App\Services;

use App\Models\Enrollment;
use App\Models\Certificate;
use Barryvdh\DomPDF\Facade\Pdf;
use Illuminate\Support\Facades\Storage;
use Carbon\Carbon;
use Illuminate\Support\Facades\Log;
use Exception;

class CertificateService
{
    public function generateForEnrollment(Enrollment $enrollment)
    {
        $certificate = $enrollment->certificate()->first();

        if ($certificate && Storage::disk('public')->exists($certificate->certificate_url)) {
            return $certificate;
        }

        $user = $enrollment->user;
        $course = $enrollment->course;
        $issueDate = Carbon::now();

        $pdf = Pdf::loadView('admin.certificates.template', [
            'user' => $user,
            'course' => $course,
            'issue_date' => $issueDate,
        ]);

        // 🔥 Nouveau nom de fichier lisible
        $sanitizedUserName = preg_replace('/[^A-Za-z0-9\-]/', '_', $user->name);
        $sanitizedCourseTitle = preg_replace('/[^A-Za-z0-9\-]/', '_', $course->title_fr ?? $course->title_en);

        $filename = 'certificates/' . strtolower($sanitizedUserName)
                . '_' . strtolower($sanitizedCourseTitle)
                . '_' . $issueDate->format('Ymd_His') . '.pdf';

        try {
            if (!Storage::disk('public')->exists('certificates')) {
                Storage::disk('public')->makeDirectory('certificates');
            }

            Storage::disk('public')->put($filename, $pdf->output());
            Storage::disk('public')->setVisibility($filename, 'public');

            if ($certificate && Storage::disk('public')->exists($certificate->certificate_url)) {
                Storage::disk('public')->delete($certificate->certificate_url);
                $certificate->delete();
            }

            return Certificate::create([
                'enrollment_id' => $enrollment->id,
                'user_id' => $user->id,
                'certificate_url' => $filename,
                'issue_date' => $issueDate,
            ]);
        } catch (Exception $e) {
            Log::error("Erreur lors de la génération du certificat pour enrollment {$enrollment->id}: " . $e->getMessage());
            throw $e;
        }
    }

}
