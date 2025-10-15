@extends('admin.layout.app')
@section('title', 'Liste des enseignants')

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
                            <h3 class="card-title">Liste des instructeurs</h3>
                            <a href="{{ route('admin.instructeurs.create') }}" class="btn btn-secondary">
                                <i class="fas fa-plus"></i> Ajouter un instructeur
                            </a>
                        </div>
                        <div class="card-body">
                            <p class="card-title-desc">
                                Cette section affiche tous les instructeurs enregistrés sur la plateforme, avec leurs informations de profil.
                            </p>
                            

                            @if($instructors->isNotEmpty())
                            <table id="datatable-buttons" class="table table-striped table-bordered dt-responsive nowrap" style="width: 100%;">
                                <thead>
                                    <tr>
                                        <th>Nom</th>
                                        <th>Email</th>
                                        <th>Spécialité</th>
                                        <th>Téléphone</th>
                                        <th>Adresse</th>
                                        <th>Date de recrutement</th>
                                        <th>Actions</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    @foreach($instructors as $instructor)
                                    <tr>
                                        <td>{{ $instructor->user->name }}</td>
                                        <td>{{ $instructor->user->email }}</td>
                                        <td>{{ $instructor->specialization ?? '-' }}</td>
                                        <td>{{ $instructor->phone_number ?? '-' }}</td>
                                        <td>{{ $instructor->address ?? '-' }}</td>
                                        <td>{{ $instructor->created_at ? $instructor->created_at->format('d/m/Y') : '-' }}</td>
                                        <td>
                                            <a href="{{route('admin.instructeurs.edit', $instructor->id)}}" class="btn btn-warning btn-sm">Modifier</a>
                                            <a href="#" class="btn btn-danger btn-sm" data-bs-toggle="modal" data-bs-target="#instructor" data-id="{{ $instructor->id }}">Supprimer</a>
                                        </td>
                                    </tr>
                                    @endforeach
                                </tbody>
                            </table>
                            @else
                                <div class="alert alert-info">Aucun instructeur trouvé.</div>
                            @endif
                        </div>
                    </div>
                </div>
            </div>

        </div>
    </div>
</div>

<!-- Delete Teacher Modal -->
<div class="modal fade" id="instructor" tabindex="-1" aria-labelledby="deleteTeacherModalLabel" aria-hidden="true">
    <div class="modal-dialog">
        <div class="modal-content">

            <div class="modal-header bg-light">
                <h5 class="modal-title text-danger fw-bold" id="deleteTeacherModalLabel">
                    <i class="bi bi-exclamation-triangle-fill me-2"></i>
                    Suppression d'un instructeur
                </h5>
                <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
            </div>

            <div class="modal-body py-4">
                <form action="{{route('admin.instructeurs.delete')}}" method="POST" id="deleteTeacherForm">
                    @csrf
                    <input type="hidden" name="del_id" id="id">
                    <div class="text-center">
                        <div class="mb-3">
                            <i class="fas fa-user-slash fa-4x text-danger"></i>
                        </div>
                        <h6 class="fw-bold mb-2">Voulez-vous supprimer cet instructeur ?</h6>
                        <p class="text-muted small">Cette action ne peut pas être annulée.</p>
                    </div>
                </form>
            </div>

            <div class="modal-footer">
                <button class="btn btn-outline-secondary" data-bs-dismiss="modal">
                    <i class="bi bi-x-lg me-1"></i> Annuler
                </button>
                <button type="submit" form="deleteTeacherForm" class="btn btn-danger">
                    <i class="bi bi-trash-fill me-1"></i> Confirmer
                </button>
            </div>
        </div>
    </div>
</div>

<script>
document.addEventListener('DOMContentLoaded', function () {
    var deleteModal = document.getElementById('instructor');
    deleteModal.addEventListener('show.bs.modal', function (event) {
        const button = event.relatedTarget;
        const teacherId = button.getAttribute('data-id');
        deleteModal.querySelector('input#id').value = teacherId;
    });
});
</script>

@endsection
