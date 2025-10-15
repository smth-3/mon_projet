@extends('admin.layout.app')
@section('title', 'Modifier un Cours')

@section('content')
<div class="main-content">
    <div class="page-content">
        <div class="container-fluid">

            <div class="row">
                <div class="col-12">
                    <div class="page-title-box d-flex align-items-center justify-content-between">
                        <h4 class="mb-0">Modifier un Cours</h4>
                        <div class="page-title-right">
                            <ol class="breadcrumb m-0">
                                <li class="breadcrumb-item"><a href="{{ route('admin.cours') }}">Cours</a></li>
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
                            <h3 class="card-title">Modifier le cours : {{ $course->title_fr }}</h3>
                            <a href="{{ route('admin.cours') }}" class="btn btn-secondary">
                                <i class="fas fa-arrow-left"></i> Retour à la liste
                            </a>
                        </div>

                        <form action="{{ route('admin.CoursEdit.valid') }}" method="POST" enctype="multipart/form-data">
                            @csrf
                            <input type="hidden" name="id" value="{{ $course->id }}">
                            <div class="card-body">
                                <div class="row">

                                    <div class="col-md-12 mb-3">
                                        <label for="thumbnail">Miniature du cours (Image)</label>
                                        <input type="file"
                                               class="form-control @error('thumbnail') is-invalid @enderror"
                                               id="thumbnail"
                                               name="thumbnail"
                                               accept="image/*">
                                        @error('thumbnail')
                                            <div class="invalid-feedback">{{ $message }}</div>
                                        @enderror
                                        @if($course->thumbnail)
                                            <div class="mt-2">
                                                <p>Image actuelle :</p>
                                                <img src="{{ asset('storage/' . $course->thumbnail) }}" alt="Miniature actuelle" style="max-width: 150px; height: auto;">
                                                <div class="form-check mt-2">
                                                    <input type="checkbox" class="form-check-input" id="clear_thumbnail" name="clear_thumbnail" value="1">
                                                    <label class="form-check-label" for="clear_thumbnail">Supprimer l'image actuelle</label>
                                                </div>
                                            </div>
                                        @endif
                                    </div>

                                    <div class="col-md-6 mb-3">
                                        <label for="title_fr">Titre du cours (Français) <span class="text-danger">*</span></label>
                                        <input type="text"
                                               class="form-control @error('title_fr') is-invalid @enderror"
                                               id="title_fr"
                                               name="title_fr"
                                               value="{{ old('title_fr', $course->title_fr) }}"
                                               required>
                                        @error('title_fr')
                                            <div class="invalid-feedback">{{ $message }}</div>
                                        @enderror
                                    </div>
                                    <div class="col-md-6 mb-3">
                                        <label for="title_en">Course Title (English) <span class="text-danger">*</span></label>
                                        <input type="text"
                                               class="form-control @error('title_en') is-invalid @enderror"
                                               id="title_en"
                                               name="title_en"
                                               value="{{ old('title_en', $course->title_en) }}"
                                               required>
                                        @error('title_en')
                                            <div class="invalid-feedback">{{ $message }}</div>
                                        @enderror
                                    </div>
                                </div>

                                <div class="row">
                                    <div class="col-md-6 mb-3">
                                        <label for="category_course_id">Catégorie <span class="text-danger">*</span></label>
                                        <select class="form-control @error('category_course_id') is-invalid @enderror" id="category_course_id" name="category_course_id" required>
                                            <option value="">Sélectionner une catégorie</option>
                                            @foreach($categories as $category)
                                                <option value="{{ $category->id }}" {{ old('category_course_id', $course->category_course_id) == $category->id ? 'selected' : '' }}>
                                                    {{ $category->name_fr }} / {{ $category->name_en }}
                                                </option>
                                            @endforeach
                                        </select>
                                        @error('category_course_id')
                                            <div class="invalid-feedback">{{ $message }}</div>
                                        @enderror
                                    </div>
                                    <div class="col-md-6 mb-3">
                                        <label for="user_id">Instructeur <span class="text-danger">*</span></label>
                                        <select class="form-control @error('user_id') is-invalid @enderror" id="user_id" name="user_id" required>
                                            <option value="">Sélectionner un instructeur</option>
                                            @foreach($instructors as $instructor)
                                                <option value="{{ $instructor->id }}" {{ old('user_id', $course->user_id) == $instructor->id ? 'selected' : '' }}>
                                                    {{ $instructor->name }}
                                                </option>
                                            @endforeach
                                        </select>
                                        @error('user_id')
                                            <div class="invalid-feedback">{{ $message }}</div>
                                        @enderror
                                    </div>
                                </div>

                                <div class="row">
                                    <div class="col-md-6 mb-3">
                                        <label for="description_fr">Description du cours (Français)</label>
                                        <textarea class="form-control @error('description_fr') is-invalid @enderror" id="description_fr" name="description_fr" rows="5">{{ old('description_fr', $course->description_fr) }}</textarea>
                                        @error('description_fr')
                                            <div class="invalid-feedback">{{ $message }}</div>
                                        @enderror
                                    </div>
                                    <div class="col-md-6 mb-3">
                                        <label for="description_en">Course Description (English)</label>
                                        <textarea class="form-control @error('description_en') is-invalid @enderror" id="description_en" name="description_en" rows="5">{{ old('description_en', $course->description_en) }}</textarea>
                                        @error('description_en')
                                            <div class="invalid-feedback">{{ $message }}</div>
                                        @enderror
                                    </div>
                                </div>

                                <div class="row">
                                    <div class="col-md-4 mb-3">
                                        <label for="price">Prix (FCFA) <span class="text-danger">*</span></label>
                                        <input type="number"
                                               step="0.01"
                                               class="form-control @error('price') is-invalid @enderror"
                                               id="price"
                                               name="price"
                                               value="{{ old('price', $course->price) }}"
                                               required>
                                        @error('price')
                                            <div class="invalid-feedback">{{ $message }}</div>
                                        @enderror
                                    </div>
                                    
                                    <div class="col-md-4 mb-3">
                                        <label for="video_url">URL de la vidéo d'introduction</label>
                                        <input type="url"
                                               class="form-control @error('video_url') is-invalid @enderror"
                                               id="video_url"
                                               name="video_url"
                                               value="{{ old('video_url', $course->video_url) }}">
                                        @error('video_url')
                                            <div class="invalid-feedback">{{ $message }}</div>
                                        @enderror
                                    </div>
                                </div>

                                <div class="row">
                                    <div class="col-md-4 mb-3">
                                        <label for="status">Statut <span class="text-danger">*</span></label>
                                        <select class="form-control @error('status') is-invalid @enderror" id="" name="status" required>
                                            <option value="draft" {{ old('status', $course->status) == 'draft' ? 'selected' : '' }}>Brouillon</option>
                                            <option value="published" {{ old('status', $course->status) == 'published' ? 'selected' : '' }}>Publié</option>
                                            <option value="archived" {{ old('status', $course->status) == 'archived' ? 'selected' : '' }}>Archivé</option>
                                        </select>
                                        @error('status')
                                            <div class="invalid-feedback">{{ $message }}</div>
                                        @enderror
                                    </div>
                                    <div class="col-md-4 mb-3">
                                        <label for="difficulty_level">Niveau de difficulté <span class="text-danger">*</span></label>
                                        <select class="form-control @error('difficulty_level') is-invalid @enderror" id="difficulty_level" name="difficulty_level" required>
                                            <option value="beginner" {{ old('difficulty_level', $course->difficulty_level) == 'beginner' ? 'selected' : '' }}>Débutant</option>
                                            <option value="intermediate" {{ old('difficulty_level', $course->difficulty_level) == 'intermediate' ? 'selected' : '' }}>Intermédiaire</option>
                                            <option value="advanced" {{ old('difficulty_level', $course->difficulty_level) == 'advanced' ? 'selected' : '' }}>Avancé</option>
                                        </select>
                                        @error('difficulty_level')
                                            <div class="invalid-feedback">{{ $message }}</div>
                                        @enderror
                                    </div>
                                    <div class="col-md-4 mb-3">
                                        <label for="duration_minutes">Durée (minutes)</label>
                                        <input type="number"
                                               class="form-control @error('duration_minutes') is-invalid @enderror"
                                               id="duration_minutes"
                                               name="duration_minutes"
                                               value="{{ old('duration_minutes', $course->duration_minutes) }}">
                                        @error('duration_minutes')
                                            <div class="invalid-feedback">{{ $message }}</div>
                                        @enderror
                                    </div>
                                </div>

                                <div class="mb-3 form-check">
                                    <input type="checkbox" class="form-check-input" id="is_paid" name="is_paid" value="1" {{ old('is_paid', $course->is_paid) ? 'checked' : '' }}>
                                    <label class="form-check-label" for="is_paid">Cours payant</label>
                                    @error('is_paid')
                                        <div class="invalid-feedback">{{ $message }}</div>
                                    @enderror
                                </div>

                            </div>

                            <div class="card-footer d-flex justify-content-between">
                                <button type="submit" class="btn btn-primary">
                                    <i class="fas fa-save"></i> Mettre à jour
                                </button>
                                <a href="{{ route('admin.cours') }}" class="btn btn-secondary">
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
