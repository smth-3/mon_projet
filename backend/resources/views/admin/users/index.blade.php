@extends('admin.layout.app')
@section('title', 'Liste des utilisateurs')


@section('content')

<div class="main-content">
    <div class="page-content">
        <div class="container-fluid">

            <div class="row">

                @if( session()->has('msg_error') )
                    <div class="col-md-12">
                        <div class="alert alert-danger">{{ session()->get('msg_error') }}</div>
                    </div>
                @endif

                @if(session()->has('msg_success'))
                    <div class="col-md-12">
                        <div class="alert alert-success">{{session()->get('msg_success') }}</div>
                    </div>
                @endif

                <div class="col-12">
                    <div class="card">
                        <div class="card-body">

                            <h4 class="card-title">Liste des utilisateurs</h4>
                            <p class="card-title-desc">
                                Cette section affiche tous les utilisateurs enregistrés sur la plateforme. 
                                Vous pouvez visualiser leurs rôles, consulter leurs profils ou modifier leurs informations. 
                                L'extension DataTables permet également d’effectuer des recherches, des tris, et des exports au besoin.
                            </p>

                            @if( $users->isNotEmpty() )
                            <table id="datatable-buttons" class="table table-striped table-bordered dt-responsive nowrap" style="border-collapse: collapse; border-spacing: 0; width: 100%;">
                                <thead>
                                    <tr>
                                        <th>Nom</th>
                                        <th>Email</th>
                                        <th>Rôle(s)</th>
                                        <th>Date d'inscription</th>
                                        <th>Actions</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    @foreach($users as $user)
                                    <tr>
                                        <td>{{ $user->name }}</td>
                                        <td>{{ $user->email }}</td>
                                        <td>
                                            @foreach($user->getRoleNames() as $role)
                                                <span class="badge bg-primary">{{ $role }}</span>
                                            @endforeach
                                        </td>
                                        <td>{{ $user->created_at->format('d/m/Y') }}</td>
                                        <td>
                                            <a href="{{ route('admin.users.edit', $user->id) }}" class="btn btn-warning btn-sm">Modifier</a>
                                            <a href="#" class="btn btn-danger btn-sm" data-bs-toggle="modal" data-bs-target="#user" data-id="{{ $user->id }}">Supprimer</a>
                                            </form>
                                        </td>
                                    </tr>
                                    @endforeach
                                </tbody>
                            </table>
                            @else
                                <div class="alert alert-info">Aucun utilisateur trouvé.</div>
                            @endif
                        </div>
                    </div>
                </div> <!-- end col -->
            </div> <!-- end row -->

        </div> <!-- container-fluid -->
    </div> <!-- End Page-content -->
</div> <!-- end main content -->

<!-- Delete User Modal (BS5) -->
<div class="modal fade" id="user" tabindex="-1" aria-labelledby="deleteUserModalLabel" aria-hidden="true">
    <div class="modal-dialog">
        <div class="modal-content">
            <!-- Header -->
            <div class="modal-header bg-light">
                <h5 class="modal-title text-danger fw-bold" id="deleteUserModalLabel">
                    <i class="bi bi-exclamation-triangle-fill me-2"></i>
                    Suppression d'utilisateur
                </h5>
                <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
            </div>
            
            <!-- Body -->
            <div class="modal-body py-4">
                <form action="{{ route('admin.users.delete') }}" method="POST" id="deleteUserForm">
                    @csrf
                    <input type="hidden" name="del_id" id="id">
                    
                    <div class="text-center">
                        <div class="mb-3">
                            <i class="fas fa-user-slash fa-4x text-danger"></i>
                        </div>
                        <h6 class="fw-bold mb-2">Voulez-vous supprimer cet utilisateur ?</h6>
                        <p class="text-muted small">Cette action ne peut pas être annulée.</p>
                    </div>
                </form>
            </div>
            
            <!-- Footer -->
            <div class="modal-footer">
                <button type="button" class="btn btn-outline-secondary" data-bs-dismiss="modal">
                    <i class="bi bi-x-lg me-1"></i> Annuler
                </button>
                <button type="submit" form="deleteUserForm" class="btn btn-danger">
                    <i class="bi bi-trash-fill me-1"></i> Confirmer
                </button>
            </div>
        </div>
    </div>
</div>
<script>

  document.addEventListener('DOMContentLoaded', function () {
  var deleteModal = document.getElementById('user');
  deleteModal.addEventListener('show.bs.modal', function (event) {
    const button = event.relatedTarget;
    const userId = button.getAttribute('data-id');
    const input = deleteModal.querySelector('input#id');
    input.value = userId;
  });
});


</script>

@endsection


