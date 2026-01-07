$(document).ready(function () {
  $(".product-selector_block").click(function () {
    $(this)
      .closest(".product-selector_outer")
      .find(".product-selector_block")
      .removeClass("active"),
      $(this).addClass("active");
    var indexOpt = $(this).attr("data-index");
    $(".product_atc-refills").addClass("hided"),
      $('.product_atc-refills[data="' + indexOpt + '"]').removeClass("hided");
  }),
    $(".pp_var_autoship").click(function () {
      $(this).toggleClass("disabled"),
        $(".pp_var_autoship").hasClass("disabled")
          ? ($(".product_atc-footer-line").addClass("hided"),
            $('.product-selector_outer[data="sub"]').removeClass(
              "active_block"
            ),
            $('.product-selector_outer[data="otp"]').addClass("active_block"))
          : ($('.product-selector_outer[data="sub"]').addClass("active_block"),
            $('.product-selector_outer[data="otp"]').removeClass(
              "active_block"
            ),
            $(".product_atc-footer-line").removeClass("hided"));
    })
});
