    @extends('admin.layout.app')
    @section('title', 'Modifier une Question de Quiz')

    @section('content')
    <div class="main-content">
        <div class="page-content">
            <div class="container-fluid">

                <div class="row">
                    <div class="col-12">
                        <div class="page-title-box d-flex align-items-center justify-content-between">
                            <h4 class="mb-0">Modifier une Question de Quiz</h4>
                            <div class="page-title-right">
                                <ol class="breadcrumb m-0">
                                    <li class="breadcrumb-item"><a href="{{ route('admin.quizze') }}">Questions de Quiz</a></li>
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
                                <h3 class="card-title">Modifier la question : {{ Str::limit($quizQuestion->question_text, 50) }}</h3>
                                <a href="{{ route('admin.quizze') }}" class="btn btn-secondary">
                                    <i class="fas fa-arrow-left"></i> Retour à la liste
                                </a>
                            </div>

                            <form action="{{ route('admin.quiz_questions.edit.valid') }}" method="POST">
                                @csrf
                                <input type="hidden" name="id" value="{{ $quizQuestion->id }}">
                                <div class="card-body">
                                    <div class="mb-3">
                                        <label for="lesson_id">Leçon associée (Type: Quiz) <span class="text-danger">*</span></label>
                                        <select class="form-control @error('lesson_id') is-invalid @enderror" id="lesson_id" name="lesson_id" required>
                                            <option value="">Sélectionner une leçon de type quiz</option>
                                            @foreach($quizLessons as $lesson)
                                                <option value="{{ $lesson->id }}" {{ old('lesson_id', $quizQuestion->lesson_id) == $lesson->id ? 'selected' : '' }}>
                                                    {{ $lesson->title }} (Section: {{ $lesson->section->title ?? 'N/A' }}, Cours: {{ $lesson->section->course->title ?? 'N/A' }})
                                                </option>
                                            @endforeach
                                        </select>
                                        @error('lesson_id')
                                            <div class="invalid-feedback">{{ $message }}</div>
                                        @enderror
                                    </div>

                                    <div class="mb-3">
                                        <label for="question_text">Texte de la question <span class="text-danger">*</span></label>
                                        <textarea class="form-control @error('question_text') is-invalid @enderror" id="question_text" name="question_text" rows="4" required>{{ old('question_text', $quizQuestion->question_text) }}</textarea>
                                        @error('question_text')
                                            <div class="invalid-feedback">{{ $message }}</div>
                                        @enderror
                                    </div>

                                    <div class="mb-3">
                                        <label for="question_type">Type de question <span class="text-danger">*</span></label>
                                        <select class="form-control @error('question_type') is-invalid @enderror" id="question_type" name="question_type" required>
                                            <option value="single_choice" {{ old('question_type', $quizQuestion->question_type) == 'single_choice' ? 'selected' : '' }}>Choix unique</option>
                                            <option value="multiple_choice" {{ old('question_type', $quizQuestion->question_type) == 'multiple_choice' ? 'selected' : '' }}>Choix multiples</option>
                                            <option value="true_false" {{ old('question_type', $quizQuestion->question_type) == 'true_false' ? 'selected' : '' }}>Vrai/Faux</option>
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
                                               value="{{ old('order_index', $quizQuestion->order_index) }}"
                                               required min="0">
                                        @error('order_index')
                                            <div class="invalid-feedback">{{ $message }}</div>
                                        @enderror
                                    </div>

                                    <hr>
                                    <h5>Réponses <span class="text-danger">*</span></h5>
                                    <div id="answers-container">
                                        @php
                                            $answersData = old('answers', $quizQuestion->answers->toArray());
                                        @endphp
                                        @foreach($answersData as $index => $answer)
                                            @include('admin.quiz_questions.partials.answer_field', ['index' => $index, 'answer' => $answer])
                                        @endforeach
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
                                        <i class="fas fa-save"></i> Mettre à jour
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
        document.addEventListener('DOMContentLoaded', function() {
            const answersContainer = document.getElementById('answers-container');
            const addAnswerBtn = document.getElementById('add-answer-btn');
            let answerIndex = answersContainer.children.length; // Start index from existing answers

            addAnswerBtn.addEventListener('click', function() {
                const newAnswerField = `
                    <div class="input-group mb-2 answer-item">
                        <input type="hidden" name="answers[${answerIndex}][id]" value="">
                        <input type="text" name="answers[${answerIndex}][answer_text]" class="form-control" placeholder="Texte de la réponse" required>
                        <div class="input-group-text">
                            <input type="checkbox" name="answers[${answerIndex}][is_correct]" value="1" class="form-check-input mt-0" aria-label="Est correcte">
                            <span class="ms-2">Correcte</span>
                        </div>
                        <button type="button" class="btn btn-outline-danger remove-answer-btn">Supprimer</button>
                    </div>
                `;
                answersContainer.insertAdjacentHTML('beforeend', newAnswerField);
                answerIndex++;
            });

            answersContainer.addEventListener('click', function(event) {
                if (event.target.classList.contains('remove-answer-btn')) {
                    if (answersContainer.children.length > 2) { // Ensure at least 2 answers remain
                        event.target.closest('.answer-item').remove();
                    } else {
                        alert('Il doit y avoir au moins deux réponses.');
                    }
                }
            });

            // Handle initial state for true/false questions
            const questionTypeSelect = document.getElementById('question_type');
            function updateAnswersForQuestionType() {
                const currentAnswers = Array.from(answersContainer.children).map((child, idx) => {
                    const idInput = child.querySelector(`input[name="answers[${idx}][id]"]`);
                    const textInput = child.querySelector(`input[name="answers[${idx}][answer_text]"]`);
                    const correctInput = child.querySelector(`input[name="answers[${idx}][is_correct]"]`);
                    return {
                        id: idInput ? idInput.value : '',
                        answer_text: textInput ? textInput.value : '',
                        is_correct: correctInput ? correctInput.checked : false,
                    };
                });

                if (questionTypeSelect.value === 'true_false') {
                    answersContainer.innerHTML = ''; // Clear existing
                    const trueAnswer = `
                        <div class="input-group mb-2 answer-item">
                            <input type="hidden" name="answers[0][id]" value="${currentAnswers[0]?.answer_text === 'Vrai' ? currentAnswers[0]?.id : ''}">
                            <input type="text" name="answers[0][answer_text]" class="form-control" value="Vrai" readonly>
                            <div class="input-group-text">
                                <input type="checkbox" name="answers[0][is_correct]" value="1" class="form-check-input mt-0" aria-label="Est correcte" ${currentAnswers[0]?.answer_text === 'Vrai' && currentAnswers[0]?.is_correct ? 'checked' : ''}>
                                <span class="ms-2">Correcte</span>
                            </div>
                            <button type="button" class="btn btn-outline-danger remove-answer-btn" disabled>Supprimer</button>
                        </div>
                    `;
                    const falseAnswer = `
                        <div class="input-group mb-2 answer-item">
                            <input type="hidden" name="answers[1][id]" value="${currentAnswers[1]?.answer_text === 'Faux' ? currentAnswers[1]?.id : ''}">
                            <input type="text" name="answers[1][answer_text]" class="form-control" value="Faux" readonly>
                            <div class="input-group-text">
                                <input type="checkbox" name="answers[1][is_correct]" value="1" class="form-check-input mt-0" aria-label="Est correcte" ${currentAnswers[1]?.answer_text === 'Faux' && currentAnswers[1]?.is_correct ? 'checked' : ''}>
                                <span class="ms-2">Correcte</span>
                            </div>
                            <button type="button" class="btn btn-outline-danger remove-answer-btn" disabled>Supprimer</button>
                        </div>
                    `;
                    answersContainer.insertAdjacentHTML('beforeend', trueAnswer);
                    answersContainer.insertAdjacentHTML('beforeend', falseAnswer);
                    addAnswerBtn.style.display = 'none'; // Hide add button
                    answerIndex = 2; // Reset index
                } else {
                    addAnswerBtn.style.display = 'block'; // Show add button
                    // If switching from true/false, restore previous answers or ensure at least 2 generic answers
                    if (currentAnswers.length < 2 || (currentAnswers[0]?.answer_text === 'Vrai' && currentAnswers[1]?.answer_text === 'Faux')) {
                        answersContainer.innerHTML = ''; // Clear if it was true/false or too few
                        currentAnswers.forEach((answer, idx) => {
                            if (answer.answer_text !== 'Vrai' && answer.answer_text !== 'Faux') { // Only re-add non-true/false answers
                                answersContainer.insertAdjacentHTML('beforeend', `
                                    <div class="input-group mb-2 answer-item">
                                        <input type="hidden" name="answers[${idx}][id]" value="${answer.id}">
                                        <input type="text" name="answers[${idx}][answer_text]" class="form-control" placeholder="Texte de la réponse" value="${answer.answer_text}" required>
                                        <div class="input-group-text">
                                            <input type="checkbox" name="answers[${idx}][is_correct]" value="1" class="form-check-input mt-0" aria-label="Est correcte" ${answer.is_correct ? 'checked' : ''}>
                                            <span class="ms-2">Correcte</span>
                                        </div>
                                        <button type="button" class="btn btn-outline-danger remove-answer-btn">Supprimer</button>
                                    </div>
                                `);
                            }
                        });
                        // Ensure at least 2 answers
                        while (answersContainer.children.length < 2) {
                            answersContainer.insertAdjacentHTML('beforeend', `
                                <div class="input-group mb-2 answer-item">
                                    <input type="hidden" name="answers[${answersContainer.children.length}][id]" value="">
                                    <input type="text" name="answers[${answersContainer.children.length}][answer_text]" class="form-control" placeholder="Texte de la réponse" required>
                                    <div class="input-group-text">
                                        <input type="checkbox" name="answers[${answersContainer.children.length}][is_correct]" value="1" class="form-check-input mt-0" aria-label="Est correcte">
                                        <span class="ms-2">Correcte</span>
                                    </div>
                                    <button type="button" class="btn btn-outline-danger remove-answer-btn">Supprimer</button>
                                </div>
                            `);
                        }
                    }
                    // Re-enable remove buttons and text inputs
                    answersContainer.querySelectorAll('.remove-answer-btn').forEach(btn => btn.disabled = false);
                    answersContainer.querySelectorAll('input[type="text"]').forEach(input => input.readOnly = false);
                    answerIndex = answersContainer.children.length;
                }
            }

            questionTypeSelect.addEventListener('change', updateAnswersForQuestionType);
            updateAnswersForQuestionType(); // Initial call
        });
    </script>
    @endsection
    