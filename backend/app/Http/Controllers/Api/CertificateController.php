<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Enrollment;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Facades\URL;
use App\Services\CertificateService;

class CertificateController extends Controller
{
    protected $certificateService;

    public function __construct(CertificateService $certificateService)
    {
        $this->certificateService = $certificateService;
    }

    /**
     * Génère le certificat si nécessaire et retourne l'URL signée
     */
    public function generateSignedUrl(Enrollment $enrollment)
    {
        $user = Auth::user();

        if (!$user) {
            return response()->json(['message' => 'Non authentifié.'], 401);
        }

        // Vérifie que le certificat appartient bien à l'utilisateur connecté
        if ($enrollment->user_id !== $user->id) {
            return response()->json(['message' => 'Accès refusé.'], 403);
        }

        // Génération automatique si progress === 100 et certificat absent ou fichier manquant
        $certificate = $enrollment->certificate;
        $progress = $enrollment->progress ?? 100; // Optionnel: calculer si tu veux

        if ($progress === 100 && (!$certificate || !$certificate->certificate_url || !Storage::disk('public')->exists($certificate->certificate_url))) {
            $certificate = $this->certificateService->generateForEnrollment($enrollment);
        }

        if (!$certificate || !$certificate->certificate_url || !Storage::disk('public')->exists($certificate->certificate_url)) {
            return response()->json(['message' => 'Certificat introuvable.'], 404);
        }

        // Génère l'URL signée
        $url = URL::temporarySignedRoute(
            'certificates.signedDownload',
            now()->addMinutes(10), // Durée 10 minutes
            ['path' => $certificate->certificate_url]
        );

        return response()->json([
            'success' => true,
            'download_url' => $url,
        ]);
    }

    /**
     * Route réellement appelée par l’URL signée
     */
    // Route appelée par l’URL signée
    public function signedDownload(Request $request)
    {
        if (!$request->hasValidSignature()) {
            return response()->json(['message' => 'Lien expiré ou invalide.'], 401);
        }

        $path = $request->get('path');

        if (!Storage::disk('public')->exists($path)) {
            return response()->json(['message' => 'Fichier introuvable.'], 404);
        }

        // Forcer le téléchargement avec un nom de fichier
        return response()->download(storage_path('app/public/' . $path), basename($path));
    }
    
}
