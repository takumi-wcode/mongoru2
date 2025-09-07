import Swiper from "swiper";
import { Autoplay, Pagination } from "swiper/modules";

let tourCardSwiper = null;
let voiceSwiper = null;

function fvSwiper() {
  const fvSwiper = new Swiper(".p-fv__swiper", {
    modules: [Autoplay],
    speed: 1000,
    effect: "slide",
    allowTouchMove: true,
    loop: true,
    autoplay: {
      delay: 5000,
      stopOnLastSlide: false,
      disableOnInteraction: true,
      reverseDirection: false,
    },
    slidesPerView: 1,
  });
}

function initTourCardSwiper() {
  if (window.innerWidth < 768) {
    // 768px未満 → Swiperを初期化
    if (!tourCardSwiper) {
      tourCardSwiper = new Swiper(".p-tour__card__swiper", {
        modules: [Pagination],
        speed: 1000,
        effect: "slide",
        allowTouchMove: true,
        loop: true,
        slidesPerView: "auto",
        spaceBetween: 20,
        pagination: {
          el: ".p-tour__card__swiper-pagination",
          clickable: true,
          type: "bullets",
        },
      });
    }
  } else {
    // 768px以上 → Swiperを破棄
    if (tourCardSwiper) {
      tourCardSwiper.destroy(true, true);
      tourCardSwiper = null;
    }
  }
}

function initVoiceSwiper() {
  if (window.innerWidth < 768) {
    // 768px未満 → Swiperを初期化
    if (!voiceSwiper) {
      voiceSwiper = new Swiper(".p-voice__swiper", {
        modules: [Pagination],
        speed: 1000,
        effect: "slide",
        allowTouchMove: true,
        loop: true,
        slidesPerView: "auto",
        spaceBetween: 20,
        pagination: {
          el: ".p-voice__swiper-pagination",
          clickable: true,
          type: "bullets",
        },
      });
    }
  } else {
    // 768px以上 → Swiperを破棄
    if (voiceSwiper) {
      voiceSwiper.destroy(true, true);
      voiceSwiper = null;
    }
  }
}

function gallerySwiper() {
  const gallerySwiper = new Swiper(".p-gallery__swiper", {
    modules: [Autoplay],
    speed: 1000,
    effect: "slide",
    allowTouchMove: true,
    loop: true,
    autoplay: {
      delay: 2000,
      stopOnLastSlide: false,
      disableOnInteraction: true,
      reverseDirection: false,
    },
    slidesPerView: 2,
    breakpoints: {
      // スライドの表示枚数：500px以上の場合
      768: {
        slidesPerView: 4,
      },
    },
  });
}

document.addEventListener("DOMContentLoaded", () => {
  fvSwiper();
  initTourCardSwiper();
  initVoiceSwiper();
  gallerySwiper();
  window.addEventListener("resize", () => {
    initTourCardSwiper();
    initVoiceSwiper();
  });
});
