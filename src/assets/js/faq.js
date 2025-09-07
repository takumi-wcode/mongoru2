import { gsap } from "gsap";

document.addEventListener("DOMContentLoaded", () => {
  setUpAccordion();
});

const setUpAccordion = () => {
  const details = document.querySelectorAll(".js-details");
  const IS_OPENED_CLASS = "is-opened";

  details.forEach((element) => {
    const summary = element.querySelector(".js-summary");
    const content = element.querySelector(".js-content");

    // ★★★ 初期のpadding値をdata属性に保存 ★★★
    const computedStyle = window.getComputedStyle(content);
    content.dataset.paddingTop = computedStyle.paddingTop;
    content.dataset.paddingBottom = computedStyle.paddingBottom;

    // 初期状態が閉じている場合、CSSでpaddingやheightが0に設定されているか、
    // もしくはJavaScriptで初期化時に設定する必要があります。
    // 例: もしCSSで初期状態のpaddingが0でないなら、ここで設定します。
    if (!element.classList.contains(IS_OPENED_CLASS) && !element.hasAttribute("open")) {
      content.style.paddingTop = "0px";
      content.style.paddingBottom = "0px";
      content.style.height = "0px";
      content.style.opacity = "0";
    }

    element.addEventListener("click", (event) => {
      event.preventDefault();

      if (element.classList.contains(IS_OPENED_CLASS)) {
        element.classList.toggle(IS_OPENED_CLASS);
        closingAnim(content, element).restart();
      } else {
        element.classList.toggle(IS_OPENED_CLASS);
        element.setAttribute("open", "true");
        openingAnim(content).restart(); // contentを渡す
      }
    });
  });
};

/**
 * アコーディオンを閉じる時のアニメーション
 */
const closingAnim = (content, element) =>
  gsap.to(content, {
    height: 0,
    opacity: 0,
    paddingTop: 0,
    paddingBottom: 0,
    duration: 0.4,
    ease: "power3.out",
    overwrite: true,
    onComplete: () => {
      element.removeAttribute("open");
    },
  });

/**
 * アコーディオンを開く時のアニメーション
 */
const openingAnim = (content) => {
  const style = getComputedStyle(content);
  const originalPaddingTop = style.paddingBlockStart; // "144px" など
  const originalPaddingBottom = style.paddingBlockEnd; // "128px" など

  // 1. アニメーションの最終状態のスタイルを一時的に適用して、その時の高さを取得
  gsap.set(content, {
    paddingTop: originalPaddingTop,
    paddingBottom: originalPaddingBottom,
    height: "auto", // 高さを計算させるために一時的にautoに
    opacity: 1, // opacityも最終状態にしておく（高さ計算に直接影響は少ないが念のため）
  });
  const autoHeight = gsap.getProperty(content, "height"); // padding適用後の具体的な高さを取得

  // 2. アニメーションの開始状態のスタイルに戻す (gsap.fromToの'from'相当)
  gsap.set(content, {
    height: 0,
    opacity: 0,
    paddingTop: 0,
    paddingBottom: 0,
  });

  // 3. 計算した具体的な高さに向かってアニメーション (gsap.toを使用)
  return gsap.to(content, {
    height: autoHeight, // ★計算した具体的な高さにアニメーション
    opacity: 1,
    paddingTop: originalPaddingTop,
    paddingBottom: originalPaddingBottom,
    duration: 0.4,
    ease: "power3.out",
    overwrite: true,
    onComplete: () => {
      // 4. アニメーション完了後にheightを"auto"に戻し、コンテンツの動的な変更に対応
      gsap.set(content, { height: "auto" });
    },
  });
};
