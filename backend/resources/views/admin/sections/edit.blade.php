    @extends('admin.layout.app')
    @section('title', 'Modifier une Section de Cours')

    @section('content')
    <div class="main-content">
        <div class="page-content">
            <div class="container-fluid">

                <div class="row">
                    <div class="col-12">
                        <div class="page-title-box d-flex align-items-center justify-content-between">
                            <h4 class="mb-0">Modifier une Section de Cours</h4>
                            <div class="page-title-right">
                                <ol class="breadcrumb m-0">
                                    <li class="breadcrumb-item"><a href="{{ route('admin.sections') }}">Sections</a></li>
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
                                <h3 class="card-title">Modifier la section : {{ $section->title }}</h3>
                                <a href="{{ route('admin.sections') }}" class="btn btn-secondary">
                                    <i class="fas fa-arrow-left"></i> Retour à la liste
                                </a>
                            </div>

                            <form action="{{ route('admin.sections.edit.valid') }}" method="POST">
                                @csrf
                                <input type="hidden" name="id" value="{{ $section->id }}">
                                <div class="card-body">

                                <div class="row">
                                    <div class="col-md-6 mb-3">
                                        <label for="course_id">Cours associé <span class="text-danger">*</span></label>
                                        <select class="form-control @error('course_id') is-invalid @enderror" id="course_id" name="course_id" required>
                                            <option value="">Sélectionner un cours</option>
                                            @foreach($courses as $course)
                                                <option value="{{ $course->id }}" {{ old('course_id', $section->course_id) == $course->id ? 'selected' : '' }}>
                                                    {{ $course->title_fr }}
                                                </option>
                                            @endforeach
                                        </select>
                                        @error('course_id')
                                            <div class="invalid-feedback">{{ $message }}</div>
                                        @enderror
                                    </div>
                                    <div class="col-md-6 mb-3">
                                        <label for="order_index">Ordre d'affichage <span class="text-danger">*</span></label>
                                        <input type="number"
                                            class="form-control @error('order_index') is-invalid @enderror"
                                            id="order_index"
                                            name="order_index"
                                            value="{{ old('order_index', $section->order_index) }}"
                                            required min="0">
                                        @error('order_index')
                                            <div class="invalid-feedback">{{ $message }}</div>
                                        @enderror
                                    </div>

                                </div>
                                    

                                    <div class="row">

                                        <div class="col-md-6 mb-3">
                                            <label for="title_fr">Titre de la section en français<span class="text-danger">*</span></label>
                                            <input type="text"
                                                class="form-control @error('title_fr') is-invalid @enderror"
                                                id="title_fr"
                                                name="title_fr"
                                                value="{{ old('title_fr', $section->title_fr) }}"
                                                required>
                                            @error('title_fr')
                                                <div class="invalid-feedback">{{ $message }}</div>
                                            @enderror
                                        </div>

                                        <div class="col-md-6 mb-3">
                                            <label for="title_en">Titre de la section en anglais<span class="text-danger">*</span></label>
                                            <input type="text"
                                                class="form-control @error('title_en') is-invalid @enderror"
                                                id="title_en"
                                                name="title_en"
                                                value="{{ old('title_en', $section->title_en) }}"
                                                required>
                                            @error('title_en')
                                                <div class="invalid-feedback">{{ $message }}</div>
                                            @enderror
                                        </div>

                                        <div class="col-md-6 mb-3">
                                            <label for="description_fr">Description en français</label>
                                            <textarea
                                                class="form-control @error('description_fr') is-invalid @enderror"
                                                id="description_fr"
                                                name="description_fr"
                                                rows="3">{{ old('description_fr', $section->description_fr) }}</textarea>
                                            @error('description_fr')
                                                <div class="invalid-feedback">{{ $message }}</div>
                                            @enderror
                                        </div>

                                        <div class="col-md-6 mb-3">
                                            <label for="description_en">Description en anglais</label>
                                            <textarea
                                                class="form-control @error('description_en') is-invalid @enderror"
                                                id="description_en"
                                                name="description_en"
                                                rows="3">{{ old('description_en', $section->description_en) }}</textarea>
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
                                    <a href="{{ route('admin.sections') }}" class="btn btn-secondary">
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
    