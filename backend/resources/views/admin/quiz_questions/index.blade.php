    @extends('admin.layout.app')
    @section('title', 'Liste des Questions de Quiz')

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
                            <div class="card-header d-flex justify-content-between align-items-center">
                                <h3 class="card-title">Liste des Questions de Quiz</h3>
                                <a href="{{ route('admin.quiz_questions.create') }}" class="btn btn-secondary">
                                    <i class="fas fa-plus"></i> Ajouter une question
                                </a>
                            </div>
                            <div class="card-body">
                                <p class="card-title-desc">
                                    Cette section affiche toutes les questions de quiz enregistrées sur la plateforme.
                                </p>
                                
                                @if($quizQuestions->isNotEmpty())
                                <table id="datatable-buttons" class="table table-striped table-bordered dt-responsive nowrap" style="width: 100%;">
                                    <thead>
                                        <tr>
                                            <th>ID</th>
                                            <th>Question</th>
                                            <th>Type</th>
                                            <th>Leçon</th>
                                            <th>Section</th>
                                            <th>Cours</th>
                                            <th>Ordre</th>
                                            <th>Actions</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        @foreach($quizQuestions as $question)
                                        <tr>
                                            <td>{{ $question->id }}</td>
                                            <td>{{ Str::limit($question->question_text, 50) }}</td>
                                            <td>{{ ucfirst(str_replace('_', ' ', $question->question_type)) }}</td>
                                            <td>{{ $question->lesson->title ?? 'Leçon Supprimée' }}</td>
                                            <td>{{ $question->lesson->section->title ?? 'Section Supprimée' }}</td>
                                            <td>{{ $question->lesson->section->course->title ?? 'Cours Supprimé' }}</td>
                                            <td>{{ $question->order_index }}</td>
                                            <td>
                                                <a href="{{route('admin.quiz_questions.edit', $question->id)}}" class="btn btn-warning btn-sm">Modifier</a>
                                                <a href="#" class="btn btn-danger btn-sm" data-bs-toggle="modal" data-bs-target="#deleteQuizQuestionModal" data-id="{{ $question->id }}">Supprimer</a>
                                            </td>
                                        </tr>
                                        @endforeach
                                    </tbody>
                                </table>
                                @else
                                    <div class="alert alert-info">Aucune question de quiz trouvée.</div>
                                @endif
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>

    <!-- Delete Quiz Question Modal -->
    <div class="modal fade" id="deleteQuizQuestionModal" tabindex="-1" aria-labelledby="deleteQuizQuestionModalLabel" aria-hidden="true">
        <div class="modal-dialog">
            <div class="modal-content">
                <div class="modal-header bg-light">
                    <h5 class="modal-title text-danger fw-bold" id="deleteQuizQuestionModalLabel">
                        <i class="bi bi-exclamation-triangle-fill me-2"></i>
                        Suppression d'une question de quiz
                    </h5>
                    <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
                </div>
                <div class="modal-body py-4">
                    <form action="{{route('admin.quiz_questions.delete')}}" method="POST" id="deleteQuizQuestionForm">
                        @csrf
                        <input type="hidden" name="del_id" id="quiz_question_del_id">
                        <div class="text-center">
                            <div class="mb-3">
                                <i class="fas fa-question-circle fa-4x text-danger"></i>
                            </div>
                            <h6 class="fw-bold mb-2">Voulez-vous supprimer cette question de quiz ?</h6>
                            <p class="text-muted small">Cette action supprimera également toutes les réponses associées à cette question. Cette action ne peut pas être annulée.</p>
                        </div>
                    </form>
                </div>
                <div class="modal-footer">
                    <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Annuler</button>
                    <button type="submit" form="deleteQuizQuestionForm" class="btn btn-danger">Supprimer</button>
                </div>
            </div>
        </div>
    </div>

    <script>
        document.addEventListener('DOMContentLoaded', function () {
            var deleteQuizQuestionModal = document.getElementById('deleteQuizQuestionModal');
            deleteQuizQuestionModal.addEventListener('show.bs.modal', function (event) {
                var button = event.relatedTarget; // Button that triggered the modal
                var questionId = button.getAttribute('data-id'); // Extract info from data-id attribute
                var modalInput = deleteQuizQuestionModal.querySelector('#quiz_question_del_id');
                modalInput.value = questionId;
            });
        });
    </script>
    @endsection
    