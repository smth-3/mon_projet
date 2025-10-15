@extends('admin.layout.app')
@section('title', 'Modifier une Catégorie de Cours')

@section('content')
<div class="main-content">
    <div class="page-content">
        <div class="container-fluid">

            <div class="row">
                <div class="col-12">
                    <div class="page-title-box d-flex align-items-center justify-content-between">
                        <h4 class="mb-0">Modifier une Catégorie de Cours</h4>
                        <div class="page-title-right">
                            <ol class="breadcrumb m-0">
                                <li class="breadcrumb-item"><a href="{{ route('admin.categories-cours') }}">Catégories</a></li>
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
                            <h3 class="card-title">Modifier la catégorie : {{ $category->name_fr }}</h3>
                            <a href="{{ route('admin.categories-cours') }}" class="btn btn-secondary">
                                <i class="fas fa-arrow-left"></i> Retour à la liste
                            </a>
                        </div>

                        <form action="{{ route('admin.categories-cours.edit.valid') }}" method="POST">
                            @csrf
                            <input type="hidden" name="id" value="{{ $category->id }}">

                            <div class="card-body">
                                <div class="row">
                                    <div class="col-md-6 mb-3">
                                        <label for="name_fr">Nom (Français) <span class="text-danger">*</span></label>
                                        <input type="text"
                                               class="form-control @error('name_fr') is-invalid @enderror"
                                               id="name_fr"
                                               name="name_fr"
                                               value="{{ old('name_fr', $category->name_fr) }}"
                                               required>
                                        @error('name_fr')
                                            <div class="invalid-feedback">{{ $message }}</div>
                                        @enderror
                                    </div>

                                    <div class="col-md-6 mb-3">
                                        <label for="name_en">Nom (English) <span class="text-danger">*</span></label>
                                        <input type="text"
                                               class="form-control @error('name_en') is-invalid @enderror"
                                               id="name_en"
                                               name="name_en"
                                               value="{{ old('name_en', $category->name_en) }}"
                                               required>
                                        @error('name_en')
                                            <div class="invalid-feedback">{{ $message }}</div>
                                        @enderror
                                    </div>
                                </div>

                                <div class="row">
                                    <div class="col-md-6 mb-3">
                                        <label for="description_fr">Description (Français)</label>
                                        <textarea class="form-control @error('description_fr') is-invalid @enderror"
                                                  id="description_fr"
                                                  name="description_fr"
                                                  rows="3">{{ old('description_fr', $category->description_fr) }}</textarea>
                                        @error('description_fr')
                                            <div class="invalid-feedback">{{ $message }}</div>
                                        @enderror
                                    </div>

                                    <div class="col-md-6 mb-3">
                                        <label for="description_en">Description (English)</label>
                                        <textarea class="form-control @error('description_en') is-invalid @enderror"
                                                  id="description_en"
                                                  name="description_en"
                                                  rows="3">{{ old('description_en', $category->description_en) }}</textarea>
                                        @error('description_en')
                                            <div class="invalid-feedback">{{ $message }}</div>
                                        @enderror
                                    </div>
                                </div>
                            </div>

                            <div class="card-footer d-flex justify-content-between">
                                <button type="submit" class="btn btn-primary">
                                    <i class="fas fa-save"></i> Mettre à jour
                                </button>
                                <a href="{{ route('admin.categories-cours') }}" class="btn btn-secondary">
                                    <i class="fas fa-times"></i> Annuler
                                </a>
                            </div>
                        </form>
                    </div>
                </div>
            </div>

        </div>
    </div>
</div>
@endsection
