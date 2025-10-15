@extends('admin.layout.app')
@section('title', 'Liste des étudiants')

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
                        <div class="card-body">

                            <h4 class="card-title">Liste des étudiants</h4>
                            <p class="card-title-desc">
                                Cette section affiche tous les étudiants inscrits sur la plateforme, avec leurs informations de profil.
                            </p>

                            @if($students->isNotEmpty())
                            <table id="datatable-buttons" class="table table-striped table-bordered dt-responsive nowrap" style="width: 100%;">
                                <thead>
                                    <tr>
                                        <th>Nom</th>
                                        <th>Email</th>
                                        <th>Date de naissance</th>
                                        <th>Téléphone</th>
                                        <th>Adresse</th>
                                        <th>Date d'inscription</th>
                                        <th>Actions</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    @foreach($students as $student)
                                    <tr>
                                        <td>{{ $student->user->name }}</td>
                                        <td>{{ $student->user->email }}</td>
                                        <td>{{ $student->date_of_birth ? $student->date_of_birth->format('d/m/Y') : '-' }}</td>
                                        <td>{{ $student->phone_number ?? '-' }}</td>
                                        <td>{{ $student->address ?? '-' }}</td>
                                        <td>{{ $student->enrollment_date ? $student->enrollment_date->format('d/m/Y') : '-' }}</td>
                                        <td>
                                            <a href="" class="btn btn-warning btn-sm">Modifier</a>
                                            <a href="#" class="btn btn-danger btn-sm" data-bs-toggle="modal" data-bs-target="#student" data-id="{{ $student->id }}">Supprimer</a>
                                        </td>
                                    </tr>
                                    @endforeach
                                </tbody>
                            </table>
                            @else
                                <div class="alert alert-info">Aucun étudiant trouvé.</div>
                            @endif
                        </div>
                    </div>
                </div>
            </div>

        </div>
    </div>
</div>

<!-- Delete Student Modal -->
<div class="modal fade" id="student" tabindex="-1" aria-labelledby="deleteStudentModalLabel" aria-hidden="true">
    <div class="modal-dialog">
        <div class="modal-content">

            <div class="modal-header bg-light">
                <h5 class="modal-title text-danger fw-bold" id="deleteStudentModalLabel">
                    <i class="bi bi-exclamation-triangle-fill me-2"></i>
                    Suppression d'étudiant
                </h5>
                <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
            </div>

            <div class="modal-body py-4">
                <form action="" method="POST" id="deleteStudentForm">
                    @csrf
                    <input type="hidden" name="del_id" id="student_id">
                    <div class="text-center">
                        <div class="mb-3">
                            <i class="fas fa-user-slash fa-4x text-danger"></i>
                        </div>
                        <h6 class="fw-bold mb-2">Voulez-vous supprimer cet étudiant ?</h6>
                        <p class="text-muted small">Cette action ne peut pas être annulée.</p>
                    </div>
                </form>
            </div>

            <div class="modal-footer">
                <button class="btn btn-outline-secondary" data-bs-dismiss="modal">
                    <i class="bi bi-x-lg me-1"></i> Annuler
                </button>
                <button type="submit" form="deleteStudentForm" class="btn btn-danger">
                    <i class="bi bi-trash-fill me-1"></i> Confirmer
                </button>
            </div>
        </div>
    </div>
</div>

<script>
document.addEventListener('DOMContentLoaded', function () {
    var deleteModal = document.getElementById('student');
    deleteModal.addEventListener('show.bs.modal', function (event) {
        const button = event.relatedTarget;
        const studentId = button.getAttribute('data-id');
        deleteModal.querySelector('#student_id').value = studentId;
    });
});
</script>

@endsection
