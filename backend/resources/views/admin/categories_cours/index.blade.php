@extends('admin.layout.app')
@section('title', 'Liste des Catégories de Cours')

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
                            <h3 class="card-title">Liste des Catégories de Cours</h3>
                            <a href="{{ route('admin.categories-cours.create') }}" class="btn btn-secondary">
                                <i class="fas fa-plus"></i> Ajouter une catégorie de cours
                            </a>
                        </div>
                        <div class="card-body">
                            <p class="card-title-desc">
                                Cette section affiche toutes les catégories de cours enregistrées sur la plateforme.
                            </p>

                            @if($categories->isNotEmpty())
                            <table id="datatable-buttons" class="table table-striped table-bordered dt-responsive nowrap" style="width: 100%;">
                                <thead>
                                    <tr>
                                        <th>ID</th>
                                        <th>Nom</th>
                                        <th>Slug</th>
                                        <th>Description</th>
                                        <th>Actions</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    @foreach($categories as $category)
                                    <tr>
                                        <td>{{ $category->id }}</td>
                                        <td>{{ $category->name_fr }}</td>
                                        <td>{{ $category->slug_fr }}</td>
                                        <td>{{ $category->description_fr ?? '-' }}</td>
                                        <td>
                                            <a href="{{route('admin.categories-cours.edit', $category->id)}}" class="btn btn-warning btn-sm">Modifier</a>
                                            <a href="#" class="btn btn-danger btn-sm" data-bs-toggle="modal" data-bs-target="#deleteCategoryModal" data-id="{{ $category->id }}">Supprimer</a>
                                        </td>
                                    </tr>
                                    @endforeach
                                </tbody>
                            </table>
                            @else
                                <div class="alert alert-info">Aucune catégorie de cours trouvée.</div>
                            @endif
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
</div>

<!-- Delete Category Modal -->
<div class="modal fade" id="deleteCategoryModal" tabindex="-1" aria-labelledby="deleteCategoryModalLabel" aria-hidden="true">
    <div class="modal-dialog">
        <div class="modal-content">
            <div class="modal-header bg-light">
                <h5 class="modal-title text-danger fw-bold" id="deleteCategoryModalLabel">
                    <i class="bi bi-exclamation-triangle-fill me-2"></i>
                    Suppression d'une catégorie
                </h5>
                <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
            </div>
            <div class="modal-body py-4">
                <form action="{{route('admin.categories-cours.delete')}}" method="POST" id="deleteCategoryForm">
                    @csrf
                    <input type="hidden" name="del_id" id="category_del_id">
                    <div class="text-center">
                        <div class="mb-3">
                            <i class="fas fa-trash-alt fa-4x text-danger"></i>
                        </div>
                        <h6 class="fw-bold mb-2">Voulez-vous supprimer cette catégorie de cours ?</h6>
                        <p class="text-muted small">Cette action supprimera également tous les cours associés à cette catégorie. Cette action ne peut pas être annulée.</p>
                    </div>
                </form>
            </div>
            <div class="modal-footer">
                <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Annuler</button>
                <button type="submit" form="deleteCategoryForm" class="btn btn-danger">Supprimer</button>
            </div>
        </div>
    </div>
</div>

<script>
    document.addEventListener('DOMContentLoaded', function () {
        var deleteCategoryModal = document.getElementById('deleteCategoryModal');
        deleteCategoryModal.addEventListener('show.bs.modal', function (event) {
            var button = event.relatedTarget; // Button that triggered the modal
            var categoryId = button.getAttribute('data-id'); // Extract info from data-id attribute
            var modalInput = deleteCategoryModal.querySelector('#category_del_id');
            modalInput.value = categoryId;
        });
    });
</script>
@endsection
