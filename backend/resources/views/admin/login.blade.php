@extends('admin.masters-connexion')
@section('title', 'Connexion - ICARE FORMATIONS')

@section('content')

<div class="card-body p-4">
    <div class="text-center mt-2">
        <img src="{{ asset('admin-assets/images/logoicf.png') }}" alt="ICARE FORMATIONS" style="height: 80px; margin-bottom: 20px;">
        <h5 class="text-primary">Bienvenue sur ICARE e-Learning !</h5>
        <p class="text-muted">Connectez-vous pour accéder à votre espace de formation.</p>
    </div>
    <div class="p-2 mt-4">
        <form action="{{ route('PostLogin') }}" method="POST">

            @csrf
            <div class="mb-3">
                <label class="form-label" for="email">Email professionnel</label>
                <input type="email" class="form-control" id="email" name="email" placeholder="votre@email.pro" required>
                @error('email')
                    <span class="text-danger">{{ $message }}</span>
                @enderror
            </div>

            <div class="mb-3">
                <div class="float-end">
                    <a href="{{ route('admin.forgot_password') }}" class="text-muted">Mot de passe oublié ?</a>
                </div>
                <label class="form-label" for="password">Mot de passe</label>
                <input type="password" class="form-control" id="password" name="password" placeholder="Votre mot de passe" required>
                @error('password')
                    <span class="text-danger">{{ $message }}</span>
                @enderror
            </div>

            <div class="form-check">
                <input type="checkbox" class="form-check-input" id="auth-remember-check" name="remember">
                <label class="form-check-label" for="auth-remember-check">Se souvenir de moi</label>
            </div>

            <div class="mt-3 text-end">
                <button class="btn btn-primary w-sm waves-effect waves-light" type="submit">
                    <i class="mdi mdi-login me-1"></i> Se connecter
                </button>
            </div>

            @if(session('msg_error'))
                <div class="alert alert-danger mt-3">
                    {{ session('msg_error') }}
                </div>
            @endif
        </form>

        <div class="mt-4 text-center">
            <p class="mb-0">Nouveau sur ICARE e-Learning ? <a href="#" class="fw-medium text-primary">Contactez l'administration</a> pour obtenir un accès.</p>
        </div>
    </div>
</div>

<style>
    .card-body {
        background-color: #f8f9fa;
        border-radius: 10px;
        box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
    }
    .text-primary {
        color: #0056b3 !important; /* Couleur bleue aviation */
    }
    .btn-primary {
        background-color: #0056b3;
        border-color: #0056b3;
    }
</style>

@endsection