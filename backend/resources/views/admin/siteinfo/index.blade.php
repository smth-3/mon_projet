{{-- resources/views/admin/siteinfo/index.blade.php --}}
@extends('admin.layout.app')

@section('title', 'Informations du site')

@section('content')
<div class="container-fluid">
    <div class="row">
        <div class="col-12">
            <div class="card">
                <div class="card-header d-flex justify-content-between align-items-center">
                    <h3 class="card-title">Informations du site</h3>
                    <a href="{{ route('admin.siteinfo.create') }}" class="btn btn-primary">
                        <i class="fas fa-plus"></i> Ajouter
                    </a>
                </div>

                <div class="card-body">
                    @if(session('success'))
                        <div class="alert alert-success alert-dismissible fade show" role="alert">
                            {{ session('success') }}
                            <button type="button" class="close" data-dismiss="alert" aria-label="Close">
                                <span aria-hidden="true">&times;</span>
                            </button>
                        </div>
                    @endif

                    @if(session('error'))
                        <div class="alert alert-danger alert-dismissible fade show" role="alert">
                            {{ session('error') }}
                            <button type="button" class="close" data-dismiss="alert" aria-label="Close">
                                <span aria-hidden="true">&times;</span>
                            </button>
                        </div>
                    @endif

                    <div class="table-responsive">
                        <table class="table table-bordered table-striped" id="siteinfo-table">
                            <thead>
                                <tr>
                                    <th width="5%">#</th>
                                    <th width="10%">Logo</th>
                                    <th width="15%">Nom du site</th>
                                    <th width="15%">Email</th>
                                    <th width="12%">Téléphone</th>
                                    <th width="15%">Adresse</th>
                                    <th width="8%">Réseaux</th>
                                    <th width="8%">Statut</th>
                                    <th width="12%">Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {{-- @forelse($siteinfos as $siteinfo) --}}
                                    {{-- <tr> --}}
                                        {{-- <td></td>
                                        <td>
                                            @if($siteinfo->logo)
                                                <img src="{{ Storage::url($siteinfo->logo) }}"
                                                     alt="Logo"
                                                     class="img-thumbnail"
                                                     style="max-width: 50px; max-height: 50px;">
                                            @else
                                                <span class="text-muted">Aucun logo</span>
                                            @endif
                                        </td>
                                        <td>
                                            <strong>{{ $siteinfo->name }}</strong>
                                            @if($siteinfo->favicon)
                                                <img src="{{ Storage::url($siteinfo->favicon) }}"
                                                     alt="Favicon"
                                                     class="ml-2"
                                                     style="width: 16px; height: 16px;">
                                            @endif
                                        </td>
                                        <td>
                                            <a href="mailto:{{ $siteinfo->email }}">{{ $siteinfo->email }}</a>
                                        </td>
                                        <td>
                                            @if($siteinfo->phone)
                                                <a href="tel:{{ $siteinfo->phone }}">{{ $siteinfo->phone }}</a>
                                            @else
                                                <span class="text-muted">-</span>
                                            @endif
                                            @if($siteinfo->whatsapp)
                                                <br>
                                                <a href="https://wa.me/{{ preg_replace('/[^0-9]/', '', $siteinfo->whatsapp) }}"
                                                   target="_blank"
                                                   class="text-success">
                                                    <i class="fab fa-whatsapp"></i> WhatsApp
                                                </a>
                                            @endif
                                        </td>
                                        <td>
                                            @if($siteinfo->address)
                                                {{ Str::limit($siteinfo->address, 50) }}
                                            @else
                                                <span class="text-muted">-</span>
                                            @endif
                                        </td>
                                        <td>
                                            <div class="btn-group-vertical btn-group-sm">
                                                @if($siteinfo->facebook)
                                                    <a href="{{ $siteinfo->facebook }}"
                                                       target="_blank"
                                                       class="btn btn-outline-primary btn-xs">
                                                        <i class="fab fa-facebook"></i>
                                                    </a>
                                                @endif
                                                @if($siteinfo->twitter)
                                                    <a href="{{ $siteinfo->twitter }}"
                                                       target="_blank"
                                                       class="btn btn-outline-info btn-xs">
                                                        <i class="fab fa-twitter"></i>
                                                    </a>
                                                @endif
                                                @if($siteinfo->instagram)
                                                    <a href="{{ $siteinfo->instagram }}"
                                                       target="_blank"
                                                       class="btn btn-outline-danger btn-xs">
                                                        <i class="fab fa-instagram"></i>
                                                    </a>
                                                @endif
                                                @if($siteinfo->linkedin)
                                                    <a href="{{ $siteinfo->linkedin }}"
                                                       target="_blank"
                                                       class="btn btn-outline-primary btn-xs">
                                                        <i class="fab fa-linkedin"></i>
                                                    </a>
                                                @endif
                                                @if($siteinfo->youtube)
                                                    <a href="{{ $siteinfo->youtube }}"
                                                       target="_blank"
                                                       class="btn btn-outline-danger btn-xs">
                                                        <i class="fab fa-youtube"></i>
                                                    </a>
                                                @endif
                                            </div>
                                        </td>
                                        <td class="text-center">
                                            @if($siteinfo->is_active)
                                                <span class="badge badge-success">Actif</span>
                                            @else
                                                <span class="badge badge-danger">Inactif</span>
                                            @endif
                                        </td>
                                        <td>
                                            <div class="btn-group btn-group-sm">
                                                <a href="{{ route('admin.siteinfo.show', $siteinfo->id) }}"
                                                   class="btn btn-info"
                                                   title="Voir">
                                                    <i class="fas fa-eye"></i>
                                                </a>
                                                <a href="{{ route('admin.siteinfo.edit', $siteinfo->id) }}"
                                                   class="btn btn-warning"
                                                   title="Modifier">
                                                    <i class="fas fa-edit"></i>
                                                </a>
                                                <button type="button"
                                                        class="btn btn-danger"
                                                        title="Supprimer"
                                                        onclick="confirmDelete({{ $siteinfo->id }})">
                                                    <i class="fas fa-trash"></i>
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                {{-- @empty --}}
                                    {{-- <tr>
                                        <td colspan="9" class="text-center">
                                            <div class="empty-state py-4">
                                                <i class="fas fa-info-circle fa-3x text-muted mb-3"></i>
                                                <h5 class="text-muted">Aucune information de site trouvée</h5>
                                                <p class="text-muted">Commencez par ajouter les informations de votre site.</p>
                                                <a href="{{ route('admin.siteinfo.create') }}" class="btn btn-primary">
                                                    <i class="fas fa-plus"></i> Ajouter une information
                                                </a>
                                            </div>
                                        </td>
                                    </tr> --}}
                                {{-- @endforelse --}}
                            {{-- </tbody>
                        </table>
                    </div> --}}

                    {{-- @if($siteinfos->hasPages())
                        <div class="d-flex justify-content-center mt-4">
                            {{ $siteinfos->links() }}
                        </div>
                    @endif --}}
                </div>
            </div>
        </div>
    </div>
</div>

<!-- Modal de confirmation de suppression -->
<div class="modal fade" id="deleteModal" tabindex="-1" role="dialog" aria-labelledby="deleteModalLabel" aria-hidden="true">
    <div class="modal-dialog" role="document">
        <div class="modal-content">
            <div class="modal-header">
                <h5 class="modal-title" id="deleteModalLabel">Confirmer la suppression</h5>
                <button type="button" class="close" data-dismiss="modal" aria-label="Close">
                    <span aria-hidden="true">&times;</span>
                </button>
            </div>
            <div class="modal-body">
                Êtes-vous sûr de vouloir supprimer cette information ? Cette action est irréversible.
            </div>
            <div class="modal-footer">
                <button type="button" class="btn btn-secondary" data-dismiss="modal">Annuler</button>
                <form id="deleteForm" method="POST" style="display: inline;">
                    @csrf
                    @method('DELETE')
                    <button type="submit" class="btn btn-danger">Supprimer</button>
                </form>
            </div>
        </div>
    </div>
</div>
@endsection

@section('styles')
<style>
    .btn-xs {
        padding: 0.125rem 0.25rem;
        font-size: 0.75rem;
        line-height: 1.2;
        margin-bottom: 2px;
    }

    .empty-state {
        background-color: #f8f9fa;
        border-radius: 8px;
        margin: 20px 0;
    }

    .table th {
        background-color: #f8f9fa;
        border-top: none;
        font-weight: 600;
    }

    .badge {
        font-size: 0.875em;
    }
</style>
@endsection

@section('scripts')
<script>
    $(document).ready(function() {
        // Initialisation de DataTable si disponible
        if ($.fn.DataTable) {
            $('#siteinfo-table').DataTable({
                "language": {
                    "url": "//cdn.datatables.net/plug-ins/1.10.24/i18n/French.json"
                },
                "responsive": true,
                "columnDefs": [
                    { "orderable": false, "targets": [1, 6, 8] } // Logo, Réseaux, Actions non triables
                ],
                "order": [[ 2, "asc" ]] // Tri par nom du site par défaut
            });
        }
    });

    function confirmDelete(id) {
        const form = document.getElementById('deleteForm');
        form.action = '/admin/siteinfo/' + id;
        $('#deleteModal').modal('show');
    }

    // Auto-hide alerts après 5 secondes
    setTimeout(function() {
        $('.alert').fadeOut('slow');
    }, 5000);
</script>
@endsection
