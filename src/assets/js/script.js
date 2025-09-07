document.addEventListener("DOMContentLoaded", () => {
  // --- 定義 ---
  const drawerIcon = document.querySelector(".js-drawer-icon");
  const drawer = document.querySelector("#js-drawer");
  // ドロワー内のページ内リンク
  const drawerNavItems = document.querySelectorAll('.p-drawer__inner a[href^="#"]');
  const header = document.querySelector("header");
  // ヘッダーの高さを取得 (ヘッダー要素が存在しない場合も考慮)
  const headerHeight = header ? header.offsetHeight : 0;
  const breakpoint = 767;
  // ページトップに戻るボタン (存在しない可能性があるのでnullを許容)
  const pageTop = document.querySelector("#js-top-scroll-btn");
  // すべてのページ内リンク
  const links = document.querySelectorAll('a[href^="#"]');

  // --- ハンバーガーメニュー (ドロワー) 機能 ---

  // メニューを開く処理
  const openMenu = () => {
    if (drawer && drawerIcon) {
      // 要素が存在するか確認
      drawer.classList.add("js-show");
      drawerIcon.classList.add("js-show");
      document.body.classList.add("is-drawer-open");
    }
  };

  // メニューを閉じる処理
  const closeMenu = () => {
    if (drawer && drawerIcon) {
      // 要素が存在するか確認
      drawer.classList.remove("js-show");
      drawerIcon.classList.remove("js-show");
      document.body.classList.remove("is-drawer-open");
    }
  };

  // メニューの開閉を切り替える処理
  const toggleMenu = () => {
    if (drawer && drawer.classList.contains("js-show")) {
      closeMenu();
    } else {
      openMenu();
    }
  };

  // ウィンドウのリサイズ時の処理
  const handleResize = () => {
    const windowWidth = window.innerWidth;
    // ウィンドウ幅がブレークポイントより大きく、かつドロワーが開いている場合は閉じる
    if (windowWidth > breakpoint && drawer && drawer.classList.contains("js-show")) {
      closeMenu();
    }
  };

  // メニュー外をクリックしたときの処理
  const handleClickOutside = (event) => {
    // ドロワーが開いていて、かつクリックされた要素がドロワーの内部でもドロワーアイコンでもない場合
    if (drawer && drawerIcon && drawer.classList.contains("js-show") && !drawer.contains(event.target) && !drawerIcon.contains(event.target)) {
      closeMenu();
    }
  };

  // --- スムーススクロール機能 ---

  // 指定位置へスムーススクロールする関数
  const smoothScrollTo = (targetPosition, duration = 600) => {
    const start = window.scrollY; // 現在のスクロール位置
    let startTime = null;

    // イージング関数 (ここでは easeOutCubic に近いものを採用)
    const ease = (t) => (t < 0.5 ? 2 * t * t : -1 + (4 - 2 * t) * t);

    // スクロールアニメーションをフレームごとに実行
    const animateScroll = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const elapsed = timestamp - startTime;
      const progress = Math.min(elapsed / duration, 1); // 進行度 (0から1)
      const easeProgress = ease(progress); // イージング適用後の進行度
      const scrollAmount = start + (targetPosition - start) * easeProgress; // スクロール量

      window.scrollTo(0, scrollAmount); // 実際にスクロールを実行

      // アニメーションが完了していなければ次のフレームを要求
      if (progress < 1) {
        requestAnimationFrame(animateScroll);
      }
    };

    requestAnimationFrame(animateScroll); // アニメーション開始
  };

  // すべてのページ内リンクに対してクリックスムーススクロール処理を追加
  links.forEach((link) => {
    link.addEventListener("click", (e) => {
      e.preventDefault(); // デフォルトのリンク動作をキャンセル

      const href = e.currentTarget.getAttribute("href"); // リンクの href 属性を取得
      // ターゲット要素を取得 (#だけのhrefの場合はhtml要素をターゲットにする)
      const target = href === "#" ? document.documentElement : document.querySelector(href);

      if (target) {
        // ターゲット要素の絶対位置を取得し、ヘッダーの高さを考慮して調整
        const targetRect = target.getBoundingClientRect().top;
        const targetPosition = targetRect + window.scrollY - headerHeight;

        smoothScrollTo(targetPosition); // スムーススクロール実行
      }
    });
  });

  // --- スクロールイベント処理 (ページトップボタン表示/非表示用) ---

  const handleScroll = () => {
    const scrollY = window.scrollY; // 現在のスクロール位置

    // --- START: ページトップに戻るボタンの表示/非表示 (削除する場合、このブロックを削除) ---
    if (pageTop) {
      // ボタン要素が存在するか確認
      if (scrollY > 300) {
        pageTop.classList.add("is-show");
      } else {
        pageTop.classList.remove("is-show");
      }
    }
    if (header) {
      if (scrollY > 300) {
        header.classList.add("is-scroll");
      } else {
        header.classList.remove("is-scroll");
      }
    }
    // --- END: ページトップに戻るボタンの表示/非表示 ---

    // 注意: スムーススクロールのリスナーはDOMContentLoadedで追加されており、スクロールイベント内では追加しません。
  };

  // --- イベントリスナー設定 ---

  // ハンバーガーアイコンがクリックされたとき
  if (drawerIcon) {
    // 要素が存在するか確認
    drawerIcon.addEventListener("click", toggleMenu);
  }

  // ウィンドウがリサイズされたとき
  window.addEventListener("resize", handleResize);

  // ドキュメント全体がクリックされたとき (メニュー外クリック用)
  document.addEventListener("click", handleClickOutside);

  // ドロワー内のナビゲーションリンクがクリックされたとき
  drawerNavItems.forEach((item) => {
    item.addEventListener("click", (event) => {
      event.preventDefault(); // デフォルトのリンク動作をキャンセル
      closeMenu(); // ドロワーを閉じる

      // ドロワーを閉じた後、そのリンクに対応する位置へスムーススクロールを実行
      const href = event.currentTarget.getAttribute("href");
      const target = href === "#" ? document.documentElement : document.querySelector(href);

      if (target) {
        const targetRect = target.getBoundingClientRect().top;
        const targetPosition = targetRect + window.scrollY - headerHeight;

        // closeMenuのアニメーションによっては、少し遅延させるとより自然になる場合があります
        setTimeout(() => {
          smoothScrollTo(targetPosition);
        }, 50); // 必要に応じて遅延時間を調整
      }
    });
  });

  // スクロールイベントリスナー (ページトップボタン表示/非表示用)
  // { passive: true } を使用してスクロールパフォーマンスを向上
  window.addEventListener("scroll", handleScroll, { passive: true });

  // --- START: ページトップに戻るボタンのクリック処理 (削除する場合、このブロックを削除) ---
  if (pageTop) {
    // ボタン要素が存在するか確認
    pageTop.addEventListener("click", (e) => {
      e.preventDefault(); // デフォルトの動作をキャンセル
      // ページ最上部 (位置0) へスムーススクロール (1000msかけて)
      smoothScrollTo(0, 1000);
    });
  }
  // --- END: ページトップに戻るボタンのクリック処理 ---

  // --- 初期処理 ---
  // 読み込み時に一度スクロールハンドラーを実行し、初期のボタン表示状態を決定
  handleScroll();

  // 下部固定ボタン
  const contact = document.querySelector("#contact");
  const footer = document.querySelector("#footer");
  const fixedButton = document.querySelector("#js-bottom-fixed");

  // 監視用の状態を管理するフラグ
  let isContactIntersecting = false;
  let isFooterIntersecting = false;

  // contact要素を監視するObserver
  const contactObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      isContactIntersecting = entry.isIntersecting;
      updateFixedButtonClass();
    });
  });

  // footer要素を監視するObserver
  const footerObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      isFooterIntersecting = entry.isIntersecting;
      updateFixedButtonClass();
    });
  });

  // クラスの付け外しを決定する関数
  const updateFixedButtonClass = () => {
    // contactが画面内にいる、またはfooterが画面内にいる場合
    if (isContactIntersecting || isFooterIntersecting) {
      fixedButton.classList.add("is-invisible");
    } else {
      fixedButton.classList.remove("is-invisible");
    }
  };

  // 監視を開始
  contactObserver.observe(contact);
  footerObserver.observe(footer);
});
