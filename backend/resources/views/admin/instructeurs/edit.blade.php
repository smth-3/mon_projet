@extends('admin.layout.app')

@section('title', 'Modifier un instructeur')

@section('content')
<div class="main-content">
    <div class="page-content">
    <div class="container-fluid">

    <div class="row">
     <div class="col-12">
        <div class="page-title-box d-flex align-items-center justify-content-between">
            <h4 class="mb-0">Modifier un instructeur</h4>
            <div class="page-title-right">
                <ol class="breadcrumb m-0">
                    <li class="breadcrumb-item"><a href="{{ route('admin.instructeurs') }}">Instructeurs</a></li>
                    <li class="breadcrumb-item active">Modification</li>
                </ol>
            </div>
        </div>
     </div>
    </div>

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
                    <h3 class="card-title">Modifier un instructeur</h3>
                    <a href="{{ route('admin.instructeurs') }}" class="btn btn-secondary">
                        <i class="fas fa-arrow-left"></i> Retour à la liste
                    </a>
                </div>

                <form action="{{ route('admin.instructeurs.edit.valid') }}" method="POST">
                    @csrf
                    <div class="card-body">
                        <div class="row">

                            <div class="col-12">
                                <div class="form-group">
                                    <input type="hidden" name="id" value="{{$instructor->id}}">
                                </div>
                            </div>


                            <div class="col-md-6 mb-3">
                                <label for="name">Nom complet <span class="text-danger">*</span></label>
                                <input type="text" class="form-control @error('name') is-invalid @enderror" id="name" name="name" value="{{ $instructor->user->name }}" required>
                                @error('name')
                                    <div class="invalid-feedback">{{ $message }}</div>
                                @enderror
                            </div>

                            <div class="col-md-6 mb-3">
                                <label for="email">Email <span class="text-danger">*</span></label>
                                <input type="email"
                                       class="form-control @error('email') is-invalid @enderror"
                                       id="email"
                                       name="email"
                                       value="{{ $instructor->user->email }}"
                                       required>
                                @error('email')
                                    <div class="invalid-feedback">{{ $message }}</div>
                                @enderror
                            </div>
                        </div>

                        <div class="row">
                            <div class="col-md-6 mb-3">
                                <label for="password">Modifier le Mot de passe <span class="text-danger">*</span></label>
                                <input type="password" class="form-control @error('password') is-invalid @enderror" id="password" name="password">
                                @error('password')
                                    <div class="invalid-feedback">{{ $message }}</div>
                                @enderror
                            </div>

                            <div class="col-md-6 mb-3">
                                <label for="password_confirmation">Confirmer la modification du mot de passe <span class="text-danger">*</span></label>
                                <input type="password" class="form-control" id="password_confirmation" name="password_confirmation">
                            </div>
                        </div>

                        <div class="row">
                            <div class="col-md-6 mb-3">
                                <label for="phone_number">Téléphone <span class="text-danger">*</span></label>
                                <input type="text"
                                       class="form-control @error('phone_number') is-invalid @enderror"
                                       id="phone_number"
                                       name="phone_number"
                                       value="{{ $instructor->phone_number  }}"
                                       required>
                                @error('phone_number')
                                    <div class="invalid-feedback">{{ $message }}</div>
                                @enderror
                            </div>

                            <div class="col-md-6 mb-3">
                                <label for="address">Adresse <span class="text-danger">*</span></label>
                                <input type="text"
                                       class="form-control @error('address') is-invalid @enderror"
                                       id="address"
                                       name="address"
                                       value="{{ $instructor->address }}"
                                       required>
                                @error('address')
                                    <div class="invalid-feedback">{{ $message }}</div>
                                @enderror
                            </div>
                        </div>

                        <div class="mb-3">
                            <label for="bio">Biographie</label>
                            <textarea
                                class="form-control @error('bio') is-invalid @enderror"
                                id="bio"
                                name="bio">{{ $instructor->bio }}</textarea>
                            @error('bio')
                                <div class="invalid-feedback">{{ $message }}</div>
                            @enderror
                        </div>

                        <div class="row">
                            <div class="col-md-6 mb-3">
                                <label for="specialization">Spécialisation</label>
                                <input type="text"
                                       class="form-control @error('specialization') is-invalid @enderror"
                                       id="specialization"
                                       name="specialization"
                                       value="{{ $instructor->specialization }}">
                                @error('specialization')
                                    <div class="invalid-feedback">{{ $message }}</div>
                                @enderror
                            </div>

                            <div class="col-md-6 mb-3">
                                <label for="qualifications">Qualifications</label>
                                <input type="text"
                                       class="form-control @error('qualifications') is-invalid @enderror"
                                       id="qualifications"
                                       name="qualifications"
                                       value="{{ $instructor->qualifications }}">
                                @error('qualifications')
                                    <div class="invalid-feedback">{{ $message }}</div>
                                @enderror
                            </div>
                        </div>

                        <div class="mb-3">
                            <label for="hourly_rate">Tarif horaire (FCFA)</label>
                            <input type="number"
                                   step="0.01"
                                   class="form-control @error('hourly_rate') is-invalid @enderror"
                                   id="hourly_rate"
                                   name="hourly_rate"
                                   value="{{ $instructor->hourly_rate }}">
                            @error('hourly_rate')
                                <div class="invalid-feedback">{{ $message }}</div>
                            @enderror
                        </div>

                    </div>

                    <div class="card-footer d-flex justify-content-between">
                        <button type="submit" class="btn btn-primary">
                            <i class="fas fa-save"></i> Enregistrer
                        </button>
                        <a href="{{ route('admin.instructeurs') }}" class="btn btn-secondary">
                            <i class="fas fa-times"></i> Annuler
                        </a>
                    </div>
                </form>
            </div>
        </div>
    </div>

</div>
</div>
@endsection
