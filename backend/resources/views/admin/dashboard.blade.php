@extends('admin.layout.app')
@section('title', 'Tableau De Bord')

@section('content')

<div class="main-content">

    <div class="page-content">
        <div class="container-fluid">

            <!-- start page title -->
            <div class="row">
                <div class="col-12">
                    <div class="page-title-box d-flex align-items-center justify-content-between">
                        <h4 class="mb-0">Tableau de bord</h4>

                        <div class="page-title-right">
                            <ol class="breadcrumb m-0">
                                <li class="breadcrumb-item"><a href="javascript: void(0);">ICARE Admin</a></li>
                                <li class="breadcrumb-item active">Tableau de bord</li>
                            </ol>
                        </div>
                    </div>
                </div>
            </div>
            <!-- end page title -->

            <div class="row">
                {{-- Carte 1: Cours Actifs --}}
                <div class="col-md-6 col-xl-3">
                    <div class="card">
                        <div class="card-body">
                            <div class="float-end mt-2">
                                <div id="trainings-chart" data-colors='["--bs-primary"]'></div>
                            </div>
                            <div>
                                <h4 class="mb-1 mt-1"><span data-plugin="counterup">{{ $publishedCourses }}</span></h4>
                                <p class="text-muted mb-0">Cours Publiés</p>
                            </div>
                            <p class="text-muted mt-3 mb-0">
                                <span class="text-info me-1"><i class="mdi mdi-book-open-variant me-1"></i>Total: {{ $totalCourses }}</span>
                                {{-- Vous pouvez ajouter une logique de pourcentage si vous avez des données historiques --}}
                            </p>
                        </div>
                    </div>
                </div>

                {{-- Carte 2: Sections de Cours --}}
                <div class="col-md-6 col-xl-3">
                    <div class="card">
                        <div class="card-body">
                            <div class="float-end mt-2">
                                <div id="sections-chart" data-colors='["--bs-success"]'></div>
                            </div>
                            <div>
                                <h4 class="mb-1 mt-1"><span data-plugin="counterup">{{ $totalSections }}</span></h4>
                                <p class="text-muted mb-0">Sections de Cours</p>
                            </div>
                            <p class="text-muted mt-3 mb-0">
                                <span class="text-success me-1"><i class="mdi mdi-folder-open me-1"></i>Organisé</span>
                                {{-- Vous pouvez ajouter une logique de pourcentage --}}
                            </p>
                        </div>
                    </div>
                </div>

                {{-- Carte 3: Leçons --}}
                <div class="col-md-6 col-xl-3">
                    <div class="card">
                        <div class="card-body">
                            <div class="float-end mt-2">
                                <div id="lessons-chart" data-colors='["--bs-info"]'></div>
                            </div>
                            <div>
                                <h4 class="mb-1 mt-1"><span data-plugin="counterup">{{ $totalLessons }}</span></h4>
                                <p class="text-muted mb-0">Leçons</p>
                            </div>
                            <p class="text-muted mt-3 mb-0">
                                <span class="text-primary me-1"><i class="mdi mdi-file-document-box-outline me-1"></i>Contenu riche</span>
                                {{-- Vous pouvez ajouter une logique de pourcentage --}}
                            </p>
                        </div>
                    </div>
                </div>

                {{-- Carte 4: Questions de Quiz --}}
                <div class="col-md-6 col-xl-3">
                    <div class="card">
                        <div class="card-body">
                            <div class="float-end mt-2">
                                <div id="quiz-chart" data-colors='["--bs-warning"]'></div>
                            </div>
                            <div>
                                <h4 class="mb-1 mt-1"><span data-plugin="counterup">{{ $totalQuizQuestions }}</span></h4>
                                <p class="text-muted mb-0">Questions de Quiz</p>
                            </div>
                            <p class="text-muted mt-3 mb-0">
                                <span class="text-warning me-1"><i class="mdi mdi-help-circle-outline me-1"></i>Évaluations</span>
                                {{-- Vous pouvez ajouter une logique de pourcentage --}}
                            </p>
                        </div>
                    </div>
                </div>
            </div>
            <!-- end row -->

            <div class="row">
                {{-- Carte 5: Total Utilisateurs --}}
                <div class="col-md-6 col-xl-3">
                    <div class="card">
                        <div class="card-body">
                            <div class="float-end mt-2">
                                <i class="uil-users-alt text-primary font-size-24"></i>
                            </div>
                            <div>
                                <h4 class="mb-1 mt-1"><span data-plugin="counterup">{{ $totalUsers }}</span></h4>
                                <p class="text-muted mb-0">Total Utilisateurs</p>
                            </div>
                            <p class="text-muted mt-3 mb-0">
                                <span class="text-muted me-1">Tous les rôles</span>
                            </p>
                        </div>
                    </div>
                </div>

                {{-- Carte 6: Total Instructeurs --}}
                <div class="col-md-6 col-xl-3">
                    <div class="card">
                        <div class="card-body">
                            <div class="float-end mt-2">
                                <i class="uil-graduation-cap text-success font-size-24"></i>
                            </div>
                            <div>
                                <h4 class="mb-1 mt-1"><span data-plugin="counterup">{{ $totalInstructors }}</span></h4>
                                <p class="text-muted mb-0">Total Instructeurs</p>
                            </div>
                            <p class="text-muted mt-3 mb-0">
                                <span class="text-muted me-1">Formateurs actifs</span>
                            </p>
                        </div>
                    </div>
                </div>

                {{-- Carte 7: Total Étudiants --}}
                <div class="col-md-6 col-xl-3">
                    <div class="card">
                        <div class="card-body">
                            <div class="float-end mt-2">
                                <i class="uil-user-graduate text-info font-size-24"></i>
                            </div>
                            <div>
                                <h4 class="mb-1 mt-1"><span data-plugin="counterup">{{ $totalStudents }}</span></h4>
                                <p class="text-muted mb-0">Total Étudiants</p>
                            </div>
                            <p class="text-muted mt-3 mb-0">
                                <span class="text-muted me-1">Apprenants inscrits</span>
                            </p>
                        </div>
                    </div>
                </div>

                {{-- Carte 8: Place pour une autre statistique pertinente, par exemple, Catégories --}}
                <div class="col-md-6 col-xl-3">
                    <div class="card">
                        <div class="card-body">
                            <div class="float-end mt-2">
                                <i class="uil-tag-alt text-warning font-size-24"></i>
                            </div>
                            <div>
                                <h4 class="mb-1 mt-1"><span data-plugin="counterup">{{ \App\Models\CategoryCourse::count() }}</span></h4>
                                <p class="text-muted mb-0">Catégories de Cours</p>
                            </div>
                            <p class="text-muted mt-3 mb-0">
                                <span class="text-muted me-1">Organisation</span>
                            </p>
                        </div>
                    </div>
                </div>
            </div>


            <div class="row">
                <!-- Section principale - Statistiques des formations -->
                <div class="col-xl-8">
                    <div class="card">
                        <div class="card-body">
                            <div class="float-end">
                                <div class="dropdown">
                                    <a class="dropdown-toggle text-reset" href="#" id="dropdownStats"
                                    data-bs-toggle="dropdown" aria-haspopup="true" aria-expanded="false">
                                        <span class="fw-semibold">Période :</span>
                                        <span class="text-muted">Annuel<i class="mdi mdi-chevron-down ms-1"></i></span>
                                    </a>
                                    <div class="dropdown-menu dropdown-menu-end" aria-labelledby="dropdownStats">
                                        <a class="dropdown-item" href="#">Hebdomadaire</a>
                                        <a class="dropdown-item" href="#">Mensuel</a>
                                        <a class="dropdown-item" href="#">Annuel</a>
                                    </div>
                                </div>
                            </div>
                            <h4 class="card-title mb-4">Statistiques des formations</h4>

                            <div class="mt-1">
                                <ul class="list-inline main-chart mb-0">
                                    <li class="list-inline-item chart-border-left me-0 border-0">
                                        <h3 class="text-primary"><span data-plugin="counterup">235</span>
                                            <span class="text-muted d-inline-block font-size-15 ms-3">Inscriptions</span></h3>
                                    </li>
                                    <li class="list-inline-item chart-border-left me-0">
                                        <h3><span data-plugin="counterup">48</span>
                                            <span class="text-muted d-inline-block font-size-15 ms-3">Sessions en cours</span></h3>
                                    </li>
                                    <li class="list-inline-item chart-border-left me-0">
                                        <h3><span data-plugin="counterup">12</span>
                                            <span class="text-muted d-inline-block font-size-15 ms-3">Formateurs actifs</span></h3>
                                    </li>
                                </ul>
                            </div>

                            <div class="mt-3">
                                <div id="formations-stats-chart"
                                    data-colors='["--bs-primary", "#dfe2e6", "--bs-warning"]'
                                    class="apex-charts" dir="ltr"></div>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- Section latérale - Répartition par catégorie -->
                <div class="col-xl-4">
                    <div class="card bg-primary">
                        <div class="card-body">
                            <div class="row align-items-center">
                                <div class="col-sm-8">
                                    <p class="text-white font-size-18">Boostez la visibilité de vos <b>Formations</b> !</p>
                                    <div class="mt-4">
                                        <a href="{{ route('admin.CoursCreate') }}" class="btn btn-success waves-effect waves-light">Ajouter une formation</a>
                                    </div>
                                </div>
                                <div class="col-sm-4">
                                    <div class="mt-4 mt-sm-0">
                                        <img src="{{ asset('admin-assets/images/education-analytics.svg') }}" class="img-fluid" alt="">
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <!-- Répartition des inscriptions par type -->
                    <div class="card">
                        <div class="card-body">
                            <div class="float-end">
                                <div class="dropdown">
                                    <a class="dropdown-toggle text-reset" href="#" id="dropdownType"
                                    data-bs-toggle="dropdown" aria-haspopup="true" aria-expanded="false">
                                        <span class="fw-semibold">Filtrer :</span>
                                        <span class="text-muted">Annuel<i class="mdi mdi-chevron-down ms-1"></i></span>
                                    </a>
                                    <div class="dropdown-menu dropdown-menu-end" aria-labelledby="dropdownType">
                                        <a class="dropdown-item" href="#">Mensuel</a>
                                        <a class="dropdown-item" href="#">Annuel</a>
                                        <a class="dropdown-item" href="#">Hebdomadaire</a>
                                    </div>
                                </div>
                            </div>

                            <h4 class="card-title mb-4">Inscriptions par catégorie</h4>

                            <div class="row align-items-center g-0 mt-3">
                                <div class="col-sm-5">
                                    <p class="text-truncate mt-1 mb-0"><i class="mdi mdi-circle-medium text-primary me-2"></i> Diplômantes</p>
                                </div>
                                <div class="col-sm-7">
                                    <div class="progress mt-1" style="height: 6px;">
                                        <div class="progress-bar bg-primary" style="width: 60%"></div>
                                    </div>
                                </div>
                            </div>

                            <div class="row align-items-center g-0 mt-3">
                                <div class="col-sm-5">
                                    <p class="text-truncate mt-1 mb-0"><i class="mdi mdi-circle-medium text-info me-2"></i> Qualifiantes</p>
                                </div>
                                <div class="col-sm-7">
                                    <div class="progress mt-1" style="height: 6px;">
                                        <div class="progress-bar bg-info" style="width: 30%"></div>
                                    </div>
                                </div>
                            </div>

                            <div class="row align-items-center g-0 mt-3">
                                <div class="col-sm-5">
                                    <p class="text-truncate mt-1 mb-0"><i class="mdi mdi-circle-medium text-success me-2"></i> Séminaires</p>
                                </div>
                                <div class="col-sm-7">
                                    <div class="progress mt-1" style="height: 6px;">
                                        <div class="progress-bar bg-success" style="width: 70%"></div>
                                    </div>
                                </div>
                            </div>

                            <div class="row align-items-center g-0 mt-3">
                                <div class="col-sm-5">
                                    <p class="text-truncate mt-1 mb-0"><i class="mdi mdi-circle-medium text-warning me-2"></i> Transversales</p>
                                </div>
                                <div class="col-sm-7">
                                    <div class="progress mt-1" style="height: 6px;">
                                        <div class="progress-bar bg-warning" style="width: 45%"></div>
                                    </div>
                                </div>
                            </div>

                        </div>
                    </div>
                </div>
            </div>
            <!-- end row -->


            <div class="row">

                <!-- Meilleurs Apprenants -->
                <div class="col-xl-4">
                    <div class="card">
                        <div class="card-body">
                            <div class="float-end">
                                <div class="dropdown">
                                    <a class=" dropdown-toggle" href="#" data-bs-toggle="dropdown">
                                        <span class="text-muted">Tous les niveaux <i class="mdi mdi-chevron-down ms-1"></i></span>
                                    </a>
                                    <div class="dropdown-menu dropdown-menu-end">
                                        <a class="dropdown-item" href="#">Débutant</a>
                                        <a class="dropdown-item" href="#">Intermédiaire</a>
                                        <a class="dropdown-item" href="#">Avancé</a>
                                    </div>
                                </div>
                            </div>
                            <h4 class="card-title mb-4">Top Apprenants</h4>

                            <div data-simplebar style="max-height: 339px;">
                                <div class="table-responsive">
                                    <table class="table table-borderless table-centered table-nowrap">
                                        <tbody>
                                            <tr>
                                                <td><img src="{{ asset('admin-assets/images/users/avatar-1.jpg') }}" class="avatar-xs rounded-circle" alt=""></td>
                                                <td>
                                                    <h6 class="font-size-15 mb-1 fw-normal">Awa Diabaté</h6>
                                                    <p class="text-muted font-size-13 mb-0"><i class="mdi mdi-book-open-variant"></i> Marketing Digital</p>
                                                </td>
                                                <td><span class="badge bg-success-subtle text-success font-size-12">Certifié</span></td>
                                                <td class="text-muted fw-semibold text-end"><i class="mdi mdi-chart-line text-success me-1"></i>95%</td>
                                            </tr>
                                            <tr>
                                                <td><img src="{{ asset('admin-assets/images/users/avatar-2.jpg') }}" class="avatar-xs rounded-circle" alt=""></td>
                                                <td>
                                                    <h6 class="font-size-15 mb-1 fw-normal">Koffi Yao</h6>
                                                    <p class="text-muted font-size-13 mb-0"><i class="mdi mdi-book-open-variant"></i> Comptabilité</p>
                                                </td>
                                                <td><span class="badge bg-info-subtle text-info font-size-12">En cours</span></td>
                                                <td class="text-muted fw-semibold text-end"><i class="mdi mdi-chart-line text-warning me-1"></i>78%</td>
                                            </tr>
                                            <tr>
                                                <td><img src="{{ asset('admin-assets/images/users/avatar-3.jpg') }}" class="avatar-xs rounded-circle" alt=""></td>
                                                <td>
                                                    <h6 class="font-size-15 mb-1 fw-normal">Fatou Traoré</h6>
                                                    <p class="text-muted font-size-13 mb-0"><i class="mdi mdi-book-open-variant"></i> Ressources Humaines</p>
                                                </td>
                                                <td><span class="badge bg-warning-subtle text-warning">À revoir</span></td>
                                                <td class="text-muted fw-semibold text-end"><i class="mdi mdi-chart-line text-danger me-1"></i>65%</td>
                                            </tr>
                                            {{-- Ajoute d'autres apprenants ici --}}
                                        </tbody>
                                    </table>
                                </div> <!-- end table-responsive -->
                            </div>
                        </div>
                    </div>
                </div>

                <!-- Activité récente -->
                <div class="col-xl-4">
                    <div class="card">
                        <div class="card-body">
                            <div class="float-end">
                                <div class="dropdown">
                                    <a class="dropdown-toggle" href="#" data-bs-toggle="dropdown">
                                        <span class="text-muted">Filtrer <i class="mdi mdi-chevron-down ms-1"></i></span>
                                    </a>
                                    <div class="dropdown-menu dropdown-menu-end">
                                        <a class="dropdown-item" href="#">Cours ajoutés</a>
                                        <a class="dropdown-item" href="#">Progressions</a>
                                    </div>
                                </div>
                            </div>
                            <h4 class="card-title mb-4">Activité Récente</h4>

                            <ol class="activity-feed mb-0 ps-2" data-simplebar style="max-height: 339px;">
                                <li class="feed-item">
                                    <div class="feed-item-list">
                                        <p class="text-muted mb-1 font-size-13">Aujourd'hui <small class="d-inline-block ms-1">10:30</small></p>
                                        <p class="mb-0">Awa Diabaté a terminé le module <span class="text-primary">"Stratégie digitale"</span></p>
                                    </div>
                                </li>
                                <li class="feed-item">
                                    <p class="text-muted mb-1 font-size-13">Hier <small class="d-inline-block ms-1">15:45</small></p>
                                    <p class="mb-0">Nouveau cours publié : <span class="text-primary">"Excel pour débutants"</span></p>
                                </li>
                                <li class="feed-item">
                                    <p class="text-muted mb-1 font-size-13">01 Juin <small class="d-inline-block ms-1">09:20</small></p>
                                    <p class="mb-0">Yao Koffi a commenté le cours <span class="text-primary">"Gestion de projet"</span></p>
                                </li>
                                {{-- Ajoute plus d'activités si besoin --}}
                            </ol>
                        </div>
                    </div>
                </div>

                <!-- Statistiques Plateforme -->
                <div class="col-xl-4">
                    <div class="card">
                        <div class="card-body">
                            <div class="float-end">
                                <div class="dropdown">
                                    <a class="dropdown-toggle" href="#" data-bs-toggle="dropdown">
                                        <span class="text-muted">Mensuel <i class="mdi mdi-chevron-down ms-1"></i></span>
                                    </a>
                                    <div class="dropdown-menu dropdown-menu-end">
                                        <a class="dropdown-item" href="#">Annuel</a>
                                        <a class="dropdown-item" href="#">Mensuel</a>
                                        <a class="dropdown-item" href="#">Hebdomadaire</a>
                                    </div>
                                </div>
                            </div>
                            <h4 class="card-title">Statistiques Plateforme</h4>

                            <div class="text-center">
                                <div class="avatar-sm mx-auto mb-4">
                                    <span class="avatar-title rounded-circle bg-success-subtle font-size-24">
                                        <i class="mdi mdi-school text-success"></i>
                                    </span>
                                </div>
                                <h5 class="mb-2">Sessions en ligne : <span class="text-muted">{{ $publishedCourses }} cours actifs</span></h5>
                                <p class="text-muted">La plateforme compte actuellement {{ $totalStudents }} apprenants inscrits et {{ $totalInstructors }} formateurs actifs.</p>
                                <a href="#" class="text-reset font-16">Voir les détails <i class="mdi mdi-chevron-right"></i></a>
                            </div>

                            <div class="row mt-4">
                                <div class="col-4 text-center">
                                    <h5 class="font-size-15">Formations</h5>
                                    <p class="text-muted mb-0">{{ $totalCourses }}</p>
                                </div>
                                <div class="col-4 text-center">
                                    <h5 class="font-size-15">Apprenants</h5>
                                    <p class="text-muted mb-0">{{ $totalStudents }}</p>
                                </div>
                                <div class="col-4 text-center">
                                    <h5 class="font-size-15">Instructeurs</h5>
                                    <p class="text-muted mb-0">{{ $totalInstructors }}</p>
                                </div>
                            </div>

                            <div class="mt-3 text-center">
                                <a href="#" class="text-primary font-size-14 fw-medium">Voir tous les rapports <i class="mdi mdi-chevron-right"></i></a>
                            </div>

                        </div>
                    </div>
                </div>

            </div>
            <!-- end row -->


            <div class="row">
                <div class="col-lg-12">
                    <div class="card">
                        <div class="card-body">
                            <h4 class="card-title mb-4">Dernières Inscriptions aux Formations</h4>
                            <div class="table-responsive">
                                <table class="table table-centered table-nowrap mb-0">
                                    <thead class="table-light">
                                        <tr>
                                            <th style="width: 20px;">
                                                <div class="form-check font-size-16">
                                                    <input type="checkbox" class="form-check-input" id="checkAll">
                                                    <label class="form-check-label" for="checkAll">&nbsp;</label>
                                                </div>
                                            </th>
                                            <th>Réf. Inscription</th>
                                            <th>Apprenant</th>
                                            <th>Formation</th>
                                            <th>Date</th>
                                            <th>Montant</th>
                                            <th>Statut</th>
                                            <th>Paiement</th>
                                            <th>Détails</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        <tr>
                                            <td>
                                                <div class="form-check font-size-16">
                                                    <input type="checkbox" class="form-check-input" id="check1">
                                                    <label class="form-check-label" for="check1">&nbsp;</label>
                                                </div>
                                            </td>
                                            <td><a href="#" class="text-body fw-bold">#ICR00125</a></td>
                                            <td>Awa Traoré</td>
                                            <td>Initiation à la Météo Aéronautique</td>
                                            <td>03 Juin 2025</td>
                                            <td>120 000 FCFA</td>
                                            <td><span class="badge rounded-pill bg-success-subtle text-success">Payé</span></td>
                                            <td><i class="fas fa-credit-card me-1"></i> Carte</td>
                                            <td><button class="btn btn-primary btn-sm btn-rounded">Voir</button></td>
                                        </tr>

                                        <tr>
                                            <td>
                                                <div class="form-check font-size-16">
                                                    <input type="checkbox" class="form-check-input" id="check2">
                                                    <label class="form-check-label" for="check2">&nbsp;</label>
                                                </div>
                                            </td>
                                            <td><a href="#" class="text-body fw-bold">#ICR00126</a></td>
                                            <td>Mahamadou Diabaté</td>
                                            <td>Gestion de la Sécurité en Piste</td>
                                            <td>02 Juin 2025</td>
                                            <td>85 000 FCFA</td>
                                            <td><span class="badge rounded-pill bg-warning-subtle text-warning">En attente</span></td>
                                            <td><i class="fas fa-mobile-alt me-1"></i> Mobile Money</td>
                                            <td><button class="btn btn-primary btn-sm btn-rounded">Voir</button></td>
                                        </tr>

                                        <tr>
                                            <td>
                                                <div class="form-check font-size-16">
                                                    <input type="checkbox" class="form-check-input" id="check3">
                                                    <label class="form-check-label" for="check3">&nbsp;</label>
                                                </div>
                                            </td>
                                            <td><a href="#" class="text-body fw-bold">#ICR00127</a></td>
                                            <td>Yasmine Koné</td>
                                            <td>Certification IATA - Fret Aérien</td>
                                            <td>01 Juin 2025</td>
                                            <td>240 000 FCFA</td>
                                            <td><span class="badge rounded-pill bg-danger-subtle text-danger">Remboursé</span></td>
                                            <td><i class="fab fa-cc-paypal me-1"></i> Paypal</td>
                                            <td><button class="btn btn-primary btn-sm btn-rounded">Voir</button></td>
                                        </tr>
                                    </tbody>
                                </table>
                            </div> <!-- end table-responsive -->
                        </div>
                    </div>
                </div>
            </div>

        </div> <!-- container-fluid -->
    </div>
    <!-- End Page-content -->

</div>
@endsection
