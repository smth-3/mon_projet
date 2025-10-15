
    <head>

        {{-- @@include("partials/title-meta.html", {"title": "Recover Password"}) --}}

    <meta charset="utf-8" />
     <title>recoverpwd | Minible - Admin & Dashboard Template</title>
     <meta name="viewport" content="width=device-width, initial-scale=1.0">
     <meta content="Premium Multipurpose Admin & Dashboard Template" name="description" />
     <meta content="Themesbrand" name="author" />
     <!-- App favicon -->
     <link rel="shortcut icon" href="assets/images/favicon.ico">

        <link href="{{ asset('admin-assets/css/bootstrap.min.css')}}" id="bootstrap-style" rel="stylesheet" type="text/css" />
        <!-- Icons Css -->
        <link href="{{ asset('admin-assets/css/icons.min.css')}}" rel="stylesheet" type="text/css" />
        <!-- App Css-->
        <link href="{{ asset('admin-assets/css/app.min.css')}}" id="app-style" rel="stylesheet" type="text/css" />

    </head>

    <body class="authentication-bg">
        <div class="account-pages my-5  pt-sm-5">
            <div class="container">
                <div class="row justify-content-center">

                    <div class="col-md-8 col-lg-6 col-xl-5">
                        <div>

                            <a href="index.html" class="mb-5 d-block auth-logo">
                                <img src="assets/images/logo-dark.png" alt="" height="22" class="logo logo-dark">
                                <img src="assets/images/logo-light.png" alt="" height="22" class="logo logo-light">
                            </a>
                            <div class="card">


                            @yield('content')


                            <div class="mt-5 text-center">
                                <p>© <script>document.write(new Date().getFullYear())</script> Minible. Crafted with <i class="mdi mdi-heart text-danger"></i> by Themesbrand</p>
                            </div>
                        </div>
                    </div>
                </div>
                <!-- end row -->
            </div>
            <!-- end container -->
        </div>

        {{-- @@include("partials/vendor-scripts.html") --}}


        <script src="{{ asset('admin-assets/libs/jquery/jquery.min.js')}}"></script>
        <script src="{{ asset('admin-assets/libs/bootstrap/js/bootstrap.bundle.min.js')}}"></script>
        <script src="{{ asset('admin-assets/libs/metismenu/metisMenu.min.js')}}"></script>
        <script src="{{ asset('admin-assets/libs/simplebar/simplebar.min.js')}}"></script>
        <script src="{{ asset('admin-assets/libs/node-waves/waves.min.js')}}"></script>
        <script src="{{ asset('admin-assets/libs/waypoints/lib/jquery.waypoints.min.js')}}"></script>
        <script src="{{ asset('admin-assets/libs/jquery.counterup/jquery.counterup.min.js')}}"></script>


        <!-- App js -->
        <!-- <script src="assets/js/app.js"></script> -->

    </body>
</html>
