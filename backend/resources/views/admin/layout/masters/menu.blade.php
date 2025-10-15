<div class="vertical-menu">

    <div class="navbar-brand-box">
        <a href="{{ route('admin.dashboard') }}" class="logo logo-dark">
            <span class="logo-sm">
                <img src="{{asset('admin-assets/images/logoicf.png')}}" alt="" height="25">
            </span>
            <span class="logo-lg">
                <img src="{{asset('admin-assets/images/logoicf.png')}}" alt="" height="60">
            </span>
        </a>
    </div>

    <button type="button" class="btn btn-sm px-3 font-size-16 header-item waves-effect vertical-menu-btn">
        <i class="fa fa-fw fa-bars"></i>
    </button>

    <div data-simplebar class="sidebar-menu-scroll">

        <div id="sidebar-menu">
            <ul class="metismenu list-unstyled" id="side-menu">

                <li class="menu-title">Navigation</li>

                <li>
                    <a href="{{ route('admin.dashboard') }}" class="waves-effect">
                        <i class="uil-home-alt"></i>
                        <span>Tableau de bord</span>
                    </a>
                </li>

                <li class="menu-title">Gestion des Utilisateurs</li>

                <li>
                    <a href="javascript:void(0);" class="has-arrow waves-effect">
                        <i class="uil-user"></i>
                        <span>Utilisateurs</span>
                    </a>
                    <ul class="sub-menu" aria-expanded="false">
                        <li><a href="{{route('admin.users')}}">Tous les utilisateurs</a></li>
                        <li><a href="{{route('admin.users.create')}}">Ajouter un utilisateur</a></li>
                        <li><a href="">Rôles & Permissions</a></li>
                    </ul>
                </li>
                <li>
                    <a href="{{ route('admin.instructeurs') }}" class="waves-effect">
                        <i class="uil-graduation-cap"></i>
                        <span>Instructeurs</span>
                    </a>
                </li>
                <li>
                    <a href="{{ route('admin.etudiants.index') }}" class="waves-effect">
                        <i class="uil-users-alt"></i>
                        <span>Étudiants</span>
                    </a>
                </li>


                <li class="menu-title">Contenu Pédagogique</li>

                <li>
                    <a href="javascript:void(0);" class="has-arrow waves-effect">
                        <i class="uil-book-reader"></i>
                        <span>Cours</span>
                    </a>
                    <ul class="sub-menu" aria-expanded="false">
                        <li><a href="{{ route('admin.cours') }}">Tous les cours</a></li>
                        <li><a href="{{ route('admin.CoursCreate') }}">Ajouter un cours</a></li>
                        {{-- Correction de la route pour les catégories --}}
                        <li><a href="{{ route('admin.categories-cours') }}">Catégories de cours</a></li> 
                        <li><a href="#">Avis sur les cours</a></li> 
                    </ul>
                </li>

                <li>
                    <a href="javascript:void(0);" class="has-arrow waves-effect">
                        <i class="uil-books"></i> 
                        <span>Sections de cours</span> 
                    </a>
                    <ul class="sub-menu" aria-expanded="false">
                        <li><a href="{{ route('admin.sections') }}">Toutes les sections</a></li>
                        <li><a href="{{ route('admin.sections.create') }}">Ajouter une section</a></li>
                    </ul>
                </li>

                <li>
                    <a href="javascript:void(0);" class="has-arrow waves-effect">
                        <i class="uil-file-alt"></i>
                        <span>Leçons</span>
                    </a>
                    <ul class="sub-menu" aria-expanded="false">
                        <li><a href="{{ route('admin.lessons') }}">Toutes les leçons</a></li>
                        <li><a href="{{ route('admin.lessons.create') }}">Ajouter une leçon</a></li>
                    </ul>
                </li>

                {{-- Nouvelle entrée pour les Quiz --}}
                <li>
                    <a href="javascript:void(0);" class="has-arrow waves-effect">
                        <i class="uil-question-circle"></i> {{-- Icône pour les quiz --}}
                        <span>Quiz & Évaluations</span>
                    </a>
                    <ul class="sub-menu" aria-expanded="false">
                        <li><a href="{{ route('admin.quizze') }}">Toutes les questions</a></li>
                        <li><a href="{{ route('admin.quiz_questions.create') }}">Ajouter une question</a></li>
                    </ul>
                </li>

                <li>
                    <a href="sessions.html" class="waves-effect">
                        <i class="uil-schedule"></i>
                        <span>Sessions de formation</span>
                    </a>
                </li>


                <li class="menu-title">Suivi & Évaluation</li>

                <li>
                    <a href="certificates.html" class="waves-effect">
                        <i class="uil-award"></i>
                        <span>Certificats</span>
                    </a>
                </li>

                <li>
                    <a href="statistics.html" class="waves-effect">
                        <i class="uil-chart-line"></i>
                        <span>Statistiques & Rapports</span>
                    </a>
                </li>

                <li class="menu-title">Communication & Support</li>

                <li>
                    <a href="messages.html" class="waves-effect">
                        <i class="uil-envelope"></i>
                        <span>Messagerie Interne</span>
                    </a>
                </li>
                <li>
                    <a href="support-tickets.html" class="waves-effect">
                        <i class="uil-question-circle"></i>
                        <span>Tickets de Support</span>
                    </a>
                </li>


                <li class="menu-title">Paramètres Généraux</li>

                <li>
                    <a href="settings.html" class="waves-effect">
                        <i class="uil-cog"></i>
                        <span>Paramètres du site</span>
                    </a>
                </li>

                <li>
                    <a href="{{route('admin.profile')}}" class="waves-effect">
                        <i class="uil-user-circle"></i>
                        <span>Mon profil Admin</span>
                    </a>
                </li>

                <li>
                    <a href="{{route('admin.logout')}}" class="waves-effect">
                        <i class="uil-sign-out-alt"></i>
                        <span>Déconnexion</span>
                    </a>
                </li>

            </ul>
        </div>
    </div>
</div>
