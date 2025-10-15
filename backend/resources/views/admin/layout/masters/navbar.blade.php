<header id="page-topbar">
    <div class="navbar-header">
        <div class="d-flex">
            <!-- LOGO -->
            <div class="navbar-brand-box">
                <a href="{{ route('admin.dashboard') }}" class="logo logo-dark">
                    <span class="logo-sm">
                        <img src="{{ asset('admin-assets/images/logoicf.png') }}" alt="Logo" height="22">
                    </span>
                    <span class="logo-lg">
                        <img src="{{ asset('admin-assets/images/logoicf.png') }}" alt="Logo" height="20">
                    </span>
                </a>
            </div>

            <button type="button" class="btn btn-sm px-3 font-size-16 header-item waves-effect vertical-menu-btn">
                <i class="fa fa-fw fa-bars"></i>
            </button>

            <div class="d-none d-sm-block ms-3">
                <h4 class="text-primary mb-0">Panneau d'administration</h4>
            </div>


        </div>

        <div class="d-flex align-items-center">

            <!-- Plein écran -->
            <div class="dropdown d-none d-lg-inline-block ms-1">
                <button class="btn header-item noti-icon waves-effect" data-bs-toggle="fullscreen">
                    <i class="uil-minus-path"></i>
                </button>
            </div>

            <!-- Notifications -->
            <!-- <div class="dropdown d-inline-block">
                <button class="btn header-item noti-icon waves-effect" data-bs-toggle="dropdown">
                    <i class="uil-bell"></i>
                    <span class="badge bg-danger rounded-pill">3</span>
                </button>
                <div class="dropdown-menu dropdown-menu-lg dropdown-menu-end p-0">
                     Liste des notifications -->
                    <!-- <div class="p-3 border-bottom">
                        <h5 class="m-0 font-size-16">Notifications</h5>
                    </div>
                    <div style="max-height: 230px; overflow-y: auto;"> -->
                        <!-- Exemple -->
                        <!-- <a href="#" class="text-dark notification-item">
                            <div class="d-flex">
                                <div class="flex-shrink-0 me-3">
                                    <div class="avatar-xs bg-primary rounded-circle text-white text-center">
                                        <i class="uil-shopping-basket"></i>
                                    </div>
                                </div>
                                <div class="flex-grow-1">
                                    <h6 class="mb-1">Nouvelle commande reçue</h6>
                                    <small class="text-muted">Il y a 5 min</small>
                                </div>
                            </div>
                        </a>
                    </div>
                    <div class="p-2 border-top text-center">
                        <a href="#" class="btn btn-sm btn-link">Voir toutes les notifications</a>
                    </div>
                </div>
            </div> -->

            <!-- Utilisateur connecté -->
            <div class="dropdown d-inline-block">
                <button class="btn header-item waves-effect" data-bs-toggle="dropdown">
                    <img class="rounded-circle header-profile-user" src="{{ Auth::user()->photo ? asset('storage/' . Auth::user()->photo) : asset('assets/images/users/default-avatar.jpg') }}" alt="Avatar">
                    <span class="d-none d-xl-inline-block ms-1 fw-medium font-size-15">
                        {{ Auth::user()->name }}
                    </span>
                    <i class="uil-angle-down d-none d-xl-inline-block font-size-15"></i>
                </button>
                <div class="dropdown-menu dropdown-menu-end">
                    <a class="dropdown-item" href="{{route('admin.profile')}}"><i class="uil uil-user-circle me-1"></i> Mon profil</a>
                    <a class="dropdown-item" href="#"><i class="uil uil-cog me-1"></i> Paramètres</a>
                    <div class="dropdown-divider"></div>
                    <form action="{{ route('admin.logout') }}" method="GET">
                        @csrf
                        <button type="submit" class="dropdown-item text-danger"><i class="uil uil-sign-out-alt me-1"></i> Déconnexion</button>
                    </form>
                </div>
            </div>
        </div>
    </div>
</header>
