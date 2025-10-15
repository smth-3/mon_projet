    @extends('admin.layout.app')
    @section('title', 'Liste des Sections de Cours')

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
                                <h3 class="card-title">Liste des Sections de Cours</h3>
                                <a href="{{ route('admin.sections.create') }}" class="btn btn-secondary">
                                    <i class="fas fa-plus"></i> Ajouter une section
                                </a>
                            </div>
                            <div class="card-body">
                                <p class="card-title-desc">
                                    Cette section affiche toutes les sections de cours enregistrées sur la plateforme.
                                </p>
                                
                                @if($sections->isNotEmpty())
                                <table id="datatable-buttons" class="table table-striped table-bordered dt-responsive nowrap" style="width: 100%;">
                                    <thead>
                                        <tr>
                                            <th>ID</th>
                                            <th>Titre de la Section</th>
                                            <th>Cours Associé</th>
                                            <th>Ordre</th>
                                            <th>Actions</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        @foreach($sections as $section)
                                        <tr>
                                            <td>{{ $section->id }}</td>
                                            <td>{{ $section->title_fr }}</td>
                                            <td>{{ $section->course->title_fr ?? 'Cours Supprimé' }}</td>
                                            <td>{{ $section->order_index }}</td>
                                            <td>
                                                <a href="{{route('admin.sections.edit', $section->id)}}" class="btn btn-warning btn-sm">Modifier</a>
                                                <a href="#" class="btn btn-danger btn-sm" data-bs-toggle="modal" data-bs-target="#deleteSectionModal" data-id="{{ $section->id }}">Supprimer</a>
                                            </td>
                                        </tr>
                                        @endforeach
                                    </tbody>
                                </table>
                                @else
                                    <div class="alert alert-info">Aucune section de cours trouvée.</div>
                                @endif
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>

    <!-- Delete Section Modal -->
    <div class="modal fade" id="deleteSectionModal" tabindex="-1" aria-labelledby="deleteSectionModalLabel" aria-hidden="true">
        <div class="modal-dialog">
            <div class="modal-content">
                <div class="modal-header bg-light">
                    <h5 class="modal-title text-danger fw-bold" id="deleteSectionModalLabel">
                        <i class="bi bi-exclamation-triangle-fill me-2"></i>
                        Suppression d'une section
                    </h5>
                    <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
                </div>
                <div class="modal-body py-4">
                    <form action="{{route('admin.sections.delete')}}" method="POST" id="deleteSectionForm">
                        @csrf
                        <input type="hidden" name="del_id" id="section_del_id">
                        <div class="text-center">
                            <div class="mb-3">
                                <i class="fas fa-folder-minus fa-4x text-danger"></i>
                            </div>
                            <h6 class="fw-bold mb-2">Voulez-vous supprimer cette section ?</h6>
                            <p class="text-muted small">Cette action supprimera également toutes les leçons et quiz associés à cette section. Cette action ne peut pas être annulée.</p>
                        </div>
                    </form>
                </div>
                <div class="modal-footer">
                    <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Annuler</button>
                    <button type="submit" form="deleteSectionForm" class="btn btn-danger">Supprimer</button>
                </div>
            </div>
        </div>
    </div>

    <script>
        document.addEventListener('DOMContentLoaded', function () {
            var deleteSectionModal = document.getElementById('deleteSectionModal');
            deleteSectionModal.addEventListener('show.bs.modal', function (event) {
                var button = event.relatedTarget; // Button that triggered the modal
                var sectionId = button.getAttribute('data-id'); // Extract info from data-id attribute
                var modalInput = deleteSectionModal.querySelector('#section_del_id');
                modalInput.value = sectionId;
            });
        });
    </script>
    @endsection
    