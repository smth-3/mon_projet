    @extends('admin.layout.app')
    @section('title', 'Créer une Question de Quiz')

    @section('content')
    <div class="main-content">
        <div class="page-content">
            <div class="container-fluid">

                <div class="row">
                    <div class="col-12">
                        <div class="page-title-box d-flex align-items-center justify-content-between">
                            <h4 class="mb-0">Créer une Question de Quiz</h4>
                            <div class="page-title-right">
                                <ol class="breadcrumb m-0">
                                    <li class="breadcrumb-item"><a href="{{ route('admin.quizze') }}">Questions de Quiz</a></li>
                                    <li class="breadcrumb-item active">Création</li>
                                </ol>
                            </div>
                        </div>
                    </div>
                </div>

                <div class="row">
                    <div class="col-12">
                        @if(session()->has('msg_error'))
                            <div class="alert alert-danger">{{ session()->get('msg_error') }}</div>
                        @endif
                        @if(session()->has('msg_success'))
                            <div class="alert alert-success">{{ session()->get('msg_success') }}</div>
                        @endif
                    </div>

                        <div class="card">
                            <div class="card-header d-flex justify-content-between align-items-center">
                                <h3 class="card-title">Ajouter une nouvelle question de quiz</h3>
                                <a href="{{ route('admin.quizze') }}" class="btn btn-secondary">
                                    <i class="fas fa-arrow-left"></i> Retour à la liste
                                </a>
                            </div>

                            <form action="{{ route('admin.quiz_questions.create.valid') }}" method="POST">
                                @csrf
                                <div class="card-body">
                                    <div class="mb-3">
                                        <label for="lesson_id">Leçon associée (Type: Quiz) <span class="text-danger">*</span></label>
                                        <select class="form-control @error('lesson_id') is-invalid @enderror" id="lesson_id" name="lesson_id" required>
                                            <option value="">Sélectionner une leçon de type quiz</option>
                                            @foreach($quizLessons as $lesson)
                                                <option value="{{ $lesson->id }}" {{ old('lesson_id') == $lesson->id ? 'selected' : '' }}>
                                                    {{ $lesson->title_fr }} (Section: {{ $lesson->section->title_fr ?? 'N/A' }}, Cours: {{ $lesson->section->course->title_fr ?? 'N/A' }})
                                                </option>
                                            @endforeach
                                        </select>
                                        @error('lesson_id')
                                            <div class="invalid-feedback">{{ $message }}</div>
                                        @enderror
                                    </div>
                                
                                    <div class="mb-3">
                                        <label for="question_text_fr">Texte de la question en français<span class="text-danger">*</span></label>
                                        <textarea class="form-control @error('question_text_fr') is-invalid @enderror" id="question_text_fr" name="question_text_fr" rows="4" required>{{ old('question_text_fr') }}</textarea>
                                        @error('question_text_fr')
                                            <div class="invalid-feedback">{{ $message }}</div>
                                        @enderror
                                    </div>

                                    <div class="mb-3">
                                        <label for="question_text_en">Texte de la question en anglais<span class="text-danger">*</span></label>
                                        <textarea class="form-control @error('question_text_en') is-invalid @enderror" id="question_text_en" name="question_text_en" rows="4" required>{{ old('question_text_en') }}</textarea>
                                        @error('question_text_en')
                                            <div class="invalid-feedback">{{ $message }}</div>
                                        @enderror
                                    </div>

                                    <div class="mb-3">
                                        <label for="question_type">Type de question <span class="text-danger">*</span></label>
                                        <select class="form-control @error('question_type') is-invalid @enderror" id="question_type" name="question_type" required>
                                            <option value="single_choice" {{ old('question_type') == 'single_choice' ? 'selected' : '' }}>Choix unique</option>
                                            <option value="multiple_choice" {{ old('question_type') == 'multiple_choice' ? 'selected' : '' }}>Choix multiples</option>
                                            <option value="true_false" {{ old('question_type') == 'true_false' ? 'selected' : '' }}>Vrai/Faux</option>
                                        </select>
                                        @error('question_type')
                                            <div class="invalid-feedback">{{ $message }}</div>
                                        @enderror
                                    </div>

                                    <div class="mb-3">
                                        <label for="order_index">Ordre d'affichage <span class="text-danger">*</span></label>
                                        <input type="number"
                                               class="form-control @error('order_index') is-invalid @enderror"
                                               id="order_index"
                                               name="order_index"
                                               value="{{ old('order_index', 0) }}"
                                               required min="0">
                                        @error('order_index')
                                            <div class="invalid-feedback">{{ $message }}</div>
                                        @enderror
                                    </div>

                                    <hr>
                                    <h5>Réponses <span class="text-danger">*</span></h5>
                                    <div id="answers-container">
                                        @if(old('answers'))
                                            @foreach(old('answers') as $index => $answer)
                                                @include('admin.quiz_questions.partials.answer_field', ['index' => $index, 'answer' => $answer])
                                            @endforeach
                                        @else
                                            @include('admin.quiz_questions.partials.answer_field', ['index' => 0, 'answer' => []])
                                            @include('admin.quiz_questions.partials.answer_field', ['index' => 1, 'answer' => []])
                                        @endif
                                    </div>
                                    <button type="button" class="btn btn-info btn-sm mt-2" id="add-answer-btn">Ajouter une réponse</button>
                                    @error('answers')
                                        <div class="text-danger mt-2">{{ $message }}</div>
                                    @enderror
                                    @error('answers.*.answer_text')
                                        <div class="text-danger mt-2">Le texte de toutes les réponses est requis.</div>
                                    @enderror
                                </div>

                                <div class="card-footer d-flex justify-content-between">
                                    <button type="submit" class="btn btn-primary">
                                        <i class="fas fa-save"></i> Enregistrer
                                    </button>
                                    <a href="{{ route('admin.quizze') }}" class="btn btn-secondary">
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
    document.addEventListener('DOMContentLoaded', function () {
    const answersContainer = document.getElementById('answers-container');
    const addAnswerBtn = document.getElementById('add-answer-btn');
    const questionTypeSelect = document.getElementById('question_type');
    let answerIndex = answersContainer.children.length; // Start index

    // Ajout d'une nouvelle réponse
    addAnswerBtn.addEventListener('click', function () {
        const newAnswerField = `
            <div class="input-group mb-2 answer-item">
                <input type="text" name="answers[${answerIndex}][answer_text]" class="form-control" placeholder="Texte de la réponse" required>
                <div class="input-group-text">
                    <input type="checkbox" name="answers[${answerIndex}][is_correct]" value="1" class="form-check-input mt-0 correct-answer" aria-label="Est correcte">
                    <span class="ms-2">Correcte</span>
                </div>
                <button type="button" class="btn btn-outline-danger remove-answer-btn">Supprimer</button>
            </div>
        `;
        answersContainer.insertAdjacentHTML('beforeend', newAnswerField);
        answerIndex++;
        updateCorrectAnswerInputs();
    });

    // Suppression d'une réponse
    answersContainer.addEventListener('click', function (event) {
        if (event.target.classList.contains('remove-answer-btn')) {
            if (answersContainer.children.length > 2) {
                event.target.closest('.answer-item').remove();
                updateCorrectAnswerInputs();
            } else {
                alert('Il doit y avoir au moins deux réponses.');
            }
        }
    });

    // Mise à jour du type de champ pour "Correcte" selon le type de question
    function updateCorrectAnswerInputs() {
        const questionType = questionTypeSelect.value;
        const correctInputs = answersContainer.querySelectorAll('.correct-answer');

        correctInputs.forEach((input, index) => {
            const parent = input.parentElement;

            if (questionType === 'single_choice') {
                // Pour choix unique : transformer en radio
                input.type = 'radio';
                input.name = 'correct_answer'; // Tous les radios ont le même name
                input.value = index; // On envoie l'index de la bonne réponse
            } else {
                // Pour multiple ou true/false : transformer en checkbox
                input.type = 'checkbox';
                input.name = `answers[${index}][is_correct]`; // Chaque checkbox a son propre name
            }
        });
    }


    // Préparer le formulaire pour les questions true_false
    function prepareTrueFalseAnswers() {
        answersContainer.innerHTML = ''; // Clear all
        const trueAnswer = `
            <div class="input-group mb-2 answer-item">
                <input type="text" name="answers[0][answer_text]" class="form-control" value="Vrai" readonly>
                <div class="input-group-text">
                    <input type="checkbox" name="answers[0][is_correct]" value="1" class="form-check-input mt-0" aria-label="Est correcte">
                    <span class="ms-2">Correcte</span>
                </div>
                <button type="button" class="btn btn-outline-danger remove-answer-btn" disabled>Supprimer</button>
            </div>
        `;
        const falseAnswer = `
            <div class="input-group mb-2 answer-item">
                <input type="text" name="answers[1][answer_text]" class="form-control" value="Faux" readonly>
                <div class="input-group-text">
                    <input type="checkbox" name="answers[1][is_correct]" value="1" class="form-check-input mt-0" aria-label="Est correcte">
                    <span class="ms-2">Correcte</span>
                </div>
                <button type="button" class="btn btn-outline-danger remove-answer-btn" disabled>Supprimer</button>
            </div>
        `;
        answersContainer.insertAdjacentHTML('beforeend', trueAnswer);
        answersContainer.insertAdjacentHTML('beforeend', falseAnswer);
        addAnswerBtn.style.display = 'none';
        answerIndex = 2;
    }

    // Mettre à jour le formulaire selon le type de question sélectionné
    function updateAnswersForQuestionType() {
        if (questionTypeSelect.value === 'true_false') {
            prepareTrueFalseAnswers();
        } else {
            addAnswerBtn.style.display = 'block';
            updateCorrectAnswerInputs();
        }
    }

    questionTypeSelect.addEventListener('change', updateAnswersForQuestionType);
    updateAnswersForQuestionType(); // Initialisation au chargement
});
</script>

    @endsection
    