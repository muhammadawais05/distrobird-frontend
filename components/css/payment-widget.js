import css from "styled-jsx/css";

export default css.global`
  /* ==== Font Declaration ==== */
  @font-face {
    font-family: "Atlas-Black";
    src: url("/fonts/Atlas Grotesk Web-Black.eot");
    src: url("/fonts/Atlas Grotesk Web-Black.eot?#iefix")
        format("embedded-opentype"),
      url("/fonts/Atlas Grotesk Web-Black.woff") format("woff"),
      url("/fonts/Atlas Grotesk Web-Black.ttf") format("truetype");
  }

  @font-face {
    font-family: "Atlas-Bold";
    src: url("/fonts/Atlas Grotesk Web-Bold.eot");
    src: url("/fonts/Atlas Grotesk Web-Bold.eot?#iefix")
        format("embedded-opentype"),
      url("/fonts/Atlas Grotesk Web-Bold.woff") format("woff"),
      url("/fonts/Atlas Grotesk Web-Bold.ttf") format("truetype");
  }

  @font-face {
    font-family: "Atlas-Regular";
    src: url("/fonts/Atlas Grotesk Web-Regular.eot");
    src: url("/fonts/Atlas Grotesk Web-Regular.eot?#iefix")
        format("embedded-opentype"),
      url("/fonts/Atlas Grotesk Web-Regular.woff") format("woff"),
      url("/fonts/Atlas Grotesk Web-Regular.ttf") format("truetype");
  }

  /* ==== Variable Declarations ==== */
  :root {
    font-size: 63.29% !important;
    --font-regular: "Atlas-Regular", sans-serif;
    --font-bold: "Atlas-Bold", sans-serif;
    --font-black: "Atlas-Black", sans-serif;
    --neutral-color: #ffffff;
    --primary-color: #0f55eb;
    --accent-color: #27ae60;
    --accent-color-two: #db0202;
    --text-color-primary: #1b2027;
    --text-color-secondary: #62676d;
    --background-color-primary: #f8fafb;
    --background-color-secondary: #f0f6fb;
    --link-color-hover: #5a6b90;
    --border-color-button: #d9e0e7;
    --border-color-hover: #3898ec;
  }

  /* ==== Global Styles ==== */
  html {
    box-sizing: border-box;
    overflow-y: hidden;
  }

  body {
    font-family: var(--font-regular);
    font-size: 1.25rem;
    text-rendering: optimizeLegibility;
    background: var(--neutral-color);
    color: var(--text-color-primary);
    margin: 0;
    padding: 0;
    height: 100vh;
  }

  a {
    color: var(--primary-color);
    transition: color 140ms ease-in-out 0s;
  }

  a:hover,
  a:focus {
    color: var(--link-color-hover);
  }

  /* Custom Scrollbar Styles */
  ::-webkit-scrollbar-track {
    background: transparent;
    border-radius: 0.6rem;
  }

  ::-webkit-scrollbar {
    width: 0.4rem;
  }

  ::-webkit-scrollbar-thumb {
    background: var(--border-color-button);
    border-radius: 0.6rem;
  }

  /* --for firefox */
  * {
    scrollbar-color: var(--border-color-button) transparent;
    scrollbar-width: thin;
  }

  /* ==== Payment Widget Global Styles ==== */
  .for-preview .preview-header {
    display: flex;
    align-items: center;
    height: 7.2rem;
    padding: 0 4rem;
    justify-content: space-between;
    flex-shrink: 0;
    border-bottom: 0.1rem solid var(--border-color-button);
  }

  .for-preview .payment-widget-container {
    display: flex;
    height: calc(100% - 8rem);
    padding: 2rem 0 4rem;
  }

  .for-preview .preview-header .preview-header-text {
    font-size: 1.4rem;
    font-family: var(--font-bold);
  }

  .for-preview .preview-header .button {
    height: 3rem;
    padding: 0 2rem;
    background: var(--primary-color);
    border-radius: 0.2rem;
    font-size: 1.25rem;
  }

  /* ==== Payment Widget Global Styles ==== */
  .payment-widget-container {
    display: flex;
    height: 100%;
    flex-direction: column;
    align-items: center;
    padding: 4rem 0;
    overflow-y: auto;
  }

  .embed-wrapper.columns {
    width: 100%;
    max-width: 92rem;
    border-radius: 0.6rem;
    margin: 0;
  }

  .embed-wrapper .column {
    display: flex;
    flex-direction: column;
  }

  .embed-wrapper hr.section-divider {
    padding-top: 0.1rem;
    margin: 0 0 2rem;
    background-color: var(--border-color-button);
    height: auto;
    width: 100%;
  }

  .embed-wrapper .payment-header {
    font-size: 1.7rem;
    margin-bottom: 2rem;
  }

  .embed-wrapper .payment-header.for-product {
    margin-bottom: 0;
  }

  .embed-wrapper .payment-info-text {
    font-size: 1.15rem;
    line-height: 2rem;
    margin-top: 1rem;
  }

  .embed-wrapper .payment-info-text.top {
    margin-top: 0;
    margin-bottom: 0.6rem;
  }

  .embed-wrapper .payment-info-text.for-success {
    padding: 2.4rem 0 2rem;
    margin-bottom: 2.4rem;
    border-bottom: 0.1rem solid var(--border-color-button);
  }

  .embed-wrapper .payment-addition-link {
    margin-top: 0.2rem;
    display: block;
  }

  .embed-wrapper .payment-addition-link.right {
    text-align: right;
  }

  .embed-wrapper .is-divider {
    width: 100%;
    margin: 2.6rem 0;
    border-color: var(--border-color-button);
  }

  .embed-wrapper .is-divider[data-content]::after {
    font-size: 1.25rem;
    color: var(--text-color-secondary);
    padding: 0rem 1.8rem;
    background: var(--neutral-color);
  }

  /* Payment Widget Input Styles */
  .embed-wrapper .input-group {
    margin-top: 2rem;
  }

  .embed-wrapper .input-sub-group {
    margin-top: 1rem;
  }

  .embed-wrapper .input-group .input-label {
    display: flex;
    font-family: var(--font-bold);
    margin-bottom: 0.8rem;
  }

  .embed-wrapper .input-sub-group .input-label {
    display: flex;
    margin-bottom: 0.8rem;
  }

  .embed-wrapper .input-group .success-input {
    position: relative;
  }

  .embed-wrapper .success-input svg {
    position: absolute;
    top: 1rem;
    right: 1rem;
    width: 100px;
    display: block;
    height: 1.6rem;
    width: 1.6rem;
  }
  .embed-wrapper .success-input .path {
    stroke-dasharray: 1000;
    stroke-dashoffset: 0;
  }

  .embed-wrapper .success-input .path.circle {
    -webkit-animation: dash 0.9s ease-in-out;
    animation: dash 0.9s ease-in-out;
  }

  .embed-wrapper .success-input .path.check {
    stroke-dashoffset: -100;
    -webkit-animation: dash-check 0.9s 0.35s ease-in-out forwards;
    animation: dash-check 0.9s 0.35s ease-in-out forwards;
  }

  @-webkit-keyframes dash-check {
    0% {
      stroke-dashoffset: -100;
    }
    100% {
      stroke-dashoffset: 900;
    }
  }
  @keyframes dash-check {
    0% {
      stroke-dashoffset: -100;
    }
    100% {
      stroke-dashoffset: 900;
    }
  }

  .embed-wrapper .input-group .success-text {
    margin-top: 0.6rem;
    color: var(--accent-color);
  }

  .embed-wrapper .select-option {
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

  .embed-wrapper .input-text {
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

  .embed-wrapper .input-text.success {
    border-color: var(--accent-color);
    background-color: rgba(39, 174, 96, 0.09);
  }

  .embed-wrapper .input-text#payment-card-info {
    border-bottom-color: transparent;
    z-index: 1;
    background: transparent;
  }

  .embed-wrapper .input-text#payment-card-cvc {
    border-left-color: transparent;
    z-index: 1;
    background: transparent;
  }

  .embed-wrapper .input-text#payment-zip {
    border-top-color: transparent;
  }

  .embed-wrapper .select-option:focus,
  .embed-wrapper .input-text:focus,
  .embed-wrapper .input-text#payment-card-info:focus,
  .embed-wrapper .input-text#payment-card-cvc:focus,
  .embed-wrapper .input-text#payment-zip:focus {
    border-color: var(--border-color-hover);
    box-shadow: none;
    outline: none;
  }

  .embed-wrapper .checkbox-group {
    display: flex;
    align-items: center;
    margin-top: 0.4rem;
  }

  .embed-wrapper .checkbox-group.top {
    margin-top: 0;
    margin-bottom: 2rem;
  }

  .embed-wrapper .checkbox-group .checkbox-label {
    margin-left: 0.7rem;
    margin-top: -0.1rem;
    cursor: pointer;
  }

  .embed-wrapper .checkbox-group.right .checkbox-label {
    margin-left: 0;
    margin-right: 0.7rem;
  }

  .embed-wrapper .radio-button-group {
    display: flex;
    flex-wrap: wrap;
  }

  .embed-wrapper .radio-button-wrapper {
    display: flex;
    align-items: center;
  }

  .embed-wrapper .radio-button-group .radio-button {
    margin-right: 0.7rem;
  }

  .embed-wrapper .radio-button-group .radio-button-label {
    margin-right: 3rem;
    cursor: pointer;
  }

  .embed-wrapper .button {
    height: 3.8rem;
    background: var(--primary-color);
    border-radius: 0.2rem;
    font-size: 1.25rem;
  }

  .embed-wrapper .button[disabled] {
    cursor: default;
  }

  .embed-wrapper .button.is-link.is-black {
    background: var(--text-color-primary);
  }

  .embed-wrapper .button.is-black.for-success {
    margin-bottom: 2.4rem;
  }

  .embed-wrapper .button.is-outlined.is-black {
    background: var(--neutral-color);
    border-color: var(--text-color-primary);
    color: var(--text-color-primary);
  }

  .embed-wrapper .button.is-link.is-black:focus:not(:active) {
    box-shadow: 0 0 0 0.125rem rgba(46, 51, 60, 0.37);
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

  /* ==== Payment Details Section Styles ==== */
  .embed-wrapper .payment-details {
    padding: 2rem 4rem 2rem 2rem;
  }

  .embed-wrapper .payment-details .payment-form-header {
    font-family: var(--font-bold);
    font-size: 2.8rem;
    margin-top: 2rem;
  }

  .embed-wrapper .payment-details .payment-back-link {
    font-size: 1.25rem;
    margin-bottom: 2rem;
    color: var(--text-color-primary);
    display: flex;
    align-items: center;
    font-family: ;
  }

  .embed-wrapper .payment-details .payment-back-link-text {
    font-family: var(--font-bold);
  }

  .embed-wrapper .payment-details .payment-back-link .fas {
    margin-right: 0.6rem;
    margin-bottom: -0.2rem;
    font-size: 1.5rem;
  }

  .embed-wrapper .payment-details .payment-form-subheader {
    font-size: 1.45rem;
    margin-top: 1rem;
    margin-bottom: 2.2rem;
    color: var(--text-color-secondary);
    display: flex;
    align-items: center;
  }

  .embed-wrapper .payment-details .payment-form-subheader .fas {
    margin-left: 0.6rem;
    margin-bottom: -0.4rem;
    font-size: 1.4rem;
  }

  .embed-wrapper .payment-details .payment-form-item {
    height: 7.2rem;
    width: 100%;
    display: flex;
    align-items: center;
    border-radius: 0.4rem;
  }

  .embed-wrapper .payment-details .payment-form-item:hover {
    cursor: pointer;
  }

  .embed-wrapper .payment-details .payment-form-item .item-image {
    height: 4.8rem;
    width: 4.8rem;
    border-radius: 0.4rem;
    background-size: cover;
    background-position: center center;
    background-repeat: no-repeat;
    margin-right: 0.6rem;
  }

  .embed-wrapper .payment-details .payment-form-item .item-details {
    width: calc(100% - 5.4rem);
    display: flex;
    flex-direction: column;
    justify-content: center;
    padding: 1rem;
    border-radius: 0.4rem;
    transition: background 140ms ease-in-out 0s;
  }

  .embed-wrapper .payment-details .payment-form-item:hover .item-details {
    background: var(--background-color-secondary);
  }

  .embed-wrapper .payment-details .payment-form-item .item-name-price {
    display: flex;
    justify-content: space-between;
    flex-wrap: wrap;
    width: 100%;
    font-family: var(--font-bold);
    transition: color 140ms ease-in-out 0s;
  }

  .embed-wrapper .payment-details .payment-form-item .item-name {
    width: 80%;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
    margin-bottom: 0.4rem;
  }

  .embed-wrapper .payment-details .payment-form-item .item-price {
    margin-bottom: 0.4rem;
  }

  .embed-wrapper .payment-details .payment-form-item .item-subscription-model {
    color: var(--text-color-secondary);
    font-size: 1.15rem;
  }

  .embed-wrapper .payment-details .payment-item-wrapper {
    border: 0.1rem solid var(--border-color-button);
    border-radius: 0.4rem;
  }

  .embed-wrapper .payment-details .payment-item-wrapper.no-img {
    position: relative;
    padding-bottom: 1rem;
  }

  .embed-wrapper .payment-details .cover-img {
    height: 32rem;
    border-top-left-radius: 0.4rem;
    border-top-right-radius: 0.4rem;
  }

  .embed-wrapper .payment-details .payment-item-name-desc {
    padding: 2.2rem 2rem 2rem;
  }

  .embed-wrapper .payment-details .payment-item-name {
    font-family: var(--font-bold);
    font-size: 1.45rem;
  }

  .embed-wrapper .payment-details .payment-item-desc {
    color: var(--text-color-secondary);
    margin-top: 0.4rem;
  }

  .embed-wrapper .payment-details .cover-image-overlay {
    height: 100%;
    width: 100%;
    display: flex;
    border-top-left-radius: 0.4rem;
    border-top-right-radius: 0.4rem;
    background: rgba(11, 16, 21, 0.35);
  }

  .embed-wrapper .cover-image-overlay .overlay-content {
    margin-top: auto;
    padding: 0 1.4rem 1.4rem;
    width: 100%;
    display: flex;
    justify-content: flex-end;
  }

  .embed-wrapper .share-payment-form {
    position: relative;
  }

  .embed-wrapper .share-payment-form.no-img {
    position: absolute;
    bottom: 0.8rem;
    right: -1.6rem;
    border: 0.1rem solid var(--border-color-button);
    border-radius: 5rem;
  }

  .embed-wrapper .share-payment-form .share-icon {
    width: 1.8rem;
  }

  .embed-wrapper .share-payment-form .menu-trigger {
    height: 3rem;
    width: 3rem;
    display: flex;
    justify-content: center;
    align-self: center;
    background: var(--neutral-color);
    border-radius: 5rem;
  }

  .embed-wrapper .share-payment-form .menu-trigger:hover,
  .embed-wrapper .share-payment-form .menu-trigger.is-active {
    background: var(--background-color-secondary);
    cursor: pointer;
  }

  .embed-wrapper .share-payment-form .share-payment-form-menu {
    display: none;
  }

  .embed-wrapper .share-payment-form .share-payment-form-menu.is-opened {
    position: absolute;
    bottom: 4rem;
    right: 0rem;
    display: flex;
    flex-direction: column;
    padding: 0.6rem 0;
    height: auto;
    width: 17rem;
    background: var(--neutral-color);
    border-radius: 0.4rem;
  }

  .embed-wrapper .share-payment-form .share-payment-form-menu.no-img.is-opened {
    border: 0.1rem solid var(--border-color-button);
    bottom: 3.4rem;
    box-shadow: 0px 1px 8px 1px rgba(98, 103, 109, 0.11);
  }

  .embed-wrapper .share-payment-form-menu .menu-item {
    background: transparent;
    display: flex;
    align-items: center;
    font-family: var(--font-bold);
    font-size: 1.05rem;
    padding: 0.7rem 1.2rem;
    color: var(--text-color-primary);
  }

  .embed-wrapper .share-payment-form-menu .menu-item:hover {
    background: var(--background-color-secondary);
  }

  .embed-wrapper .share-payment-form-menu .menu-item-icon {
    width: 1.72rem;
    margin-right: 0.8rem;
  }

  .embed-wrapper .share-payment-form-menu hr.menu-divider {
    padding-top: 0.1rem;
    margin: 0.6rem auto;
    background-color: var(--border-color-button);
    height: auto;
    width: 90%;
  }

  .embed-wrapper .payment-details .payment-price-wrapper {
    width: 100%;
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    flex-wrap: wrap;
    margin-top: 3.2rem;
  }

  .embed-wrapper .payment-details .payment-total-collected-wrapper {
    padding: 0.4rem 1.6rem;
    background: var(--background-color-primary);
    color: var(--text-color-secondary);
    border: 0.1rem solid var(--border-color-button);
    border-radius: 5rem;
    margin-bottom: 0.8rem;
  }

  .embed-wrapper .payment-details .payment-total-collected {
    font-family: var(--font-bold);
  }

  .embed-wrapper .payment-collected-goal .payment-total-collected {
    font-size: 1.45rem;
  }

  .embed-wrapper .payment-details .payment-price {
    font-size: 3.2rem;
    font-family: var(--font-bold);
    margin-top: -1rem;
  }

  .embed-wrapper .payment-details .goal-progress-wrapper {
    width: 62%;
  }

  .embed-wrapper .payment-details .payment-collected-goal {
    margin-bottom: 0.6rem;
  }

  .embed-wrapper .payment-details .progress {
    width: 100%;
    height: 0.6rem;
    border-radius: 30rem;
    margin-bottom: 0 !important;
  }

  .embed-wrapper .payment-details .progress::-webkit-progress-bar {
    background-color: #bddfc7;
  }

  .embed-wrapper .payment-details .progress::-webkit-progress-value {
    background-color: var(--accent-color);
    border-radius: 30rem;
  }

  .embed-wrapper .payment-details .progress::-moz-progress-bar {
    background-color: var(--accent-color);
  }

  .embed-wrapper .payment-details .progress::-ms-fill {
    background-color: var(--accent-color);
    border: none;
  }

  .embed-wrapper .payment-price-wrapper .static-input-group {
    display: flex;
    flex-wrap: nowrap;
    align-items: center;
    margin-bottom: 1rem;
  }

  .embed-wrapper
    .payment-price-wrapper
    .static-input-group
    .static-content:hover,
  .embed-wrapper .payment-price-wrapper .static-input-group .input-text:hover {
    cursor: pointer;
  }

  .embed-wrapper .payment-price-wrapper .static-content {
    display: flex;
    align-items: center;
    padding: 0 1rem;
    border-right-width: 0.5px;
    width: 4rem;
    min-width: 4rem;
    height: 4.4rem;
    font-size: 2rem;
    justify-content: center;
    color: var(--text-color-primary);
    background: var(--background-color-primary);
    border: 0.1rem solid var(--border-color-button);
  }

  .embed-wrapper .payment-price-wrapper .input-text.static-left {
    min-width: 9rem;
    width: 9rem;
    border-left-width: 0.5px;
    text-align: center;
    height: 4.4rem;
    font-size: 2rem;
    font-family: var(--font-bold);
  }

  .embed-wrapper .payment-details .payment-frequency-wrapper {
    width: 100%;
    display: flex;
    flex-direction: column;
    align-items: flex-end;
    margin-bottom: 0.8rem;
  }

  .embed-wrapper .payment-frequency-wrapper .payment-frequency-fixed {
    color: var(--text-color-secondary);
  }

  .embed-wrapper .payment-frequency-wrapper .input-label {
    display: block;
    text-align: right;
  }

  .embed-wrapper .payment-frequency-wrapper .input-text {
    width: 6.4rem;
    margin-right: 0.8rem;
    text-align: center;
  }

  .embed-wrapper .payment-frequency-wrapper .select-option {
    width: 12.8rem;
  }

  .embed-wrapper .payment-details .payment-additional-fee-wrapper {
    border-top: 0.1rem solid var(--border-color-button);
    margin-top: 2.4rem;
  }

  .embed-wrapper .payment-details .payment-additional-fee {
    width: 100%;
    text-align: right;
    margin-top: 1.6rem;
  }

  .embed-wrapper .payment-details .payment-additional-fee-amount {
    font-family: var(--font-bold);
  }

  .embed-wrapper .payment-details .payment-additional-fee-name {
    color: var(--text-color-secondary);
    margin-top: 0.2rem;
  }

  .embed-wrapper .payment-amount-wrapper {
    display: flex;
    flex-wrap: wrap;
    margin-top: 1.6rem;
  }

  .embed-wrapper .payment-amount-wrapper .radio-select {
    display: none;
  }

  .embed-wrapper .payment-amount-wrapper .radio-select-label {
    display: flex;
    width: 9.2rem;
    font-size: 1.25rem;
    justify-content: center;
    align-items: center;
    padding: 0 1rem;
    margin: 0 1rem 1rem 0;
    cursor: pointer;
    height: 4.4rem;
    background: var(--background-color-primary);
    border: 0.1rem solid var(--border-color-button);
    transition: border-color 140ms ease-in-out 0s,
      background 140ms ease-in-out 0s;
  }

  .embed-wrapper .payment-amount-wrapper .radio-select-label:nth-child(8n) {
    margin-right: 0;
  }

  .embed-wrapper
    .payment-amount-wrapper
    .radio-select:checked
    + .radio-select-label,
  .embed-wrapper
    .payment-amount-wrapper
    .radio-select:checked
    + .static-input-group
    .static-content {
    border-color: var(--accent-color);
    background: var(--accent-color);
    color: var(--neutral-color);
  }

  .embed-wrapper
    .payment-amount-wrapper
    .radio-select:checked
    + .static-input-group
    .input-text,
  .embed-wrapper
    .payment-amount-wrapper
    .radio-select
    + .static-input-group
    .input-text:focus {
    border-color: var(--accent-color);
  }

  /* ==== Payment Details Section Styles ==== */
  .embed-wrapper .payment-form {
    padding: 2rem 2rem 2rem 3.9rem;
    border-left: 0.1rem solid var(--border-color-button);
  }

  .embed-wrapper .payment-form .payment-user-details-wrapper {
    margin-bottom: 3.2rem;
    padding: 3.8rem 0 1.2rem;
    border-bottom: 0.1rem solid var(--border-color-button);
  }

  .embed-wrapper .payment-user-details-wrapper .payment-addition-link {
    margin-bottom: 1.6rem;
  }

  .embed-wrapper .payment-form .payment-user-details {
    display: flex;
    align-items: center;
  }

  .embed-wrapper .payment-form .payment-user-avatar {
    width: 4rem;
    height: 4rem;
    border-radius: 0.4rem;
    margin-right: 1.6rem;
  }

  .embed-wrapper .payment-form .payment-user-details-child {
    width: calc(100% - 5.6rem);
  }

  .embed-wrapper .payment-form .payment-user-details-top,
  .embed-wrapper .payment-form .payment-user-details-bottom {
    display: flex;
    justify-content: space-between;
    align-items: center;
    width: 100%;
  }

  .embed-wrapper .payment-form .payment-user-details-top {
    font-size: 1.45rem;
    margin-bottom: 0.2rem;
  }

  .embed-wrapper .payment-form .payment-user-details-bottom {
    color: var(--text-color-secondary);
  }

  .embed-wrapper .payment-form .payment-user-name,
  .embed-wrapper .payment-form .payment-user-email {
    width: 70%;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .embed-wrapper .payment-form .payment-card-details {
    display: flex;
    align-items: center;
  }

  .embed-wrapper .payment-form .payment-card-type-img {
    height: 1.8rem;
    margin-right: 0.6rem;
  }

  .embed-wrapper .payment-form .input-group {
    margin-bottom: 2rem;
    margin-top: 0;
  }

  .embed-wrapper .single-line {
    display: flex;
    justify-content: space-between;
  }

  .embed-wrapper .payment-form .single-line .input-group {
    width: 49%;
  }

  .embed-wrapper .payment-form .single-line .expiry,
  .embed-wrapper .payment-form .single-line .input-icon-group {
    width: 50%;
  }

  .embed-wrapper .input-icon-group {
    position: relative;
    display: flex;
    background: var(--neutral-color);
  }

  .embed-wrapper .input-icon-group .payment-icons-wrapper {
    position: absolute;
    top: 1rem;
    right: 1rem;
    display: flex;
    align-items: center;
  }

  .embed-wrapper .input-icon-group .payment-icons-wrapper.cvc {
    top: 0.4rem;
    right: 1rem;
  }

  .embed-wrapper .payment-icons-wrapper .payment-icon {
    margin-left: 0.4rem;
  }

  .embed-wrapper .payment-icons-wrapper .payment-icon img {
    height: 1.6rem;
  }

  .embed-wrapper .payment-icons-wrapper.cvc .payment-icon img {
    height: 2.5rem;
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

  .embed-footer {
    width: 100%;
    display: flex;
    justify-content: center;
    align-items: center;
    margin-top: 2rem;
    color: var(--text-color-secondary);
  }

  .embed-footer .separator {
    margin: 0 1rem;
  }

  .embed-footer .embed-footer-link {
    text-decoration: underline;
  }

  @media only screen and (max-width: 992px) {
    .embed-wrapper.columns {
      max-width: 48rem;
      min-width: 32rem;
      display: block;
    }

    .embed-wrapper .column {
      width: 100%;
      padding: 2rem;
    }

    .embed-wrapper .payment-details .cover-img {
      height: 16rem;
      width: 100%;
      margin: 0 auto;
      border-radius: 0.4rem;
    }

    .embed-wrapper .payment-details .input-label,
    .embed-wrapper .payment-details .checkbox-group {
      justify-content: center;
    }

    .embed-wrapper .payment-amount-wrapper .radio-select-label:nth-child(8n) {
      margin-right: 1rem;
    }

    .embed-wrapper .payment-amount-wrapper .radio-select-label:nth-child(6n) {
      margin-right: 0;
    }

    .embed-wrapper .payment-header {
      font-size: 1.45rem;
      margin-top: 1rem;
    }

    .embed-wrapper .payment-amount-wrapper {
      justify-content: center;
    }

    .embed-wrapper .payment-form {
      border-left: none;
    }

    .embed-wrapper .payment-form .single-line:not(.payment-card-info) {
      flex-direction: column;
    }

    .embed-wrapper .payment-form .single-line .input-group {
      width: 100%;
    }

    .embed-wrapper .input-text,
    .embed-wrapper .select-option {
      height: 4.2rem;
    }

    .embed-wrapper .input-icon-group .payment-icons-wrapper {
      top: 1.3rem;
    }

    .embed-wrapper .input-icon-group .payment-icons-wrapper.cvc {
      top: 0.9rem;
    }

    .embed-wrapper .payment-form .payment-user-details,
    .embed-wrapper .payment-form .payment-user-details-bottom {
      align-items: flex-start;
    }

    .embed-wrapper .payment-form .payment-user-avatar {
      margin-top: 0.2rem;
    }

    .embed-wrapper .payment-form .payment-card-details {
      flex-direction: column;
      align-items: flex-end;
    }

    .embed-wrapper .payment-form .payment-card-type-img {
      margin-right: 0;
      margin-bottom: 0.6rem;
    }
  }

  @media only screen and (max-width: 350px) {
    .embed-wrapper .payment-details .payment-price-wrapper {
      flex-direction: column;
      align-items: center;
      flex-wrap: nowrap;
    }

    .embed-wrapper .payment-details .payment-total-collected-wrapper {
      margin-bottom: 1.6rem;
    }

    .embed-wrapper .payment-details .payment-frequency-wrapper {
      flex-direction: column;
      align-items: center;
    }

    .embed-wrapper .payment-frequency-wrapper .input-label {
      text-align: center;
    }

    .embed-wrapper .payment-amount-wrapper .radio-select-label {
      margin-right: 1.6rem;
      margin-bottom: 1.6rem;
    }

    .embed-wrapper .payment-amount-wrapper .radio-select-label:nth-child(8n) {
      margin-right: 1.6rem;
      margin-bottom: 1.6rem;
    }

    .embed-wrapper .payment-amount-wrapper .radio-select-label:nth-child(6n) {
      margin-right: 1.6rem;
      margin-bottom: 1.6rem;
    }

    .embed-wrapper .payment-amount-wrapper .radio-select-label:nth-child(4n) {
      margin-right: 0;
    }

    .embed-wrapper .payment-details .payment-additional-fee {
      text-align: center;
    }
  }
`;
