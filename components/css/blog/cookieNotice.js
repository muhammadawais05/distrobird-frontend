import css from "styled-jsx/css";

export default css.global`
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
    letter-spacing: 0.3px;
  }

  .cookie-banner.for-disabled {
    background: #e8e9e9;
    color: #111111;
    border: 1px solid #111111;
  }

  .cookie-banner .cookie-header {
    margin-bottom: 8px;
    font-family: var(--font-bold);
    font-size: 12.5px;
    line-height: 20px;
    font-weight: normal;
    letter-spacing: 0.3px;
  }

  .cookie-banner .cookie-link {
    color: #ffffff !important;
    text-decoration: underline !important;
  }

  .cookie-banner .cookie-link:hover {
    color: #afb3b7 !important;
  }

  .cookie-banner .cookie-actions {
    margin-top: 16px;
  }

  .cookie-banner .cookie-actions .button.is-link {
    color: #f3f3f5;
    background: #495461;
    border-color: #495461;
    font-family: var(--font-bold);
    font-size: 11.5px;
    padding: 0 18px;
    height: 32px;
    border-radius: 4px;
    letter-spacing: 0.3px;
  }

  .cookie-banner .cookie-actions .button.is-link:hover {
    background-color: #515e6d !important;
    border-color: #515e6d !important;
  }

  .cookie-banner .button:focus,
  .cookie-banner .button:focus:not(:active),
  .cookie-banner .button.is-link:focus:not(:active) {
    box-shadow: 0 0 0 0.125em rgb(158 182 222 / 25%);
    outline: none;
  }
`;
