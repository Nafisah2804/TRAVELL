$(document).ready(function () {
  var tombolMenu = $(".tombol-menu");
  var menu = $("nav .menu ul");

  // fungsi klik tombol hamburger
  tombolMenu.click(function (e) {
    e.preventDefault();
    menu.toggleClass("aktif");
  });

  // otomatis menutup menu jika salah satu link diklik (untuk mobile)
  $("nav .menu ul li a").click(function () {
    if ($(window).width() < 990) {
      menu.removeClass("aktif");
    }
  });

  // ubah tampilan menu saat lebar layar berubah
  $(window).resize(function () {
    if ($(window).width() > 989) {
      menu.removeAttr("style").removeClass("aktif");
    }
  });

  // efek scroll ubah warna navbar
  $(window).scroll(function () {
    var scroll_pos = $(this).scrollTop();
    if (scroll_pos > 0) {
      $("nav").addClass("putih");
      $("nav img.hitam").show();
      $("nav img.putih").hide();
    } else {
      $("nav").removeClass("putih");
      $("nav img.hitam").hide();
      $("nav img.putih").show();
    }
  });
});
