@include('admin.layout.masters.header')
@include('admin.layout.masters.navbar')
@include('admin.layout.masters.menu')

  <!-- Content Wrapper. Contains page content -->
  <div class="content-wrapper">
  	@yield('content')
  </div>
  <!-- /.content-wrapper -->

@include('admin.layout.masters.footer')
@include('admin.layout.masters.link_footer')

