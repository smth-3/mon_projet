 @extends('admin.masterpwd')
@section('title', 'Tableau De Bord')

{{-- @@include("partials/main.html") --}}
@section('content')


     <div class="card-body p-4">
    <div class="text-center mt-2">
        <h5 class="text-primary">Reset Password</h5>
        <p class="text-muted">Reset Password with Minible.</p>
    </div>
    <div class="p-2 mt-4">
    <div class="alert alert-success text-center mb-4" role="alert">
        Enter your Email and instructions will be sent to you!
    </div>
    <form action="index.html">

                                            <div class="mb-3">
                                                <label class="form-label" for="useremail">Email</label>
                                                <input type="email" class="form-control" id="useremail" placeholder="Enter email">
                                            </div>

                                            <div class="mt-3 text-end">
                                                <button class="btn btn-primary w-sm waves-effect waves-light" type="submit">Reset</button>
                                            </div>


                                            <div class="mt-4 text-center">
                                                <p class="mb-0">Remember It ? <a href="auth-login.html" class="fw-medium text-primary"> Signin </a></p>
                                            </div>
                                             {{ csrf_field() }}
    </form>


    </div>
    </div>

                            <!-- end card -->


