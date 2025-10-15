@extends('admin.layout.app')
@section('title', 'Liste des Cours')

@section('content')
<div class="main-content">
    <div class="page-content">
        <div class="container-fluid">

            <div class="row">
                @if(session()->has('msg_error'))
                    <div class="col-md-12">
                        <div class="alert alert-danger">{{ session()->get('msg_error') }}</div>
                    </div>
                @endif

                @if(session()->has('msg_success'))
                    <div class="col-md-12">
                        <div class="alert alert-success">{{ session()->get('msg_success') }}</div>
                    </div>
                @endif

                <div class="col-12">
                    <div class="card">
                        <div class="card-header d-flex justify-content-between align-items-center">
                            <h3 class="card-title">Liste des Cours</h3>
                            <a href="{{ route('admin.CoursCreate') }}" class="btn btn-secondary">
                                <i class="fas fa-plus"></i> Ajouter un cours
                            </a>
                        </div>
                        <div class="card-body">
                            <p class="card-title-desc">
                                Cette section affiche tous les cours enregistrés sur la plateforme.
                            </p>

                            @if($courses->isNotEmpty())
                            <table id="datatable-buttons" class="table table-striped table-bordered dt-responsive nowrap" style="width: 100%;">
                                <thead>
                                    <tr>
                                        <th>ID</th>
                                        <th>Titre (FR)</th>
                                        <!-- <th>Titre (EN)</th> -->
                                        <th>Catégorie</th>
                                        <th>Instructeur</th>
                                        <th>Prix</th>
                                        <th>Statut</th>
                                        <th>Actions</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    @foreach($courses as $course)
                                    <tr>
                                        <td>{{ $course->id }}</td>
                                        <td>{{ $course->title_fr }}</td>
                                        <!-- <td>{{ $course->title_en }}</td> -->
                                        <td>{{ $course->category->name_fr ?? 'N/A' }}</td>
                                        <td>{{ $course->instructor->name ?? 'N/A' }}</td>
                                        <td>{{ number_format($course->price, 2, ',', ' ') }} FCFA</td>
                                        <td>
                                            @if($course->status == 'published')
                                                <span class="badge bg-success">Publié</span>
                                            @elseif($course->status == 'draft')
                                                <span class="badge bg-warning">Brouillon</span>
                                            @else
                                                <span class="badge bg-secondary">Archivé</span>
                                            @endif
                                        </td>
                                        <td>
                                            <a href="{{route('admin.CoursEdit', $course->id)}}" class="btn btn-warning btn-sm">Modifier</a>
                                            <a href="#" class="btn btn-danger btn-sm" data-bs-toggle="modal" data-bs-target="#deleteCourseModal" data-id="{{ $course->id }}">Supprimer</a>
                                            <a href="{{ route('admin.cours.details', $course->id) }}" class="btn btn-info btn-sm">Détails</a>
                                        </td>
                                    </tr>
                                    @endforeach
                                </tbody>
                            </table>
                            @else
                                <div class="alert alert-info">Aucun cours trouvé.</div>
                            @endif
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
</div>

<!-- Delete Course Modal -->
<div class="modal fade" id="deleteCourseModal" tabindex="-1" aria-labelledby="deleteCourseModalLabel" aria-hidden="true">
    <div class="modal-dialog">
        <div class="modal-content">
            <div class="modal-header bg-light">
                <h5 class="modal-title text-danger fw-bold" id="deleteCourseModalLabel">
                    <i class="bi bi-exclamation-triangle-fill me-2"></i>
                    Suppression d'un cours
                </h5>
                <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
            </div>
            <div class="modal-body py-4">
                <form action="{{route('admin.CoursDelete')}}" method="POST" id="deleteCourseForm">
                    @csrf
                    <input type="hidden" name="del_id" id="course_del_id">
                    <div class="text-center">
                        <div class="mb-3">
                            <i class="fas fa-book-dead fa-4x text-danger"></i>
                        </div>
                        <h6 class="fw-bold mb-2">Voulez-vous supprimer ce cours ?</h6>
                        <p class="text-muted small">Cette action supprimera également toutes les sections, leçons, quiz, inscriptions et avis associés. Cette action ne peut pas être annulée.</p>
                    </div>
                </form>
            </div>
            <div class="modal-footer">
                <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Annuler</button>
                <button type="submit" form="deleteCourseForm" class="btn btn-danger">Supprimer</button>
            </div>
        </div>
    </div>
</div>

<script>
    document.addEventListener('DOMContentLoaded', function () {
        var deleteCourseModal = document.getElementById('deleteCourseModal');
        deleteCourseModal.addEventListener('show.bs.modal', function (event) {
            var button = event.relatedTarget; // Button that triggered the modal
            var courseId = button.getAttribute('data-id'); // Extract info from data-id attribute
            var modalInput = deleteCourseModal.querySelector('#course_del_id');
            modalInput.value = courseId;
        });
    });
</script>
@endsection
