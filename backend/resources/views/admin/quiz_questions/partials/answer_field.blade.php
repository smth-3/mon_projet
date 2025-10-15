<div class="input-group mb-2 answer-item">
    <input type="text" name="answers[{{ $index }}][answer_text]" class="form-control" placeholder="Texte de la réponse" value="{{ $answer['answer_text'] ?? '' }}" required>
    <div class="input-group-text">
        <input type="checkbox"
       name="answers[{{ $index }}][is_correct]"
       value="1"
       class="form-check-input mt-0 correct-answer"
       data-index="{{ $index }}"
       {{ !empty($answer['is_correct']) ? 'checked' : '' }}
       aria-label="Est correcte">
    <span class="ms-2">Correcte</span>
    </div>
    <button type="button" class="btn btn-outline-danger remove-answer-btn">Supprimer</button>
</div>
