@extends('admin.masters-connexion')
@section('title', 'Mot de passe oublié - ICARE FORMATIONS')

@section('content')

<div class="card-body p-4">
    <div class="text-center mt-2">
        <img src="{{ asset('admin-assets/images/logoicf.png') }}" alt="ICARE FORMATIONS" style="height: 80px; margin-bottom: 20px;">
        <h5 class="text-primary">Réinitialisation du mot de passe</h5>
        <p class="text-muted">Système de récupération d'accès ICARE e-Learning</p>
    </div>
    
    <div class="p-2 mt-4">
        <div class="alert alert-info text-center mb-4" role="alert">
            <i class="mdi mdi-information-outline me-2"></i>
            Entrez votre email professionnel pour recevoir les instructions de réinitialisation
        </div>
        
        <form action="{{ route('PostForgotPassword') }}" method="POST">
            @csrf
            
            <div class="mb-3">
                <label class="form-label" for="email">Email professionnel</label>
                <input type="email" class="form-control @error('email') is-invalid @enderror" 
                       id="email" name="email" placeholder="votre@email.pro" required>
                @error('email')
                    <div class="invalid-feedback">{{ $message }}</div>
                @enderror
            </div>

            <div class="mt-3 text-end">
                <button class="btn btn-primary w-sm waves-effect waves-light" type="submit">
                    <i class="mdi mdi-email-send-outline me-1"></i> Envoyer les instructions
                </button>
            </div>
        </form>

        @if (session('status'))
            <div class="alert alert-success mt-3">
                <i class="mdi mdi-check-circle-outline me-2"></i>
                {{ session('status') }}
            </div>
        @endif

        <div class="mt-4 text-center">
            <p class="mb-0">Vous vous souvenez de votre mot de passe ? 
                <a href="{{ route('admin.login') }}" class="fw-medium text-primary">Se connecter</a>
            </p>
        </div>
    </div>
</div>

<style>
    .card-body {
        background-color: #f8f9fa;
        border-radius: 10px;
        box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
        max-width: 500px;
        margin: 0 auto;
    }
    .text-primary {
        color: #0056b3 !important;
    }
    .btn-primary {
        background-color: #0056b3;
        border-color: #0056b3;
    }
    .alert-info {
        background-color: #e1f0ff;
        border-color: #b8d9ff;
        color: #004085;
    }
</style>

@endsection