$(document).ready(function () {
  $(".card__slider").each(function () {
    const $slider = $(this);
    const $wrapper = $slider.closest(".card__slider-wrapper");

    const imageSources = $slider
      .find("img")
      .map(function () {
        return $(this).attr("src");
      })
      .get();
    $slider.data("images", imageSources);

    $slider.slick({
      infinite: true,
      arrows: true,
      prevArrow:
        '<button type="button" class="card__slider-prev-button"></button>',
      nextArrow:
        '<button type="button" class="card__slider-next-button"></button>',
      dots: true,
      appendDots: $wrapper.find(".card__slider-pagination"),
      dotsClass: "slick-dots card__slider-dots",
      autoplay: false,
      responsive: [
        {
          breakpoint: 768,
          settings: {
            arrows: false,
            autoplay: 3000,
          },
        },
      ],
    });
  });

  $(".card__zoom-button").on("click", function (e) {
    e.preventDefault();

    const $wrapper = $(this).closest(".card__slider-wrapper");
    const $slider = $wrapper.find(".card__slider");
    const images = $slider.data("images");

    if (!images || !images.length) return;

    const currentIndex = $slider.slick("slickCurrentSlide") || 0;

    const fancyImages = images.map((src) => ({ src }));

    $.fancybox.open(fancyImages, {
      loop: true,
      index: currentIndex,
      buttons: ["slideShow", "fullScreen", "thumbs", "close"],
    });
  });
});
