@extends('admin.layout.app')
@section('title', 'Détails du Cours')

@section('content')
<div class="main-content">
    <div class="page-content">
        <div class="container-fluid">

            <!-- Titre de la page -->
            <div class="row">
                <div class="col-12">
                    <div class="page-title-box d-sm-flex align-items-center justify-content-between">
                        <h4 class="mb-sm-0 font-size-18">Détails du Cours</h4>
                        <div class="page-title-right">
                            <ol class="breadcrumb m-0">
                                <li class="breadcrumb-item"><a href="{{ route('admin.dashboard') }}">Dashboard</a></li>
                                <li class="breadcrumb-item"><a href="{{ route('admin.cours') }}">Cours</a></li>
                                <li class="breadcrumb-item active">Détails</li>
                            </ol>
                        </div>
                    </div>
                </div>
            </div>
            <!-- Fin du titre de la page -->

            <div class="row">
                <div class="col-lg-12">
                    <div class="card">
                        <div class="card-header d-flex justify-content-between align-items-center">
                            <h3 class="card-title mb-0">Informations Détaillées du Cours : {{ $course->title_fr['fr'] ?? $course->title_fr }}</h3>
                            <a href="{{ route('admin.CoursEdit', $course->id) }}" class="btn btn-warning btn-sm">
                                <i class="fas fa-edit"></i> Modifier le cours
                            </a>
                        </div>
                        <div class="card-body">
                            <!-- Informations Générales du Cours -->
                            <h4 class="card-title mb-3">Informations Générales</h4>
                            <div class="row mb-4">
                                <div class="col-md-4 mb-3">
                                    <strong>Titre (FR):</strong><br> {{ $course->title_fr }}
                                </div>
                                <div class="col-md-4 mb-3">
                                    <strong>Titre (EN):</strong><br> {{ $course->title_en}}
                                </div>
                                <div class="col-md-4 mb-3">
                                    <strong>Slug Fr:</strong><br> {{ $course->slug_fr }}
                                </div>
                                <div class="col-md-4 mb-3">
                                    <strong>Slug En:</strong><br> {{ $course->slug_en }}
                                </div>
                                <div class="col-md-4 mb-3">
                                    <strong>Catégorie Fr:</strong><br> {{ $course->category->name_fr }}
                                </div>
                                <div class="col-md-4 mb-3">
                                    <strong>Catégorie En:</strong><br> {{ $course->category->name_en }}
                                </div>
                                <div class="col-md-4 mb-3">
                                    <strong>Instructeur:</strong><br> {{ $course->instructor->name}} ({{ $course->instructor->email ?? 'N/A' }})
                                </div>
                                <div class="col-md-4 mb-3">
                                    <strong>Prix:</strong><br> {{ $course->is_paid ? (number_format($course->price, 2, ',', ' ') . ' FCFA') : 'Gratuit' }}
                                </div>
                                <div class="col-md-4 mb-3">
                                    <strong>Statut:</strong><br> 
                                    @if($course->status == 'published')
                                        <span class="badge bg-success">Publié</span>
                                    @elseif($course->status == 'draft')
                                        <span class="badge bg-warning">Brouillon</span>
                                    @else
                                        <span class="badge bg-secondary">Archivé</span>
                                    @endif
                                </div>
                                <div class="col-md-4 mb-3">
                                    <strong>Niveau:</strong><br> {{ $course->difficulty_level }}
                                </div>
                                <div class="col-md-4 mb-3">
                                    <strong>Durée Estimée:</strong><br> {{ $course->duration_minutes ? $course->duration_minutes . ' minutes' : 'N/A' }}
                                </div>
                                <div class="col-md-4 mb-3">
                                    <strong>Créé le:</strong><br> {{ $course->created_at->format('d/m/Y H:i') }}
                                </div>
                                <div class="col-md-4 mb-3">
                                    <strong>Mis à jour le:</strong><br> {{ $course->updated_at->format('d/m/Y H:i') }}
                                </div>
                                <div class="col-md-4 mb-3">
                                    <strong>Miniature:</strong><br>
                                    @if($course->thumbnail)
                                        <img src="{{ asset('storage/' . $course->thumbnail) }}" alt="Miniature du cours" class="img-thumbnail mt-2" style="max-width: 150px;">
                                    @else
                                        <span class="text-muted">Aucune miniature</span>
                                    @endif
                                </div>
                            </div>

                            <!-- Description du Cours -->
                            <h4 class="card-title mb-3 mt-4">Description du Cours Fr</h4>
                            <div class="alert alert-info bg-light-blue-100 border-0" role="alert">
                                <p>{{ $course->description_fr }}</p>
                            </div>
                            <h4 class="card-title mb-3 mt-4">Description du Cours En</h4>
                            <div class="alert alert-info bg-light-blue-100 border-0" role="alert">
                                <p>{{ $course->description_en }}</p>
                            </div>

                            <!-- Sections et Leçons -->
                            <h4 class="card-title mb-3 mt-4">Sections & Leçons ({{ $course->sections->count() }})</h4>
                            @forelse($course->sections as $section)
                                <div class="card mb-3">
                                    <div class="card-header bg-primary text-white d-flex justify-content-between align-items-center">
                                        <h5 class="mb-0 text-white">{{ $section->order_index + 1 }}. {{ $section->title }}</h5>
                                        <a href="{{ route('admin.sections.edit', $section->id) }}" class="btn btn-light btn-sm">Modifier Section</a>
                                    </div>
                                    <div class="card-body">
                                        <ul class="list-group list-group-flush">
                                            @forelse($section->lessons as $lesson)
                                                <li class="list-group-item d-flex justify-content-between align-items-center">
                                                    <div>
                                                        @if($lesson->lesson_type === 'video')
                                                            <i class="fas fa-video text-info me-2"></i>
                                                        @elseif($lesson->lesson_type === 'pdf')
                                                            <i class="fas fa-file-pdf text-danger me-2"></i>
                                                        @elseif($lesson->lesson_type === 'quiz')
                                                            <i class="fas fa-question-circle text-success me-2"></i>
                                                        @else
                                                            <i class="fas fa-file-alt text-muted me-2"></i>
                                                        @endif
                                                        {{ $lesson->order_index + 1 }}. {{ $lesson->title }} 
                                                        <span class="badge bg-info">{{ $lesson->lesson_type }}</span>
                                                        @if($lesson->lesson_type === 'video' && $lesson->duration_minutes)
                                                            <span class="badge bg-secondary">{{ floor($lesson->duration_minutes / 60) }}h {{ $lesson->duration_minutes % 60 }}m</span>
                                                        @endif
                                                        @if(!$lesson->is_published)
                                                            <span class="badge bg-danger">Non Publiée</span>
                                                        @endif
                                                    </div>
                                                    <div>
                                                        <a href="{{ route('admin.lessons.edit', $lesson->id) }}" class="btn btn-warning btn-sm me-2">Modifier</a>
                                                        @if($lesson->lesson_type === 'quiz' && $lesson->quizQuestions->isNotEmpty())
                                                            <a href="#" class="btn btn-info btn-sm" data-bs-toggle="modal" data-bs-target="#quizDetailsModal{{ $lesson->id }}">Voir Quiz ({{ $lesson->quizQuestions->count() }})</a>
                                                        @endif
                                                    </div>
                                                </li>

                                                <!-- Modal pour les détails du Quiz (si type quiz) -->
                                                @if($lesson->lesson_type === 'quiz' && $lesson->quizQuestions->isNotEmpty())
                                                <div class="modal fade" id="quizDetailsModal{{ $lesson->id }}" tabindex="-1" aria-labelledby="quizDetailsModalLabel{{ $lesson->id }}" aria-hidden="true">
                                                    <div class="modal-dialog modal-lg">
                                                        <div class="modal-content">
                                                            <div class="modal-header">
                                                                <h5 class="modal-title" id="quizDetailsModalLabel{{ $lesson->id }}">Détails du Quiz : {{ $lesson->title }}</h5>
                                                                <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
                                                            </div>
                                                            <div class="modal-body">
                                                                @foreach($lesson->quizQuestions as $question)
                                                                    <div class="mb-3 p-3 border rounded">
                                                                        <h6>Question {{ $question->order_index + 1 }}: {{ $question->question_text }} <span class="badge bg-primary">{{ $question->question_type }}</span></h6>
                                                                        <ul class="list-group list-group-flush mt-2">
                                                                            @foreach($question->answers as $answer)
                                                                                <li class="list-group-item d-flex align-items-center {{ $answer->is_correct ? 'text-success fw-bold' : '' }}">
                                                                                    <i class="fas {{ $answer->is_correct ? 'fa-check-circle' : 'fa-times-circle' }} me-2 {{ $answer->is_correct ? 'text-success' : 'text-danger' }}"></i>
                                                                                    {{ $answer->answer_text }}
                                                                                </li>
                                                                            @endforeach
                                                                        </ul>
                                                                    </div>
                                                                @endforeach
                                                            </div>
                                                            <div class="modal-footer">
                                                                <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Fermer</button>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                                @endif
                                            @empty
                                                <li class="list-group-item text-muted">Aucune leçon pour cette section.</li>
                                            @endforelse
                                        </ul>
                                    </div>
                                </div>
                            @empty
                                <div class="alert alert-info">Aucune section pour ce cours.</div>
                            @endforelse

                            <!-- Étudiants Inscrits -->
                            <h4 class="card-title mb-3 mt-4">Étudiants Inscrits ({{ $course->enrollments->count() }})</h4>
                            <div class="table-responsive">
                                <table class="table table-bordered table-hover mb-0">
                                    <thead>
                                        <tr>
                                            <th>Nom de l'étudiant</th>
                                            <th>Email</th>
                                            <th>Statut d'inscription</th>
                                            <th>Date d'inscription</th>
                                            <th>Date de complétion</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        @forelse($course->enrollments as $enrollment)
                                            <tr>
                                                <td>{{ $enrollment->user->name ?? 'Utilisateur inconnu' }}</td>
                                                <td>{{ $enrollment->user->email ?? 'Email inconnu' }}</td>
                                                <td>
                                                    @if($enrollment->status == 'completed')
                                                        <span class="badge bg-success">Terminé</span>
                                                    @elseif($enrollment->status == 'in_progress')
                                                        <span class="badge bg-info">En cours</span>
                                                    @else
                                                        <span class="badge bg-secondary">{{ $enrollment->status }}</span>
                                                    @endif
                                                </td>
                                                <td>{{ $enrollment->enrollment_date ? \Carbon\Carbon::parse($enrollment->enrollment_date)->format('d/m/Y') : 'N/A' }}</td>
                                                <td>{{ $enrollment->completion_date ? \Carbon\Carbon::parse($enrollment->completion_date)->format('d/m/Y') : 'N/A' }}</td>
                                            </tr>
                                        @empty
                                            <tr>
                                                <td colspan="5" class="text-center text-muted">Aucun étudiant inscrit à ce cours pour le moment.</td>
                                            </tr>
                                        @endforelse
                                    </tbody>
                                </table>
                            </div>

                            <!-- Avis du Cours -->
                            <h4 class="card-title mb-3 mt-4">Avis du Cours ({{ $course->reviews->count() }})</h4>
                            @forelse($course->reviews as $review)
                                <div class="card mb-2">
                                    <div class="card-body">
                                        <h6 class="card-subtitle mb-2 text-muted">
                                            <strong>{{ $review->user->name ?? 'Utilisateur inconnu' }}</strong> - 
                                            <span class="text-warning">
                                                @for ($i = 0; $i < $review->rating; $i++)
                                                    <i class="fas fa-star"></i>
                                                @endfor
                                            </span>
                                            ({{ $review->rating }} étoiles)
                                        </h6>
                                        <p class="card-text">{{ $review->comment }}</p>
                                        <small class="text-muted">Posté le: {{ $review->created_at->format('d/m/Y H:i') }}</small>
                                    </div>
                                </div>
                            @empty
                                <div class="alert alert-info">Aucun avis pour ce cours pour le moment.</div>
                            @endforelse

                        </div><!-- end card-body -->
                    </div><!-- end card -->
                </div><!-- end col -->
            </div><!-- end row -->

        </div> <!-- container-fluid -->
    </div><!-- End Page-content -->
</div><!-- End main-content -->
@endsection
