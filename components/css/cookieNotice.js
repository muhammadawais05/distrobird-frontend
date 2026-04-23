import css from "styled-jsx/css";

export default css.global`
  /*
* Prefixed by https://autoprefixer.github.io
* PostCSS: v8.3.6,
* Autoprefixer: v10.3.1
* Browsers: last 4 version
*/

  /* ==== Cookie Banner Styles ==== */
  .cookie-banner {
    position: fixed;
    bottom: 32px;
    left: 32px;
    background: #293645;
    color: #ffffff;
    border-radius: 4px;
    padding: 24px;
    width: 504px;
    z-index: 1010;
    line-height: 20px;
    font-size: 12.5px;
  }

  .cookie-banner.for-disabled {
    background: #e8e9e9;
    color: #111111;
    border: 1px solid #111111;
  }

  .cookie-banner .cookie-header {
    margin-bottom: 8px;
    font-weight: var(--font-bold);
    font-size: 12.5px;
  }

  .cookie-banner .cookie-header i {
    color: #ffb300;
  }

  .cookie-banner .cookie-link {
    color: #ffffff;
    text-decoration: underline;
  }

  .cookie-banner .cookie-link:hover {
    color: #afb3b7;
  }

  .cookie-banner .cookie-actions {
    margin-top: 16px;
  }

  .cookie-banner .cookie-actions .button.is-link {
    color: #f3f3f5;
    background: #495461;
    border-color: transparent;
    font-weight: var(--font-medium);
  }

  .cookie-banner .cookie-actions .button.is-link:hover {
    background: #515e6d;
  }
`;
