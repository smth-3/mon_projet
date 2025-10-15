@extends('admin.layout.app')
@section('title', 'Modifier une Leçon')

@section('content')
<div class="main-content">
    <div class="page-content">
        <div class="container-fluid">

            <div class="row">
                <div class="col-12">
                    <div class="page-title-box d-flex align-items-center justify-content-between">
                        <h4 class="mb-0">Modifier une Leçon</h4>
                        <div class="page-title-right">
                            <ol class="breadcrumb m-0">
                                <li class="breadcrumb-item"><a href="{{ route('admin.lessons') }}">Leçons</a></li>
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
                            <h3 class="card-title">Modifier la leçon : {{ $lesson->title_fr }}</h3> {{-- Correction: title_fr --}}
                            <a href="{{ route('admin.lessons') }}" class="btn btn-secondary">
                                <i class="fas fa-arrow-left"></i> Retour à la liste
                            </a>
                        </div>

                        {{-- AJOUTÉ: enctype="multipart/form-data" pour l'upload de fichiers --}}
                        <form action="{{ route('admin.lessons.edit.valid') }}" method="POST" enctype="multipart/form-data">
                            @csrf
                            <div class="card-body">
                                <div class="row">
                                    <input type="hidden" name="id" value="{{ $lesson->id }}">
                                    
                                    <div class="col-md-6 mb-3">
                                        <label for="section_id">Section associée <span class="text-danger">*</span></label>
                                        <select class="form-control @error('section_id') is-invalid @enderror" id="section_id" name="section_id" required>
                                            <option value="">Sélectionner une section</option>
                                            @foreach($sections as $section)
                                                <option value="{{ $section->id }}" {{ old('section_id', $lesson->section_id) == $section->id ? 'selected' : '' }}>
                                                    {{ $section->title_fr }} (Cours: {{ $section->course->title_fr ?? 'N/A' }})
                                                </option>
                                            @endforeach
                                        </select>
                                        @error('section_id')
                                            <div class="invalid-feedback">{{ $message }}</div>
                                        @enderror
                                    </div>

                                    <div class="col-md-6 mb-3">
                                        <label for="order_index">Ordre d'affichage <span class="text-danger">*</span></label>
                                        <input type="number"
                                            class="form-control @error('order_index') is-invalid @enderror"
                                            id="order_index"
                                            name="order_index"
                                            value="{{ old('order_index', $lesson->order_index) }}"
                                            required min="0">
                                        @error('order_index')
                                            <div class="invalid-feedback">{{ $message }}</div>
                                        @enderror
                                    </div>

                                    <div class="col-md-6 mb-3">
                                        <label for="title_fr">Titre de la leçon en français<span class="text-danger">*</span></label>
                                        <input type="text"
                                            class="form-control @error('title_fr') is-invalid @enderror"
                                            id="title_fr"
                                            name="title_fr"
                                            value="{{ old('title_fr', $lesson->title_fr) }}"
                                            required>
                                        @error('title_fr')
                                            <div class="invalid-feedback">{{ $message }}</div>
                                        @enderror
                                    </div>

                                    <div class="col-md-6 mb-3">
                                        <label for="title_en">Titre de la leçon en anglais<span class="text-danger">*</span></label>
                                        <input type="text"
                                            class="form-control @error('title_en') is-invalid @enderror"
                                            id="title_en"
                                            name="title_en"
                                            value="{{ old('title_en', $lesson->title_en) }}"
                                            required>
                                        @error('title_en')
                                            <div class="invalid-feedback">{{ $message }}</div>
                                        @enderror
                                    </div>

                                    <div class="col-md-12 mb-3">
                                        <label for="lesson_type">Type de leçon <span class="text-danger">*</span></label>
                                        <select class="form-control @error('lesson_type') is-invalid @enderror" id="lesson_type" name="lesson_type" required>
                                            <option value="text" {{ old('lesson_type', $lesson->lesson_type) == 'text' ? 'selected' : '' }}>Texte</option>
                                            <option value="video" {{ old('lesson_type', $lesson->lesson_type) == 'video' ? 'selected' : '' }}>Vidéo</option>
                                            <option value="pdf" {{ old('lesson_type', $lesson->lesson_type) == 'pdf' ? 'selected' : '' }}>PDF</option> {{-- Ajouté: option PDF --}}
                                            <option value="quiz" {{ old('lesson_type', $lesson->lesson_type) == 'quiz' ? 'selected' : '' }}>Quiz</option>
                                        </select>
                                        @error('lesson_type')
                                            <div class="invalid-feedback">{{ $message }}</div>
                                        @enderror
                                    </div>

                                    {{-- NOUVEAU: Champ d'upload de fichier pour vidéo/PDF --}}
                                    <div class="col-md-12 mb-3" id="media_file_field" style="display: {{ (old('lesson_type', $lesson->lesson_type) == 'video' || old('lesson_type', $lesson->lesson_type) == 'pdf') ? 'block' : 'none' }};">
                                        <label for="media_file">Fichier Média (Vidéo/PDF)</label>
                                        <input type="file"
                                            class="form-control @error('media_file') is-invalid @enderror"
                                            id="media_file"
                                            name="media_file"
                                            accept="video/*,application/pdf"> {{-- Accepte vidéos et PDF --}}
                                        <small class="form-text text-muted">Max 50MB (MP4, MOV, AVI, PDF, etc.). Laissez vide pour conserver le média actuel ou utilisez l'URL externe.</small>
                                        @error('media_file')
                                            <div class="invalid-feedback">{{ $message }}</div>
                                        @enderror

                                        {{-- Affichage du média actuel et option de suppression --}}
                                        @if($lesson->media_url)
                                            <p class="mt-2">Média actuel : 
                                                @if(Str::startsWith($lesson->media_url, ['http://', 'https://']))
                                                    <a href="{{ $lesson->media_url }}" target="_blank" rel="noopener noreferrer">{{ $lesson->media_url }}</a> (URL externe)
                                                @else
                                                    <a href="{{ asset('storage/' . $lesson->media_url) }}" target="_blank" rel="noopener noreferrer">{{ $lesson->media_url }}</a> (Fichier local)
                                                @endif
                                            </p>
                                            <div class="form-check">
                                                <input type="checkbox" class="form-check-input" id="clear_media" name="clear_media" value="1">
                                                <label class="form-check-label text-danger" for="clear_media">Supprimer le média actuel</label>
                                            </div>
                                        @endif
                                    </div>

                                    {{-- NOUVEAU: Champ d'URL externe pour vidéo/PDF --}}
                                    <div class="col-md-12 mb-3" id="media_url_input_field" style="display: {{ (old('lesson_type', $lesson->lesson_type) == 'video' || old('lesson_type', $lesson->lesson_type) == 'pdf') ? 'block' : 'none' }};">
                                        <label for="media_url_input">OU URL de Média Externe (YouTube, Vimeo, autre hébergeur)</label>
                                        <input type="url"
                                            class="form-control @error('media_url_input') is-invalid @enderror"
                                            id="media_url_input"
                                            name="media_url_input"
                                            value="{{ old('media_url_input', Str::startsWith($lesson->media_url, ['http://', 'https://']) ? $lesson->media_url : '') }}"
                                            placeholder="Ex: https://www.youtube.com/watch?v=dQw4w9WgXcQ">
                                        <small class="form-text text-muted">Priorité à l'upload si les deux sont fournis.</small>
                                        @error('media_url_input')
                                            <div class="invalid-feedback">{{ $message }}</div>
                                        @enderror
                                    </div>
                                    
                                    <div class="col-md-12 mb-3" id="content_field" style="display: {{ old('lesson_type', $lesson->lesson_type) == 'text' ? 'block' : 'none' }};">
                                        <label for="content_fr">Contenu de la leçon en français (Texte/HTML)</label>
                                        <textarea
                                            class="form-control @error('content_fr') is-invalid @enderror"
                                            id="content_fr"
                                            name="content_fr"
                                            rows="8">{{ old('content_fr', $lesson->content_fr) }}</textarea>
                                        @error('content_fr')
                                            <div class="invalid-feedback">{{ $message }}</div>
                                        @enderror
                                    </div>
                                    <div class="col-md-12 mb-3" id="content_en_field" style="display: {{ old('lesson_type', $lesson->lesson_type) == 'text' ? 'block' : 'none' }};">
                                        <label for="content_en">Contenu de la leçon en anglais (Texte/HTML)</label>
                                        <textarea
                                            class="form-control @error('content_en') is-invalid @enderror"
                                            id="content_en"
                                            name="content_en"
                                            rows="8">{{ old('content_en', $lesson->content_en) }}</textarea>
                                        @error('content_en')
                                            <div class="invalid-feedback">{{ $message }}</div>
                                        @enderror
                                    </div>

                                    {{-- NOUVEAU: Champ durée pour les vidéos --}}
                                    <div class="col-md-6 mb-3" id="duration_minutes_field" style="display: {{ old('lesson_type', $lesson->lesson_type) == 'video' ? 'block' : 'none' }};">
                                        <label for="duration_minutes">Durée de la vidéo (minutes)</label>
                                        <input type="number"
                                            class="form-control @error('duration_minutes') is-invalid @enderror"
                                            id="duration_minutes"
                                            name="duration_minutes"
                                            value="{{ old('duration_minutes', $lesson->duration_minutes) }}"
                                            min="0">
                                        @error('duration_minutes')
                                            <div class="invalid-feedback">{{ $message }}</div>
                                        @enderror
                                    </div>

                                    <div class="col-md-6 mb-3 form-check">
                                        <input type="checkbox" class="form-check-input" id="is_published" name="is_published" value="1" {{ old('is_published', $lesson->is_published) ? 'checked' : '' }}>
                                        <label class="form-check-label" for="is_published">Publier la leçon</label>
                                        @error('is_published')
                                            <div class="invalid-feedback">{{ $message }}</div>
                                        @enderror
                                    </div>

                                </div>

                            </div>

                            <div class="card-footer d-flex justify-content-between">
                                <button type="submit" class="btn btn-primary">
                                    <i class="fas fa-save"></i> Mettre à jour
                                </button>
                                <a href="{{ route('admin.lessons') }}" class="btn btn-secondary">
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

<script>
    document.addEventListener('DOMContentLoaded', function() {
        const lessonTypeSelect = document.getElementById('lesson_type');
        const mediaFileField = document.getElementById('media_file_field');
        const mediaUrlInputField = document.getElementById('media_url_input_field');
        const contentFrField = document.getElementById('content_field'); // Renommé
        const contentEnField = document.getElementById('content_en_field'); // Nouveau
        const durationMinutesField = document.getElementById('duration_minutes_field'); // Nouveau

        function toggleLessonFields() {
            const selectedType = lessonTypeSelect.value;

            // Masquer tout d'abord
            mediaFileField.style.display = 'none';
            mediaUrlInputField.style.display = 'none';
            contentFrField.style.display = 'none';
            contentEnField.style.display = 'none';
            durationMinutesField.style.display = 'none';

            // Afficher selon le type de leçon
            if (selectedType === 'video' || selectedType === 'pdf') {
                mediaFileField.style.display = 'block';
                mediaUrlInputField.style.display = 'block';
                // La durée n'est pertinente que pour les vidéos
                if (selectedType === 'video') {
                    durationMinutesField.style.display = 'block';
                }
            } else if (selectedType === 'text') {
                contentFrField.style.display = 'block';
                contentEnField.style.display = 'block';
            }
            // Pour 'quiz', tous les champs média/contenu restent cachés.
        }

        lessonTypeSelect.addEventListener('change', toggleLessonFields);
        toggleLessonFields(); // Call on load to set initial state
    });
</script>
@endsection
