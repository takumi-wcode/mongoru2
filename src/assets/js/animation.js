import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";

gsap.registerPlugin(ScrollTrigger, SplitText);

// 監視したい要素（アニメーションさせたい要素）
const title = document.querySelector(".c-title__main");

document.addEventListener("DOMContentLoaded", () => {
  const targets = document.querySelectorAll(".u-animated__colorBox, .u-animated-fadeIn");
  const observerOptions = {
    root: null,
    rootMargin: "0px 0px -20% 0px", //上から70%の位置で発火
    threshold: 0,
  };
  const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("js-show"); // js-showがついたら発火
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  targets.forEach((item) => {
    observer.observe(item);
  });

  // sideClipAnimation
  function sideClipAnimation(target) {
    gsap.utils.toArray(target).forEach((elem) => {
      gsap.from(elem, {
        duration: 1,
        clipPath: "inset(0 100% 0 0)",
        ease: "power2.out",
        delay: 0.8,
        scrollTrigger: {
          trigger: elem,
          start: "top 80%",
        },
      });
    });
  }
  function sideClipAnimationRev(target) {
    gsap.utils.toArray(target).forEach((elem) => {
      gsap.from(elem, {
        duration: 1,
        clipPath: "inset(0  0 0 100%)",
        ease: "power2.out",
        delay: 0.8,
        scrollTrigger: {
          trigger: elem,
          start: "top 80%",
        },
      });
    });
  }
  sideClipAnimation(".gsap-animated-clipView");
  sideClipAnimationRev(".gsap-animated-clipView-rev");

  // scaleAnimation
  function animatedScale(groupSelector, itemSelector) {
    gsap.utils.toArray(groupSelector).forEach((group) => {
      const items = group.querySelectorAll(itemSelector);
      if (items.length > 0) {
        // 子要素がある場合（順番に表示）
        gsap.from(items, {
          opacity: 0,
          scale: 0.4,
          duration: 0.5,
          stagger: 0.1,
          delay: 0.3,
          y: 30,
          scrollTrigger: {
            trigger: group,
            start: "top 80%",
            once: true,
          },
        });
      } else {
        // 子要素がない場合（単独アニメーション、スクロールトリガーなし）
        gsap.from(group, {
          opacity: 0,
          scale: 0.4,
          duration: 0.8,
          delay: 0.5,
          scrollTrigger: {
            trigger: group,
            start: "top 80%",
            once: true,
          },
        });
      }
    });
  }
  const animations = [
    {
      containerSelector: ".p-contact__form",
      targetsSelector: ".p-contact__form-field",
    },
    {
      containerSelector: ".p-faq__content",
      targetsSelector: ".p-faq__body",
    },
  ];

  animations.forEach(({ containerSelector, targetsSelector }) => {
    gsap.utils.toArray(containerSelector).forEach((container) => {
      const targets = container.querySelectorAll(targetsSelector);
      gsap.from(targets, {
        duration: 0.5,
        opacity: 0,
        x: 50,
        ease: "power2.out",
        stagger: 0.1,
        scrollTrigger: {
          trigger: container,
          start: "top 80%",
          once: true,
        },
      });
    });
  });

  // gsap.from(".p-contact__form-field .p-faq__body", {
  //   duration: 0.5,
  //   opacity: 0,
  //   x: 50,
  //   ease: "power2.out",
  //   delay: 0.8,
  //   stagger: 0.1,
  //   scrollTrigger: {
  //     trigger: ".p-contact__form .p-faq__content",
  //     start: "top 80%",
  //   },
  // });

  // 呼び出し
  animatedScale(".gsap-scale-trigger", ".gsap-scale");
  // SplitText
  function splitText(tragets) {
    gsap.utils.toArray(tragets).forEach((elem) => {
      const split = new SplitText(elem, {
        type: "chars, words", // "chars"だけでもOK
        charsClass: "char", // 各文字に付与されるクラス名
        wordsClass: "word", // 各単語に付与されるクラス名
      });

      gsap.from(split.chars, {
        duration: 0.1,
        opacity: 0,
        scale: 1.5,
        ease: "power2.out",
        stagger: 0.025,
        delay: 0.1,
        scrollTrigger: {
          trigger: elem,
          start: "top 90%",
        },
      });
    });
  }
  splitText(".gsap-split");
});
