import css from "styled-jsx/css";

export default css.global`
  /* ==== Font Declaration ==== */
  @font-face {
    font-family: "Atlas-Black";
    src: url("/fonts/Atlas-Grotesk-Web-Black.eot");
    src: url("/fonts/Atlas-Grotesk-Web-Black.eot?#iefix")
        format("embedded-opentype"),
      url("/fonts/Atlas-Grotesk-Web-Black.woff") format("woff"),
      url("/fonts/Atlas-Grotesk-Web-Black.ttf") format("truetype");
  }

  @font-face {
    font-family: "Atlas-Bold";
    src: url("/fonts/Atlas-Grotesk-Web-Bold.eot");
    src: url("/fonts/Atlas-Grotesk-Web-Bold.eot?#iefix")
        format("embedded-opentype"),
      url("/fonts/Atlas-Grotesk-Web-Bold.woff") format("woff"),
      url("/fonts/Atlas-Grotesk-Web-Bold.ttf") format("truetype");
  }

  @font-face {
    font-family: "Atlas-Regular";
    src: url("/fonts/Atlas-Grotesk-Web-Regular.eot");
    src: url("/fonts/Atlas-Grotesk-Web-Regular.eot?#iefix")
        format("embedded-opentype"),
      url("/fonts/Atlas-Grotesk-Web-Regular.woff") format("woff"),
      url("/fonts/Atlas-Grotesk-Web-Regular.ttf") format("truetype");
  }

  /* ==== Variable Declarations ==== */
  :root {
    font-size: 62.5% !important;
    --font-regular: "Atlas-Regular", sans-serif;
    --font-bold: "Atlas-Bold", sans-serif;
    --font-black: "Atlas-Black", sans-serif;
    --neutral-color: #ffffff;
    --primary-color: #2561ea;
    --accent-color: #27ae60;
    --accent-color-two: #db0202;
    --text-color-primary: #111111;
    --text-color-secondary: #888888;
    --background-color-primary: #f8fafb;
    --background-color-secondary: #f0f6fb;
    --link-color-hover: #5a6b90;
    --border-color-primary: #d9e0e7;
    --border-color-button: #c2ced9;
    --border-color-hover: #3898ec;
  }

  /* ==== Global Styles ==== */
  html {
    box-sizing: border-box;
    overflow-y: auto;
    margin: 0;
    padding: 0;
  }

  body {
    font-family: var(--font-regular);
    font-size: 1.3rem;
    text-rendering: optimizeLegibility;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
    color: var(--text-color-primary);
    margin: 0;
    padding: 0;
    background: var(--background-color-primary);
    width: 100%;
    min-height: 100vh;
  }

  a {
    color: var(--primary-color);
    transition: color 140ms ease-in-out 0s;
  }

  a:hover,
  a:focus {
    color: var(--link-color-hover);
  }

  b {
    font-family: var(--font-bold);
  }

  .button {
    font-family: var(--font-regular);
    color: var(--text-color-primary);
    height: auto;
    width: 30rem;
    font-size: 1.15rem;
    padding: 0 2.6rem;
    border-radius: 0.4rem;
    transition: background-color 140ms ease-in-out 0s,
      border-color 140ms ease-in-out 0s, color 140ms ease-in-out 0s;
  }

  .button.is-link {
    border-color: var(--primary-color);
    background-color: var(--primary-color);
    font-family: var(--font-bold);
    letter-spacing: 1px;
  }

  .button.is-link:hover {
    background-color: #3e71e6;
  }

  .button.is-small {
    padding: 0.3rem 1.8rem;
    font-size: 1.25rem;
  }

  .button:not(.is-small) {
    height: 4rem;
  }

  .button.is-outlined {
    border-color: var(--border-color-button);
    color: var(--text-color-primary);
    background-color: var(--neutral-color);
  }

  .button.is-outlined:hover,
  .button.is-outlined:focus {
    border-color: var(--primary-color);
    background-color: var(--neutral-color);
    color: var(--primary-color);
  }

  .invoice-container {
    max-width: 64rem;
    width: 100%;
    background: var(--neutral-color);
  }

  /* ==== Invoice Wrapper Styles ==== */
  .invoice-wrapper-head {
    padding-top: 11.2rem;
    border-bottom: 0.1rem solid var(--border-color-primary);
    background: var(--background-color-secondary);
    display: flex;
    justify-content: center;
  }

  .invoice-wrapper-head .invoice-container {
    padding: 2.4rem;
    display: flex;
    flex-direction: column;
    align-items: center;
    border: 0.1rem solid var(--border-color-primary);
    border-bottom: none;
    border-top-left-radius: 0.8rem;
    border-top-right-radius: 0.8rem;
    box-shadow: -1px -3px 12px rgba(98, 103, 109, 0.08);
  }

  .invoice-wrapper-head .invoice-container .company-logo {
    height: 9.6rem;
    width: 9.6rem;
    background-size: cover;
    background-position: center center;
    border: 0.2rem solid var(--border-color-primary);
    border-radius: 5rem;
  }

  .invoice-wrapper-head .invoice-container .company-name {
    font-family: var(--font-bold);
    margin-top: 2.4rem;
    font-size: 1.6rem;
  }

  .invoice-wrapper-head .invoice-container .invoice-number {
    margin-top: 0.2rem;
    color: var(--text-color-secondary);
  }

  .invoice-wrapper-body {
    display: flex;
    flex-direction: column;
    align-items: center;
  }

  .invoice-wrapper-body .invoice-container {
    border: 0.1rem solid var(--border-color-primary);
    border-top: none;
    border-bottom-left-radius: 0.8rem;
    border-bottom-right-radius: 0.8rem;
    box-shadow: -1px 3px 12px rgba(98, 103, 109, 0.08);
  }

  .invoice-wrapper-body .invoice-container .invoice-amount-wrapper {
    width: 100%;
    padding: 3.2rem 4rem 2.4rem;
    display: flex;
    flex-direction: column;
    align-items: center;
  }

  .invoice-wrapper-body .invoice-container .invoice-total-amount {
    font-size: 3.2rem;
    font-family: var(--font-bold);
  }

  .invoice-wrapper-body .invoice-container .invoice-due-date {
    color: var(--text-color-secondary);
    margin-top: 0.8rem;
  }

  .invoice-wrapper-body .invoice-container .invoice-billed-to {
    color: var(--text-color-secondary);
    margin-top: 3.2rem;
  }

  .invoice-wrapper-body .invoice-container .invoice-table {
    border-top: 0.1rem solid var(--border-color-primary);
  }

  .invoice-wrapper-body .invoice-table .invoice-table-header,
  .invoice-wrapper-body .invoice-table .invoice-table-row {
    display: flex;
    border-bottom: 0.1rem solid var(--border-color-primary);
    display: grid;
    grid-template-columns: 7fr 1fr 2fr 2fr;
    grid-gap: 2.4rem;
    padding: 1.8rem 2.4rem;
  }

  .invoice-wrapper-body .invoice-table .invoice-table-header {
    padding: 1.2rem 2.4rem;
  }

  .invoice-wrapper-body .invoice-table .invoice-table-cell {
    display: flex;
    flex-direction: column;
  }

  .invoice-wrapper-body .invoice-table .invoice-table-cell:not(:first-child) {
    text-align: right;
  }

  .invoice-wrapper-body .invoice-table-header .invoice-table-cell {
    font-family: var(--font-bold);
    color: #8d939a;
    font-variant: all-small-caps;
  }

  .invoice-wrapper-body .invoice-table .invoice-item-desc {
    color: var(--text-color-secondary);
    font-size: 1.3rem;
    margin-top: 0.4rem;
  }

  .invoice-wrapper-body .invoice-table .invoice-subtotal-wrapper,
  .invoice-wrapper-body .invoice-table .invoice-total-wrapper {
    border-bottom: 0.1rem solid var(--border-color-primary);
    padding: 1.6rem 2.4rem;
  }

  .invoice-wrapper-body .invoice-table .invoice-total-wrapper {
    background: var(--background-color-secondary);
    font-size: 1.6rem;
    font-family: var(--font-bold);
  }

  .invoice-wrapper-body .invoice-table .invoice-subtotal-row,
  .invoice-wrapper-body .invoice-table .invoice-total-row {
    display: flex;
    justify-content: space-between;
  }

  .invoice-wrapper-body .invoice-table .invoice-subtotal-row {
    display: flex;
    justify-content: space-between;
  }

  .invoice-wrapper-body .invoice-table .invoice-subtotal-row:first-child {
    margin-bottom: 1.6rem;
  }

  .invoice-wrapper-body .invoice-footer {
    text-align: center;
    padding: 3.2rem 8rem 4rem;
  }

  .invoice-wrapper-body .invoice-footer .sender-message {
    margin-bottom: 2.4rem;
  }

  .invoice-wrapper-body .invoice-payment-form {
    padding: 2.4rem 9.6rem;
    display: flex;
    flex-direction: column;
    width: 100%;
  }

  .invoice-wrapper-body .invoice-payment-form .input-group {
    margin-bottom: 2.4rem;
  }

  .invoice-wrapper-body .invoice-payment-form .input-sub-group {
    margin-top: 1rem;
  }

  .invoice-wrapper-body .input-group .input-label {
    display: flex;
    font-family: var(--font-bold);
    margin-bottom: 0.8rem;
    font-size: 1.25rem;
  }

  .invoice-wrapper-body .input-sub-group .input-label {
    display: flex;
    margin-bottom: 0.8rem;
    font-size: 1.25rem;
  }

  .invoice-wrapper-body .select-option {
    width: 100%;
    height: 3.4rem;
    color: var(--text-color-primary);
    background: var(--neutral-color) url(/images/select.svg) no-repeat
      right 0.8rem center;
    -webkit-appearance: none;
    -moz-appearance: none;
    padding-right: 1.6rem;
    padding-left: 1rem;
    border-color: var(--border-color-button);
    transition: border-color 140ms ease-in-out 0s;
  }

  .invoice-wrapper-body .input-text {
    width: 100%;
    height: 3.4rem;
    color: var(--text-color-primary);
    -webkit-appearance: none;
    -moz-appearance: none;
    padding-right: 1rem;
    padding-left: 1rem;
    border: 0.1rem solid var(--border-color-button);
    transition: border-color 140ms ease-in-out 0s;
  }

  .invoice-wrapper-body .input-text.success {
    border-color: var(--accent-color);
    background-color: rgba(39, 174, 96, 0.09);
  }

  .invoice-wrapper-body .input-text#payment-card-info {
    border-bottom-color: transparent;
    z-index: 1;
    background: transparent;
  }

  .invoice-wrapper-body .input-text#payment-card-cvc {
    border-left-color: transparent;
    z-index: 1;
    background: transparent;
  }

  .invoice-wrapper-body .select-option:focus,
  .invoice-wrapper-body .input-text:focus,
  .invoice-wrapper-body .input-text#payment-card-info:focus,
  .invoice-wrapper-body .input-text#payment-card-cvc:focus,
  .invoice-wrapper-body .input-text#payment-zip:focus {
    border-color: var(--border-color-hover);
    box-shadow: none;
    outline: none;
  }

  .invoice-wrapper-body .input-text#payment-city {
    border-top-color: transparent;
    border-bottom-color: transparent;
  }

  .invoice-wrapper-body .input-text#payment-country {
    border-top-color: transparent;
  }

  .invoice-wrapper-body .input-text#payment-zip,
  .invoice-wrapper-body .input-text#payment-state {
    border-top-color: transparent;
    border-bottom-color: transparent;
    border-left-color: transparent;
  }

  .invoice-wrapper-body .single-line .input-text#payment-city {
    width: 50%;
  }

  .invoice-wrapper-body .single-line .input-text#payment-zip,
  .invoice-wrapper-body .single-line .input-text#payment-state {
    width: 25%;
  }

  .invoice-wrapper-body .input-text#payment-card-info:focus,
  .invoice-wrapper-body .input-text#payment-card-cvc:focus,
  .invoice-wrapper-body .input-text#payment-zip:focus,
  .invoice-wrapper-body .input-text#payment-city:focus,
  .invoice-wrapper-body .input-text#payment-state:focus,
  .invoice-wrapper-body .input-text#payment-address:focus {
    border-color: var(--border-color-hover);
    box-shadow: none;
    outline: none;
  }

  .invoice-wrapper-body .invoice-payment-form .single-line {
    display: flex;
    justify-content: space-between;
  }

  .invoice-wrapper-body .invoice-payment-form .single-line .input-group {
    width: 49%;
  }

  .invoice-wrapper-body .invoice-payment-form .single-line .expiry,
  .invoice-wrapper-body .invoice-payment-form .single-line .input-icon-group {
    width: 50%;
  }

  .invoice-wrapper-body .invoice-payment-form .input-icon-group {
    position: relative;
    display: flex;
    background: var(--neutral-color);
  }

  .invoice-wrapper-body .input-icon-group .payment-icons-wrapper {
    position: absolute;
    top: 0.9rem;
    right: 1rem;
    display: flex;
    align-items: center;
  }

  .invoice-wrapper-body .input-icon-group .payment-icons-wrapper.cvc {
    top: 0.4rem;
    right: 1rem;
  }

  .invoice-wrapper-body .payment-icons-wrapper .payment-icon {
    margin-left: 0.4rem;
    display: flex;
  }

  .invoice-wrapper-body .payment-icons-wrapper .payment-icon img {
    height: 1.6rem;
  }

  .invoice-wrapper-body .payment-icons-wrapper.cvc .payment-icon img {
    height: 2.5rem;
  }

  .invoice-wrapper-body .invoice-payment-form .button {
    width: 100%;
    margin: 1.6rem 0 2.4rem;
  }

  .invoice-wrapper-body .invoice-payment-form .invoice-back-link {
    margin: 0 auto 1.6rem;
  }

  .StripeElement {
    padding-left: 1rem;
    padding-top: 0.85rem;
    height: 3.4rem;
    color: var(--text-color-primary);
    border: 0.1rem solid var(--border-color-primary);
    transition: border-color 140ms ease-in-out 0s;
  }

  .StripeElement--focus {
    border-color: var(--border-color-hover);
  }

  .StripeElement--invalid {
    border-color: var(--accent-color-two);
  }

  /*Input Error State Styles*/
  .input-group .input-text.has-error,
  .input-group .input-text.has-error:focus,
  .input-group .input-text.has-error:active {
    border-color: var(--accent-color-two);
  }

  .input-group .error-text {
    margin-top: 0.4rem;
    color: var(--accent-color-two);
    background: #ffeded;
    padding: 0.8rem 1rem;
    font-size: 1.15rem;
  }

  .error-toast-wrapper {
    position: absolute;
    top: 2rem;
    width: 100%;
  }

  .error-toast {
    position: relative;
    width: 40rem;
    display: flex;
    margin: 0 auto;
    padding: 2rem 3.6rem 2rem 2rem;
    border: 0.1rem solid var(--accent-color-two);
    background-color: #ffeded;
    color: var(--accent-color-two);
  }

  .error-toast .close-error-toast {
    position: absolute;
    right: 1rem;
    font-size: 1.8rem;
    display: flex;
    cursor: pointer;
  }

  .invoice-wrapper-footer {
    width: 100%;
    max-width: 64rem;
    display: flex;
    flex-direction: column;
    align-items: center;
    padding: 4.8rem 0;
    text-align: center;
  }

  .invoice-wrapper-footer .footer-row {
    margin-bottom: 1.6rem;
  }

  .invoice-wrapper-footer .footer-row.company-address {
    color: var(--text-color-secondary);
  }

  .invoice-wrapper-footer .footer-row .alto-link {
    text-decoration: underline;
  }

  @media only screen and (max-width: 640px) {
    .invoice-wrapper-body .invoice-footer {
      padding: 3.2rem 5.6rem 4rem;
    }

    .invoice-wrapper-footer {
      padding: 4.8rem 5.6rem;
    }

    .invoice-wrapper-body .invoice-payment-form {
      padding: 2.4rem 5.6rem;
    }
  }

  @media only screen and (max-width: 425px) {
    body {
      font-size: 1.25rem;
    }

    .button {
      width: 24rem;
    }

    .invoice-wrapper-body .invoice-table .invoice-table-header,
    .invoice-wrapper-body .invoice-table .invoice-table-row {
      grid-template-columns: 9fr 1fr 2fr;
    }

    .invoice-wrapper-body .invoice-table .invoice-table-cell.for-price {
      display: none;
    }

    .invoice-wrapper-body .invoice-payment-form {
      padding: 2.4rem;
    }

    .invoice-wrapper-body .invoice-footer {
      padding: 3.2rem 2.4rem 4rem;
    }

    .invoice-wrapper-footer {
      padding: 4.8rem 2.4rem;
    }
  }
`;
