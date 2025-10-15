    @extends('admin.layout.app')
    @section('title', 'Liste des Leçons')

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
                                <h3 class="card-title">Liste des Leçons</h3>
                                <a href="{{ route('admin.lessons.create') }}" class="btn btn-secondary">
                                    <i class="fas fa-plus"></i> Ajouter une leçon
                                </a>
                            </div>
                            <div class="card-body">
                                <p class="card-title-desc">
                                    Cette section affiche toutes les leçons enregistrées sur la plateforme.
                                </p>
                                
                                @if($lessons->isNotEmpty())
                                <table id="datatable-buttons" class="table table-striped table-bordered dt-responsive nowrap" style="width: 100%;">
                                    <thead>
                                        <tr>
                                            <th>ID</th>
                                            <th>Titre de la Leçon</th>
                                            <th>Section</th>
                                            <th>Cours</th>
                                            <th>Type</th>
                                            <th>Ordre</th>
                                            <th>Publiée</th>
                                            <th>Actions</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        @foreach($lessons as $lesson)
                                        <tr>
                                            <td>{{ $lesson->id }}</td>
                                            <td>{{ $lesson->title_fr }}</td>
                                            <td>{{ $lesson->section->title_fr ?? 'Section Supprimée' }}</td>
                                            <td>{{ $lesson->section->course->title_fr ?? 'Cours Supprimé' }}</td>
                                            <td>{{ ucfirst($lesson->lesson_type) }}</td>
                                            <td>{{ $lesson->order_index }}</td>
                                            <td>
                                                @if($lesson->is_published)
                                                    <span class="badge bg-success">Oui</span>
                                                @else
                                                    <span class="badge bg-danger">Non</span>
                                                @endif
                                            </td>
                                            <td>
                                                <a href="{{route('admin.lessons.edit', $lesson->id)}}" class="btn btn-warning btn-sm">Modifier</a>
                                                <a href="#" class="btn btn-danger btn-sm" data-bs-toggle="modal" data-bs-target="#deleteLessonModal" data-id="{{ $lesson->id }}">Supprimer</a>
                                            </td>
                                        </tr>
                                        @endforeach
                                    </tbody>
                                </table>
                                @else
                                    <div class="alert alert-info">Aucune leçon trouvée.</div>
                                @endif
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>

    <!-- Delete Lesson Modal -->
    <div class="modal fade" id="deleteLessonModal" tabindex="-1" aria-labelledby="deleteLessonModalLabel" aria-hidden="true">
        <div class="modal-dialog">
            <div class="modal-content">
                <div class="modal-header bg-light">
                    <h5 class="modal-title text-danger fw-bold" id="deleteLessonModalLabel">
                        <i class="bi bi-exclamation-triangle-fill me-2"></i>
                        Suppression d'une leçon
                    </h5>
                    <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
                </div>
                <div class="modal-body py-4">
                    <form action="{{route('admin.lessons.delete')}}" method="POST" id="deleteLessonForm">
                        @csrf
                        <input type="hidden" name="del_id" id="lesson_del_id">
                        <div class="text-center">
                            <div class="mb-3">
                                <i class="fas fa-file-alt fa-4x text-danger"></i>
                            </div>
                            <h6 class="fw-bold mb-2">Voulez-vous supprimer cette leçon ?</h6>
                            <p class="text-muted small">Cette action supprimera également tous les quiz associés à cette leçon. Cette action ne peut pas être annulée.</p>
                        </div>
                    </form>
                </div>
                <div class="modal-footer">
                    <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Annuler</button>
                    <button type="submit" form="deleteLessonForm" class="btn btn-danger">Supprimer</button>
                </div>
            </div>
        </div>
    </div>

    <script>
        document.addEventListener('DOMContentLoaded', function () {
            var deleteLessonModal = document.getElementById('deleteLessonModal');
            deleteLessonModal.addEventListener('show.bs.modal', function (event) {
                var button = event.relatedTarget; // Button that triggered the modal
                var lessonId = button.getAttribute('data-id'); // Extract info from data-id attribute
                var modalInput = deleteLessonModal.querySelector('#lesson_del_id');
                modalInput.value = lessonId;
            });
        });
    </script>
    @endsection
    