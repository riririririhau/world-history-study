# world-history-study
<!doctype html>
<html lang="ja">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <meta name="theme-color" content="#174ea6">
    <title>世界史探究｜共通テスト学習</title>
    <style>
      :root {
        --blue: #174ea6;
        --blue-dark: #123b7a;
        --pale-blue: #edf4ff;
        --ink: #172033;
        --muted: #5d687a;
        --line: #dce3ed;
        --white: #fff;
        --background: #f5f7fb;
      }

      * {
        box-sizing: border-box;
      }

      body {
        margin: 0;
        background: var(--background);
        color: var(--ink);
        font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
        line-height: 1.7;
      }

      button {
        font: inherit;
        -webkit-tap-highlight-color: transparent;
      }

      .site-header {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 1rem;
        padding: 0.8rem max(1rem, calc((100% - 68rem) / 2));
        border-bottom: 1px solid var(--line);
        background: var(--white);
      }

      .site-title {
        display: flex;
        flex-direction: column;
        color: var(--ink);
        font-size: 1.05rem;
        font-weight: 800;
        line-height: 1.25;
        text-decoration: none;
      }

      .site-title span {
        color: var(--muted);
        font-size: 0.7rem;
        font-weight: 500;
      }

      .main-nav {
        display: flex;
        gap: 0.25rem;
      }

      .nav-button {
        min-height: 44px;
        padding: 0.5rem 0.75rem;
        border: 0;
        border-radius: 0.65rem;
        background: transparent;
        color: var(--muted);
        cursor: pointer;
        font-weight: 700;
      }

      .nav-button:hover,
      .nav-button.is-current {
        background: var(--pale-blue);
        color: var(--blue);
      }

      main {
        width: min(100% - 2rem, 68rem);
        min-height: calc(100vh - 10rem);
        margin: 0 auto;
        padding: 2rem 0 4rem;
      }

      .screen[hidden] {
        display: none;
      }

      .hero {
        padding: clamp(1.5rem, 7vw, 4rem);
        border: 1px solid #d8e5f8;
        border-radius: 1.25rem;
        background: linear-gradient(135deg, var(--white), var(--pale-blue));
      }

      .eyebrow {
        margin: 0 0 0.5rem;
        color: var(--blue);
        font-size: 0.8rem;
        font-weight: 800;
        letter-spacing: 0.08em;
      }

      h1 {
        margin: 0 0 0.75rem;
        font-size: clamp(2rem, 7vw, 3.4rem);
        line-height: 1.25;
      }

      .hero-copy {
        margin: 0 0 1.5rem;
        color: var(--muted);
      }

      .button {
        display: inline-flex;
        min-height: 48px;
        align-items: center;
        justify-content: center;
        padding: 0.7rem 1.2rem;
        border: 2px solid transparent;
        border-radius: 0.75rem;
        cursor: pointer;
        font-weight: 750;
      }

      .button-primary {
        background: var(--blue);
        color: var(--white);
      }

      .button-primary:hover {
        background: var(--blue-dark);
      }

      .button-secondary {
        border-color: var(--line);
        background: var(--white);
        color: var(--blue);
      }

      .section-title {
        margin: 2rem 0 0.8rem;
        font-size: 1.4rem;
      }

      .menu-grid {
        display: grid;
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 1rem;
      }

      .menu-card {
        position: relative;
        display: flex;
        min-height: 140px;
        flex-direction: column;
        align-items: flex-start;
        padding: 1.2rem;
        border: 1px solid var(--line);
        border-radius: 1rem;
        background: var(--white);
        color: var(--ink);
        cursor: pointer;
        text-align: left;
      }

      .menu-card:hover {
        border-color: #9db9e8;
      }

      .card-number,
      .card-arrow {
        color: var(--blue);
        font-weight: 800;
      }

      .card-title {
        margin-top: 0.3rem;
        font-size: 1.1rem;
        font-weight: 800;
      }

      .card-copy,
      .notice,
      .placeholder p {
        color: var(--muted);
      }

      .card-copy {
        font-size: 0.9rem;
      }

      .card-arrow {
        position: absolute;
        right: 1rem;
        bottom: 0.8rem;
        font-size: 1.2rem;
      }

      .notice {
        margin-top: 1rem;
        font-size: 0.9rem;
      }

      .page-title {
        margin-bottom: 1.2rem;
        font-size: clamp(2rem, 7vw, 3rem);
      }

      .placeholder {
        margin-bottom: 1.2rem;
        padding: clamp(1.3rem, 5vw, 2rem);
        border: 1px solid var(--line);
        border-radius: 1rem;
        background: var(--white);
      }

      .placeholder h2 {
        font-size: 1.2rem;
      }

      .placeholder p {
        margin-bottom: 0;
      }

      .badge {
        display: inline-block;
        margin-bottom: 0.7rem;
        padding: 0.2rem 0.65rem;
        border-radius: 2rem;
        background: var(--pale-blue);
        color: var(--blue);
        font-size: 0.8rem;
        font-weight: 800;
      }

      .site-footer {
        padding: 1.2rem;
        border-top: 1px solid var(--line);
        background: var(--white);
        color: var(--muted);
        font-size: 0.8rem;
        text-align: center;
      }

      .site-footer p {
        margin: 0.2rem;
      }

      button:focus-visible,
      a:focus-visible {
        outline: 3px solid #82aef5;
        outline-offset: 3px;
      }

      @media (max-width: 600px) {
        .site-header {
          align-items: stretch;
          flex-direction: column;
          gap: 0.5rem;
          padding: 0.8rem 1rem 0.5rem;
        }

        .main-nav {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
        }

        .nav-button {
          padding: 0.5rem 0.2rem;
          font-size: 0.86rem;
        }

        main {
          width: calc(100% - 1.25rem);
          padding-top: 1rem;
        }

        .hero {
          border-radius: 1rem;
        }

        .menu-grid {
          grid-template-columns: 1fr;
          gap: 0.7rem;
        }

        .menu-card {
          min-height: 125px;
        }
      }
    </style>
  </head>
  <body>
    <header class="site-header">
      <a class="site-title" href="#" data-screen-target="home">
        世界史探究
        <span>共通テスト学習</span>
      </a>

      <nav class="main-nav" aria-label="メインメニュー">
        <button class="nav-button is-current" type="button"
          data-screen-target="home" aria-current="page">ホーム</button>
        <button class="nav-button" type="button"
          data-screen-target="study">学習する</button>
        <button class="nav-button" type="button"
          data-screen-target="record">学習記録</button>
      </nav>
    </header>

    <main>
      <section class="screen" data-screen="home">
        <div class="hero">
          <p class="eyebrow">2027年度 大学入学共通テスト</p>
          <h1>世界史探究を、<br>毎日の学習に。</h1>
          <p class="hero-copy">
            知識をつなげて、世界史を得点力に変えていきましょう。
          </p>
          <button class="button button-primary" type="button"
            data-screen-target="study">学習をはじめる</button>
        </div>

        <h2 class="section-title">学習メニュー</h2>
        <div class="menu-grid">
          <button class="menu-card" type="button" data-screen-target="study">
            <span class="card-number">01</span>
            <span class="card-title">問題を解く</span>
            <span class="card-copy">問題を選んで学習を始めます</span>
            <span class="card-arrow" aria-hidden="true">→</span>
          </button>
          <button class="menu-card" type="button" data-screen-target="record">
            <span class="card-number">02</span>
            <span class="card-title">学習記録</span>
            <span class="card-copy">これまでの取り組みを確認します</span>
            <span class="card-arrow" aria-hidden="true">→</span>
          </button>
        </div>
        <p class="notice">問題や学習記録の機能は、これから順番に追加します。</p>
      </section>

      <section class="screen" data-screen="study" hidden>
        <p class="eyebrow">STUDY</p>
        <h1 class="page-title">学習する</h1>
        <div class="placeholder">
          <span class="badge">準備中</span>
          <h2>問題を解く画面を準備しています</h2>
          <p>次の段階で、問題数・出題形式・時代や地域を選べるようにします。</p>
        </div>
        <button class="button button-secondary" type="button"
          data-screen-target="home">ホームに戻る</button>
      </section>

      <section class="screen" data-screen="record" hidden>
        <p class="eyebrow">YOUR RECORD</p>
        <h1 class="page-title">学習記録</h1>
        <div class="placeholder">
          <span class="badge">準備中</span>
          <h2>これから学習記録を保存します</h2>
          <p>回答回数や正解率を、このブラウザに保存する予定です。</p>
        </div>
        <button class="button button-secondary" type="button"
          data-screen-target="home">ホームに戻る</button>
      </section>
    </main>

    <footer class="site-footer">
      <p>世界史探究｜自分専用の学習サイト</p>
      <p>学習記録はこのブラウザ内に保存する設計です。</p>
    </footer>

    <script>
      const screens = [...document.querySelectorAll("[data-screen]")];
      const buttons = [...document.querySelectorAll("[data-screen-target]")];

      function showScreen(name) {
        const selected = screens.find((screen) => screen.dataset.screen === name);

        if (!selected) {
          return;
        }

        for (const screen of screens) {
          screen.hidden = screen !== selected;
        }

        for (const button of buttons) {
          const isNavigation = button.classList.contains("nav-button");
          const isCurrent = button.dataset.screenTarget === name;

          if (isNavigation) {
            button.classList.toggle("is-current", isCurrent);

            if (isCurrent) {
              button.setAttribute("aria-current", "page");
            } else {
              button.removeAttribute("aria-current");
            }
          }
        }

        window.scrollTo({ top: 0, behavior: "smooth" });
      }

      for (const button of buttons) {
        button.addEventListener("click", (event) => {
          event.preventDefault();
          showScreen(button.dataset.screenTarget);
        });
      }
    </script>
  </body>
</html>
