import css from "styled-jsx/css";

export default css.global`
  /*
* Prefixed by https://autoprefixer.github.io
* PostCSS: v8.3.6,
* Autoprefixer: v10.3.1
* Browsers: last 4 version
*/

  @font-face {
    font-family: "Sharp Grotesk";
    font-style: normal;
    font-weight: 300;
    src: url("/fonts/SharpGroteskMedium05.otf");
  }

  @font-face {
    font-family: "Sharp Grotesk";
    font-style: normal;
    font-weight: 600;
    src: url("/fonts/SharpGroteskMedium25.otf");
  }

  @font-face {
    font-family: "Sharp Grotesk";
    font-style: normal;
    font-weight: 500;
    src: url("/fonts/SharpGroteskMedium20.otf");
  }

  @font-face {
    font-family: "Sharp Grotesk";
    font-style: normal;
    font-weight: 400;
    src: url("/fonts/SharpGroteskLight20.otf");
  }

  @font-face {
    font-family: "Sharp Grotesk";
    font-style: normal;
    font-weight: 900;
    src: url("/fonts/SharpGroteskMedium25.otf");
  }

  body,
  .button {
    font-family: "Sharp Grotesk";
  }

  p,
  span,
  a {
    letter-spacing: 0px;
    color: #4f4f4f;
  }

  main.onboarding-wrapper {
    width: 100%;
    background: #fff;
    display: block;
    overflow: auto;
  }

  main.onboarding-wrapper.has-bg {
    background: #f5f5f5;
  }

  .onboarding-container {
    width: 100%;
    padding: 0 5%;
  }

  .onboarding-header {
    text-align: center;
    width: 100%;
  }

  .onboarding-content-flexed {
    position: relative;
    min-height: calc(100vh - 86.8px);
  }

  .onboarding-content-left {
    background: #fff;
    width: 100%;
    height: auto;
    padding: 0 32px;
    z-index: 2;
  }

  .onboarding-content-left.wh-bg {
    background: #fff;
    display: none;
  }

  .onboarding-content-right {
    width: 100%;
    position: relative;
    right: 0;
    top: 0;
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    -webkit-box-pack: center;
    -ms-flex-pack: center;
    justify-content: center;
  }

  .onboarding-content-left.wh-bg ~ .onboarding-content-right {
    width: 100%;
  }

  .onboarding-content-right.t-spaced {
    padding-top: 5rem;
    padding-bottom: 4rem;
  }

  .onboarding-logo {
    margin-bottom: 30px;
    margin-top: 30px;
    width: 45px;
  }

  .onboarding-logo.notop {
    margin-top: 0;
  }

  .onboarding-logo-resp {
    display: block;
    margin-right: auto;
    margin-left: auto;
    margin-bottom: 30px;
    margin-top: 30px;
  }

  .onboarding-main-title {
    font-size: 18px;
    font-weight: var(--font-bold);
    line-height: 1.5;
    letter-spacing: 0.1px;
    margin-bottom: 12px;
    max-width: 320px;
    display: none;
  }

  .onboarding-content-form-card {
    background: #ffffff;
    width: 100%;
    margin: 0 auto;
    padding-left: 32px;
    padding-right: 32px;
    border-radius: 7px;
    position: relative;
  }

  .onboarding-content-form-card.centered {
    text-align: center;
  }

  .onboarding-content-form-card.wider {
    background: #f5f5f5;
  }

  .onboarding-content-form-card.dark {
    background: #000515;
  }

  .onboarding-content-form-card.extended {
    width: 512px;
  }

  .onboarding-content-form-card-inner {
    width: 100%;
    padding-left: 32px;
    padding-right: 32px;
    padding-bottom: 8px;
  }

  .onboarding-input-group .search-icon {
    position: absolute;
    right: 0;
    height: 40px;
    width: 50px;
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    -webkit-box-pack: center;
    -ms-flex-pack: center;
    justify-content: center;
  }

  .onboarding-content-form-card h3 {
    font-size: 20px;
    font-weight: 600;
    margin-bottom: 4px;
    text-align: center;
    letter-spacing: -1px;
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    -webkit-box-pack: center;
    -ms-flex-pack: center;
    justify-content: center;
  }

  .dark .onboarding-content-form-card h3 {
    color: #fff;
  }

  .onboarding-content-form-card h3.no-sub {
    margin-bottom: 32px;
  }

  .onboarding-content-form-card h3 {
    font-size: 28px;
    font-weight: 900;
    margin-bottom: 0.8rem;
    text-align: center;
    letter-spacing: -1px;
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    -webkit-box-pack: center;
    -ms-flex-pack: center;
    justify-content: center;
    line-height: 1.4;
    font-family: "Sharp grotesk" !important;
    font-weight: bold;
  }

  .onboarding-content-form-sub {
    text-align: center;
    font-size: 14px;
    margin-bottom: 28px;
    line-height: 1.8;
    margin-left: auto;
    margin-right: auto;
    max-width: 426px;
  }

  .onboarding-content-form-sub.wide {
    max-width: unset;
  }

  .onboarding-content-form-sub.longer {
    max-width: 264px;
    margin-left: auto;
    margin-right: auto;
  }

  .onboarding-content-form-sub a {
    font-weight: 600;
    color: #000515;
  }

  .onboarding-content-form-sub a:hover {
    color: var(--link-color-hover);
  }

  .onboarding-content-form-card.wide {
    width: 100%;
  }

  .onboarding-content-form-card.t-padded {
    margin-top: 0px;
    padding: 0;
  }

  .onboarding-content-form-card.t-padded.has-bg {
    background: #f5f5f5;
  }

  .onboarding-content-wrapper {
    margin: 45px 0;
    min-width: 100%;
  }

  .onboarding-content-wrapper.no-margin {
    margin: 0;
    width: 100%;
  }

  .onboarding-verification-input .input-text {
    width: 100%;
    height: 3.4rem;
    color: var(--text-color-primary);
    -webkit-appearance: none;
    -moz-appearance: textfield;
    padding: 0 1rem;
    border: 0.1rem solid var(--border-color-primary);
    border-radius: 0rem;
    -webkit-transition: border-color 140ms ease-in-out 0s;
    -o-transition: border-color 140ms ease-in-out 0s;
    transition: border-color 140ms ease-in-out 0s;
  }

  .onboarding-verification-input .input-text {
    height: 5.6rem;
    font-size: 2.4rem;
    width: 6.1rem;
    text-align: center;
  }

  .onboarding-code {
    font-weight: var(--font-bold);
    text-align: center;
    color: #000;
    font-size: 16px;
  }

  .onboarding-verification-input .input-text:first-child {
    border-radius: 0.4rem 0 0 0.4rem;
    border-right: transparent;
  }

  .onboarding-verification-input .input-text {
    border-right: transparent;
  }

  .onboarding-verification-input .input-text:last-child {
    border-radius: 0 0.4rem 0.4rem 0;
    border-right: 0.1rem solid var(--border-color-primary);
  }

  .onboarding-verification-input {
    -webkit-box-pack: center;
    -ms-flex-pack: center;
    justify-content: center;
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
  }

  .onboarding-verification-input .input-text:focus {
    border: 2px solid #000515 !important;
  }

  .onboarding-main-sub-title {
    max-width: 360px;
    line-height: 1.5;
    font-size: 15px;
    display: none;
  }

  .onboarding-main-illustration {
    margin-top: 2rem;
    max-width: 300px;
    margin-left: auto;
    margin-right: auto;
  }

  .onboarding-main-illustration.inverted {
    transform: rotateY(-180deg);
  }

  a.onboarding-custom-btn {
    width: 425px;
    height: 42px;
    border: 1px solid #bdbdbd;
    border-radius: 6px;
    display: block;
    color: #333333 !important;
    font-size: 13px;
    font-weight: 600;
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    -webkit-box-pack: center;
    -ms-flex-pack: center;
    justify-content: center;
    /* margin-bottom: 16px; */
    position: relative;
    -webkit-transition: all 0.4s linear;
    -o-transition: all 0.4s linear;
    transition: all 0.4s linear;
    white-space: nowrap;
    overflow: hidden;
    font-weight: 500;
  }

  a.onboarding-custom-btn.google {
    width: 100%;
    margin-right: 8px;
    -webkit-transition: all 0.4s ease-in-out;
    -o-transition: all 0.4s ease-in-out;
    transition: all 0.4s ease-in-out;
  }

  a.onboarding-custom-btn.office {
    width: 100%;
    -webkit-transition: all 0.4s ease-in-out;
    -o-transition: all 0.4s ease-in-out;
    transition: all 0.4s ease-in-out;
    margin-top: 1rem;
  }

  .onboarding-custom-btn.office {
    font-size: 13px;
    font-weight: 500;
  }

  /* a:link.onboarding-custom-btn.office:hover {
  width: 365px;
} */

  a.onboarding-custom-btn.office:hover span {
    opacity: 1;
  }

  a:visited.onboarding-custom-btn {
    color: #fff;
  }

  a.onboarding-custom-btn.button.is-dark span {
    color: #fff !important;
  }

  a.onboarding-custom-btn.button.is-dark {
    border-radius: 55px;
    width: 100% !important;
  }

  div.onboarding-custom-btn.office {
    opacity: 1;
    -webkit-transition: all 0.4s ease-in-out;
    -o-transition: all 0.4s ease-in-out;
    transition: all 0.4s ease-in-out;
    margin-top: 1rem;
    display: block;
    height: 40px;
    position: relative;
    border: 1px solid #bdbdbd;
    font-size: 13px;
    font-weight: 500;
    white-space: nowrap;
    cursor: pointer;
    border-radius: 6px;
  }

  div.onboarding-custom-btn.office span {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    position: absolute;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    -webkit-box-pack: center;
    -ms-flex-pack: center;
    justify-content: center;
    opacity: 1;
    -webkit-transition: all 0.4s linear;
    -o-transition: all 0.4s linear;
    transition: all 0.4s linear;
    height: 40px;
    width: 100%;
  }

  /* a.onboarding-custom-btn.button.is-dark.office span {
  color: #fff !important;
} */

  .onboarding-input-group label {
    display: block;
    margin-bottom: 8px;
    font-size: 1.3rem;
    font-weight: 500;
    letter-spacing: 0;
  }

  .onboarding-input-group {
    margin-bottom: 24px;
    position: relative;
  }

  .onboarding-input-group .help {
    font-size: 12px;
  }

  .onboarding-input-group.no-bt-space {
    margin-bottom: 0;
  }

  .onboarding-input-group.hide {
    display: none;
  }

  .onboarding-icon {
    height: 32px;
    width: 32px;
    border-radius: 3px;
    position: absolute;
    left: 6px;
    top: 50%;
    -webkit-transform: translateY(-50%);
    -ms-transform: translateY(-50%);
    transform: translateY(-50%);
  }

  .onboarding-submit-container {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    -webkit-box-pack: justify;
    -ms-flex-pack: justify;
    justify-content: space-between;
    margin-top: 32px;
  }

  .onboarding-submit-container.t-space {
    margin-top: 54px;
  }

  .onboarding-submit-container .button {
    width: 100%;
    height: 50px;
    font-size: 14px;
    font-weight: 600;
    border-radius: 6px;
  }

  .onboarding-submit-container .button.is-full,
  .button.is-full {
    width: 100%;
    height: 45px;
    margin-top: 1rem;
    font-weight: 500;
  }

  .onboarding-submit-container span {
    font-size: 13px;
  }

  .onboarding-submit-container span a {
    font-weight: 600;
    color: #333333 !important;
  }

  .onboarding-form-divider {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-pack: center;
    -ms-flex-pack: center;
    justify-content: center;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    height: 1px;
    width: 187px;
    background: #e0e0e0;
    position: relative;
    margin: 38px auto;
  }

  .onboarding-form-wrapper {
    margin-bottom: 32px;
  }

  .onboarding-input-container button.button.is-dark.is-outlined {
    height: 45px;
    width: 100%;
    font-weight: var(--font-bold);
    border: 1px solid #a4a4a4;
  }

  .onboarding-input-container button.button:nth-child(1) {
    margin-bottom: 8px;
  }

  .onboarding-form-divider.full {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-pack: center;
    -ms-flex-pack: center;
    justify-content: center;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    height: 1px;
    width: 100%;
    position: relative;
    margin: 32px auto 0 auto;
  }

  .onboarding-form-divider span {
    position: absolute;
    top: 50%;
    display: inline-block;
    background: #fff;
    left: 50%;
    -webkit-transform: translate(-50%, -50%);
    -ms-transform: translate(-50%, -50%);
    transform: translate(-50%, -50%);
    font-size: 12px;
    text-transform: uppercase;
    color: #828282;
    padding: 8px;
    font-weight: 600;
  }

  .onboarding-form-control {
    height: 45px;
    background: #fff;
    display: block;
    border-radius: 5px;
    width: 100%;
    border: 1px solid #cacaca;
    -webkit-transition: all 0.15s linear;
    -o-transition: all 0.15s linear;
    transition: all 0.15s linear;
    padding: 0 1.2rem;
    font-family: "Sharp grotesk", sans-serif;
  }

  .onboarding-form-control.select {
    padding-left: 0;
    padding-right: 0;
    height: 45px;
    -webkit-appearance: none;
    border: 0px solid #000;
  }

  .onboarding-form-control.textarea {
    -webkit-box-shadow: none;
    box-shadow: none;
    padding-top: 12px;
    padding-bottom: 12px;
    font-family: "Sharp grotesk", sans-serif;
    font-size: 13.6px;
  }

  .onboarding-form-control.textarea::-webkit-input-placeholder {
    color: #919191;
  }

  .onboarding-form-control.textarea::-moz-placeholder {
    color: #919191;
  }

  .onboarding-form-control.textarea:-ms-input-placeholder {
    color: #919191;
  }

  .onboarding-form-control.textarea::-ms-input-placeholder {
    color: #919191;
  }

  .onboarding-form-control.textarea::placeholder {
    color: #919191;
  }

  .onboarding-form-control.textarea:focus {
    outline: none;
  }

  .onboarding-input-grouped {
    display: grid;
    grid-template-columns: 1fr 1fr;
    position: relative;
    margin-bottom: 24px;
    gap: 0px 12px;
  }

  .onboarding-input-grouped-inner span {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
  }

  .onboarding-input-inner-wrapper:nth-child(2) {
    width: 50%;
    margin-left: 8px;
  }

  .onboarding-input-info {
    font-size: 1.29rem;
    padding-top: 0.6rem;
    display: inline-block;
  }

  .onboarding-input-inner-wrapper {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-flex: 1;
    -ms-flex: 1;
    flex: 1;
    -webkit-box-orient: vertical;
    -webkit-box-direction: normal;
    -ms-flex-direction: column;
    flex-direction: column;
  }

  .onboarding-half-input-wrapper {
    -webkit-box-flex: 1;
    -ms-flex: 1;
    flex: 1;
  }

  .onboarding-half-input-wrapper:nth-child(2) {
    margin-left: 8px;
    -webkit-box-flex: 1;
    -ms-flex: 1;
    flex: 1;
  }

  .onboarding-input-grouped .onboarding-form-control:nth-child(1) {
    margin-bottom: 16px;
  }

  .onboarding-input-grouped .onboarding-form-control {
    margin-top: 0;
    margin-bottom: 0;
  }

  .onboarding-input-group ~ .button {
    width: 100%;
    height: 45px;
  }

  .onboarding-foot-text {
    text-align: center;
    margin-top: 2rem;
    margin-bottom: 2rem;
    font-size: 14px;
    font-weight: var(--font-regular);
    width: 100%;
  }

  .onboarding-foot-text.no-mb {
    margin-bottom: 0;
    margin-top: 1rem;
  }

  .onboarding-foot-text.slim {
    margin-top: 1rem;
    margin-bottom: 0rem;
  }

  .onboarding-foot-text a {
    color: #000515;
    font-weight: var(--font-bold);
  }

  .dark .onboarding-foot-text a {
    color: #fff;
    font-weight: var(--font-bold);
  }

  .onboarding-foot-text a {
    color: #000515;
    font-weight: var(--font-bold);
    font: 14;
  }

  .onboarding-foot-text a:hover {
    color: var(--link-color-hover);
  }

  .onboarding-hint-line {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: start;
    -ms-flex-align: start;
    align-items: flex-start;
    -webkit-box-pack: justify;
    -ms-flex-pack: justify;
    justify-content: space-between;
    -ms-flex-wrap: wrap;
    flex-wrap: wrap;
    margin-top: 30px;
  }

  .onboarding-hint-line span {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    margin-bottom: 6px;
    font-size: 12px;
    font-weight: 400;
    font-family: "Sharp grotesk", sans-serif;
  }

  .onboarding-hint-line span.passed {
    color: #00b458;
    font-weight: var(--font-medium);
  }

  .onboarding-hint-line span::before {
    content: "";
    background: #333;
    display: block;
    height: 6px;
    width: 6px;
    border-radius: 50%;
    margin-right: 14px;
  }

  .onboarding-hint-line span.passed::before {
    width: 12px;
    height: 6px;
    border-radius: 1px;
    background: white;
    border-left: 2.5px solid #6ece9d;
    border-bottom: 2.5px solid #6ece9d;
    -webkit-transform: rotate(-45deg);
    -ms-transform: rotate(-45deg);
    transform: rotate(-45deg);
    -webkit-transform-origin: center;
    -ms-transform-origin: center;
    transform-origin: center;
    margin-bottom: 3px;
    margin-right: 8px;
  }

  select:invalid {
    color: gray;
  }

  /* .onboarding-input-grouped .option {
   background-color: #f5f5f5;
} */

  .onboarding-form-control:focus {
    outline: none;
    border: 2px solid #000515;
  }

  .onboarding-form-control.has-error {
    border-color: #ec3c03;
    color: #db0202;
  }

  .help.is-danger {
    font-size: 1.3rem !important;
    color: #db0202 !important;
  }

  .onboarding-form-control.is-danger {
    border-color: #ec3c03;
    color: #db0202;
  }

  .onboarding-form-control-err-feedback {
    color: #ec3c03;
    display: block;
    font-weight: var(--font-medium);
    line-height: 1;
    margin-top: 8px;
    margin-bottom: 1rem;
    font-size: 12px;
    letter-spacing: 0px;
  }

  .onbaording-content-right form a:link.button {
    height: 4rem;
    width: 100%;
    margin-top: 0.8rem;
  }

  .onboarding-info-text {
    text-align: center;
    margin-top: 2.4rem;
  }

  .onboarding-info-text a:link {
    font-weight: 600;
    text-decoration: underline;
    color: #000515;
  }

  .onboarding-progress-bar {
    height: 7px;
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-pack: justify;
    -ms-flex-pack: justify;
    justify-content: space-between;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    position: relative;
    margin: 42px auto 16px auto;
    width: 282px;
  }

  .onboarding-progress-bar span {
    width: 24%;
    height: 6px;
    display: block;
    background: #e0e0e0;
    border-radius: 8px;
  }

  .onboarding-progress-bar span.done {
    background: #6ece9d;
  }

  /* .onboarding-progress-bar span.in-progress {
  background: #ffe7aa;
} */

  .onboarding-progress-bar-label {
    padding-top: 0.8rem;
    font-weight: 600;
  }

  .onboarding-footer {
    text-align: center;
    padding: 1.6rem 0;
  }

  .onboarding-footer p a:link,
  .onboarding-footer p a:visited {
    font-weight: 600;
    text-decoration: underline;
    color: #000515;
  }

  .onbaording-invite-option {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    background: #fff;
    width: 100%;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    padding: 16px;
    border-radius: 6px;
    border: 1px solid #e0e0e0;
    cursor: pointer;
    height: 100%;
    min-height: 116px;
    position: relative;
  }

  .onbaording-invite-option span {
    font-weight: var(--font-regular);
  }

  .onbaording-invite-option.active {
    border: 2px inset #333333;
  }

  [type="radio"]:checked,
  [type="radio"]:not(:checked) {
    position: absolute;
    left: -9999px;
  }

  .onboarding-radio-content {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-pack: justify;
    -ms-flex-pack: justify;
    justify-content: space-between;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    letter-spacing: 0;
    position: absolute;
    top: 0;
    bottom: 0;
    width: 100%;
    left: 0;
    right: 0;
    justify-content: flex-start;
    padding-left: 16px;
    padding-right: 16px;
    cursor: pointer;
  }

  .onboarding-radio-content h5 {
    font-weight: 500;
    margin-bottom: 0.4rem;
    font-size: 1.5rem;
  }

  .onboarding-radio-content h5 {
    font-size: 1.5rem;
  }

  .onbaording-option-tab {
    margin-bottom: 16px;
  }

  .onbaording-option-tab input:checked + .onboarding-radio-content:before {
    -webkit-box-shadow: inset 0 0 0 7px #fff;
    box-shadow: inset 0 0 0 7px #fff;
    background: #4f4f4f;
    border: 1px solid #4f4f4f;
  }

  input:checked + .onboarding-new-label:before {
    -webkit-box-shadow: inset 0 0 0 4px #fff;
    box-shadow: inset 0 0 0 4px #fff;
    background: #4f4f4f;
    border: 1px solid #4f4f4f;
  }

  .onbaording-option-tab .onboarding-radio-content:before {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -ms-flex-negative: 0;
    flex-shrink: 0;
    content: "";
    background-color: #fff;
    width: 50px;
    height: 50px;
    border-radius: 50%;
    margin-right: 1.6rem;
    -webkit-transition: 0.25s ease;
    -o-transition: 0.25s ease;
    transition: 0.25s ease;
    -webkit-box-shadow: inset 0 0 0 0.1px #e0e0e0;
    box-shadow: inset 0 0 0 0.1px #e0e0e0;
    border: 1px solid #bdbdbd;
  }

  .onboarding-new-label {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    margin-right: 1.6rem;
    margin: 1rem 1.6rem 1rem 0;
  }

  .onboarding-new-label:before {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    content: "";
    background-color: #fff;
    width: 20px;
    height: 20px;
    border-radius: 50%;
    margin-right: 0.6rem;
    -webkit-transition: 0.25s ease;
    -o-transition: 0.25s ease;
    transition: 0.25s ease;
    -webkit-box-shadow: inset 0 0 0 0.1px #e0e0e0;
    box-shadow: inset 0 0 0 0.1px #e0e0e0;
    border: 1px solid #bdbdbd;
  }

  .onboarding-input-grouped-inner-nested {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
  }

  .onboarding-input-grouped-inner {
    margin: 1rem 0;
  }

  .onboarding-btn-group {
    text-align: center;
    margin-top: 3rem;
  }

  span.onboarding-input-icon {
    position: absolute;
    top: 28px;
    height: 45px;
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    width: 36px;
    right: 0;
    z-index: 6;
    cursor: pointer;
  }

  span.onboarding-input-icon img {
    display: none;
  }

  span.onboarding-input-icon img.active {
    display: block;
  }

  .onboarding-btn-group .button {
    height: 4rem;
    width: 100%;
    margin-top: 0.8rem;
  }

  .button {
    font-size: 1.3rem !important;
  }

  .onboarding-btn-outline-container {
    margin-top: 2rem;
  }

  .onboarding-btn-outline-container a {
    font-weight: 600;
    color: #000515;
  }

  .onboarding-dynamic-input-container {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -ms-flex-wrap: wrap;
    flex-wrap: wrap;
    max-width: 600px;
    min-height: 100px;
    background: #fff;
    border: 1px solid #e0e0e0;
    border-radius: 5px;
    padding: 8px 12px;
    margin: 1rem auto 1rem auto;
  }

  .onboarding-dynamic-input-container.hide {
    display: none;
  }

  .onboarding-skip {
    position: absolute;
    top: 45px;
    right: 56px;
    font-size: 14px;
    font-weight: 600;
    color: #000515;
    z-index: 55;
  }

  .onboarding-dynamic-cancel {
    cursor: pointer;
    margin-left: 1rem;
    width: 16px;
  }

  .onboarding-dynamic-input {
    border: 0;
    padding: 0 1.5rem;
    height: 25px;
    font-family: "Atlas", sans-serif;
    font-size: 12px;
    -webkit-box-flex: 1;
    -ms-flex: 1;
    flex: 1;
  }

  .onboarding-dynamic-item {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-pack: justify;
    -ms-flex-pack: justify;
    justify-content: space-between;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    background: #fff;
    border-radius: 32px;
    padding: 4px 8px;
    height: 25px;
    font-size: 1.1rem;
    letter-spacing: 0;
    border: 0.1rem solid var(--border-color-button);
  }

  .onboarding-notif-txt {
    text-align: center;
    margin-top: 5rem;
    line-height: 1.6;
    font-size: 1.4rem;
  }

  .onboarding-notif-txt a {
    font-weight: 600;
    color: #000515;
  }

  .onboarding-notif-txt a:hover {
    color: var(--link-color-hover);
  }

  .onboarding-work-list-container {
    height: calc(100vh - 237.2px);
    width: 100%;
    overflow: auto;
    padding: 32px calc(32px - 1rem);
  }

  a.onboarding-work-item {
    height: auto;
    width: 189px;
    background: #fff;
    border: 2px solid #e0e0e0;
    padding: 20px 24px;
    border-radius: 8px;
    display: block;
  }

  a.onboarding-work-item:hover {
    border: 2px inset #000515;
  }

  .onboarding-work-item-title {
    color: #000515;
  }

  a.onboarding-work-item:nth-child(8n + 2) .onboarding-work-avatar {
    background: #6fcf978f;
    color: #219653;
  }

  a.onboarding-work-item:nth-child(8n + 3) .onboarding-work-avatar {
    background: #eedaf5;
    color: #9b51e0;
  }

  a.onboarding-work-item:nth-child(8n + 4) .onboarding-work-avatar,
  a.onboarding-work-item:nth-child(4) .onboarding-work-avatar {
    background: #c9defa;
    color: #2f80ed;
  }

  a.onboarding-work-item:nth-child(8n + 5) .onboarding-work-avatar {
    background: #faebbc;
    color: #f2994a;
  }

  a.onboarding-work-item:nth-child(8n + 6) .onboarding-work-avatar {
    background: #fad3d3;
    color: #eb5757;
  }

  a.onboarding-work-item:nth-child(8n + 7) .onboarding-work-avatar {
    background: #e3f4fa;
    color: #1195b9;
  }

  a.onboarding-work-item:nth-child(8n) .onboarding-work-avatar {
    background: #ebf8ca;
    color: #6f9a00;
  }

  a.onboarding-work-item:nth-child(9n) .onboarding-work-avatar {
    background: #fde4fe;
    color: #f260ff;
  }

  a.onboarding-work-add-btn {
    background: #f4f4f4;
    height: auto;
    width: 189px;
    border: 1px dashed #828282;
    border-radius: 8px;
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    -webkit-box-pack: center;
    -ms-flex-pack: center;
    justify-content: center;
    -webkit-box-orient: vertical;
    -webkit-box-direction: normal;
    -ms-flex-direction: column;
    flex-direction: column;
  }

  a.onboarding-work-add-btn:hover {
    background: #ededed;
    transition: background 0.3s ease-in-out;
    border: 2px solid #000515;
  }

  .onboarding-work-avatar {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    -webkit-box-pack: center;
    -ms-flex-pack: center;
    justify-content: center;
    font-size: 28px;
    font-weight: var(--font-black);
    background: #f5f5f5;
    border-radius: 50%;
    height: 60px;
    width: 60px;
    margin-left: auto;
    margin-right: auto;
  }

  .onboarding-work-avatar-plus {
    font-size: 58px;
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    font-weight: 300;
    -webkit-box-pack: center;
    -ms-flex-pack: center;
    justify-content: center;
    margin-left: auto;
    margin-right: auto;
    background: transparent;
    line-height: 1;
    margin-top: -14px;
    color: #000515;
  }

  .onboarding-work-desc {
    color: #828282;
    text-align: center;
    margin-left: auto;
    margin-right: auto;
    display: block;
  }

  .onboarding-work-item-title {
    font-size: 1.5rem;
    text-align: center;
    margin: 16px 0 8px 0;
    font-weight: 500;
    max-width: 140px;
    text-overflow: ellipsis;
    overflow: hidden;
    white-space: NOWRAP;
  }

  .onboarding-inline-p {
    font-size: 15px;
    line-height: 1.8;
    margin-bottom: 8px;
  }

  .onboarding-styled-list {
    margin-top: 32px;
  }

  .onboarding-styled-list li {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    font-weight: var(--font-medium);
    font-size: 14px;
    border: 1px solid #e0e0e0;
    height: 50px;
    border-radius: 5px;
    padding: 0 16px;
    margin-bottom: 16px;
  }

  .onboarding-styled-list li span {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    -webkit-box-pack: center;
    -ms-flex-pack: center;
    justify-content: center;
    height: 24px;
    width: 24px;
    border-radius: 50%;
    border: 1px solid #e0e0e0;
    margin-right: 16px;
    font-weight: var(--font-bold);
  }

  .coupon-styled-container {
    background: #f5f5f5;
    border: 1px dotted #bdbdbd;
    width: 100%;
    height: 92px;
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    -webkit-box-pack: center;
    -ms-flex-pack: center;
    justify-content: center;
    border-radius: 6px;
    margin-top: 24px;
    margin-bottom: 16px;
  }

  .coupon-styled-container h6 {
    font-size: 14px;
    font-weight: var(--font-medium);
    text-align: center;
  }

  .coupon-styled-container p {
    font-size: 22px;
    font-weight: var(--font-bold);
    text-align: center;
  }

  .onboarding-work-inner-wrapper {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: stretch;
    -ms-flex-align: stretch;
    align-items: stretch;
    -webkit-box-pack: center;
    -ms-flex-pack: center;
    justify-content: center;
    -ms-flex-wrap: wrap;
    flex-wrap: wrap;
  }

  a.onboarding-work-item,
  a.onboarding-work-add-btn {
    margin-right: 1rem;
    margin-left: 1rem;
    margin-bottom: 1rem;
    width: 100%;
    min-height: 164.8px;
  }

  .onboarding-navigation-wrappper .button {
    height: 40px;
    padding-left: 2.6rem;
    padding-right: 2.6rem;
    color: #000515;
    font-weight: var(--font-bold);
  }

  .onboarding-navigation-wrappper .button:hover {
    border: 1px solid #000515;
  }

  .onboarding-nav-back-buttond {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
  }

  .onboarding-nav-back-button-link {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    height: 40px;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    font-weight: var(--font-bold);
    color: #000515;
  }

  .onboarding-navigation-wrappper {
    height: 40px;
    width: 100%;
    top: 0;
    right: 0;
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    -webkit-box-pack: justify;
    -ms-flex-pack: justify;
    justify-content: space-between;
    position: absolute;
    padding: 0rem 3rem;
    margin: 2rem 0;
  }

  .relay-modal .onboarding-modal-top {
    padding-top: 32px;
  }

  .onboarding-content-form-card.err h3 {
    font-size: 22px;
    margin-left: auto;
    margin-right: auto;
    max-width: 300px;
  }

  @media only screen and (min-device-width: 576px) {
    .onboarding-content-form-card {
      min-width: 436px;
    }

    .onboarding-content-wrapper {
      min-width: 80%;
    }

    .onboarding-input-grouped {
      display: grid;
    }

    .onboarding-input-grouped .onboarding-form-control ~ .onboarding-form-control {
      margin-left: 8px;
    }

    .onboarding-input-grouped .onboarding-form-control:nth-child(1) {
      margin-bottom: 0px;
    }

    a.onboarding-work-item,
    a.onboarding-work-add-btn {
      width: 189px;
    }
  }

  @media only screen and (min-device-width: 685px) {
    .onboarding-content-form-card-inner {
      width: 607px;
      margin: 0 auto;
      padding-bottom: 8px;
      padding: 0;
    }

    .onboarding-work-inner-wrapper {
      display: -ms-grid;
      display: grid;
      -ms-grid-columns: 1fr 20px 1fr 20px 1fr;
      grid-template-columns: 1fr 1fr 1fr;
      grid-gap: 20px;
      width: 607px;
      margin: 0 auto;
    }

    a.onboarding-work-item,
    a.onboarding-work-add-btn {
      margin: 0;
    }
  }

  @media only screen and (max-width: 768px) {
    div.onboarding-custom-btn.office {
      width: 100% !important;
    }
  }

  @media only screen and (min-device-width: 768px) {
    .onbaording-content-left,
    .onbaording-content-right {
      width: 40%;
    }

    a.onboarding-custom-btn.office {
      width: 52px;
      opacity: 1;
      -webkit-transition: all 0.4s ease-in-out;
      -o-transition: all 0.4s ease-in-out;
      transition: all 0.4s ease-in-out;
      margin-top: 0;
    }

    a.onboarding-custom-btn.office span {
      opacity: 0;
      -webkit-transition: all 0.6s ease-in-out;
      -o-transition: all 0.6s ease-in-out;
      transition: all 0.6s ease-in-out;
    }

    a.onboarding-custom-btn.google span {
      opacity: 1;
      -webkit-transition: all 0.6s ease-in-out;
      -o-transition: all 0.6s ease-in-out;
      transition: all 0.6s ease-in-out;
    }

    .onboarding-signup-btn-container {
      display: -webkit-box;
      display: -ms-flexbox;
      display: flex;
      -webkit-box-align: center;
      -ms-flex-align: center;
      align-items: center;
      -webkit-box-pack: justify;
      -ms-flex-pack: justify;
      justify-content: space-between;
    }

    .onboarding-main-title {
      display: block;
    }

    .onboarding-main-sub-title {
      display: block;
    }

    .onboarding-content-left {
      background: #f5f5f5;
      width: 345px;
      height: auto;
      padding: 0 32px;
      z-index: 2;
      box-sizing: border-box;
    }

    .onboarding-content-right {
      width: calc(100% - 345px);
      position: absolute;
      right: 0;
      top: 0;
      min-height: 100vh;
    }

    .onboarding-content-left {
      /* background: #f5f5f5;
    width: 345px;
    height: 100vh; */
      padding: 54px;
      /* position: fixed;
    left: 0;
    top: 0;
    z-index: 2; */
    }

    .onboarding-content-form-card {
      width: 426px;
    }

    .onboarding-content-form-card.wider {
      width: 560px;
      background: #fff;
    }

    .onboarding-content-left {
      height: 100vh;
    }

    .onboarding-content-left {
      position: fixed;
      left: 0;
      top: 0;
    }

    .onboarding-main-illustration {
      width: 100%;
    }

    div.onboarding-custom-btn.office:hover span {
      opacity: 1;
    }

    div.onboarding-custom-btn.office span {
      opacity: 0;
    }

    div.onboarding-custom-btn.office {
      width: 52px;
      margin-top: 0;
    }
  }

  @media only screen and (min-device-width: 992px) {
    .onboarding-container {
      max-width: 900px;
      margin: 0 auto;
      padding: 0;
    }

    .onboarding-content-form-card {
      padding: 0;
    }

    .onboarding-content-left.wh-bg {
      display: block;
    }

    .onboarding-content-left.wh-bg ~ .onboarding-content-right {
      width: calc(100% - 345px);
    }

    .onboarding-content-form-card.t-padded {
      margin-top: 100px;
    }

    .onboarding-logo-resp {
      display: none;
    }

    .onboarding-work-list-container {
      height: calc(100vh - 237.2px);
      width: 100%;
      overflow: auto;
      padding: 32px 0;
    }
  }

  @media only screen and (min-width: 1200px) {
    .onboarding-container {
      max-width: 950px;
      margin: 0 auto;
    }

    .onboarding-main-illustration {
      margin-top: 2rem;
      -webkit-transform: translateX(5%);
      -ms-transform: translateX(5%);
      transform: translateX(5%);
      width: 480px;
      z-index: 2;
      position: relative;
      max-width: unset;
    }

    .onboarding-main-illustration .workspace-3 {
      width: 390px;
      margin-top: 0;
      -webkit-transform: translateX(20%);
      -ms-transform: translateX(20%);
      transform: translateX(20%);
    }

    .onboarding-main-illustration.partner {
      margin-top: 2rem;
      -webkit-transform: translateX(15%);
      -ms-transform: translateX(15%);
      transform: translateX(15%);
      width: 380px;
    }

    .onboarding-main-illustration.work-space {
      margin-top: 2rem;
      width: 400px;
      -webkit-transform: translateX(0%);
      -ms-transform: translateX(0%);
      transform: translateX(0%);
    }

    .onboarding-main-illustration.twofa {
      margin-top: 7rem;
      width: 300px;
      -webkit-transform: translateX(25%);
      -ms-transform: translateX(25%);
      transform: translateX(25%);
    }

    .onboarding-main-illustration.cancel-sub {
      margin-top: 7rem;
      width: 360px;
      -webkit-transform: translateX(25%);
      -ms-transform: translateX(25%);
      transform: translateX(25%);
    }

    .onboarding-main-illustration.twofa {
      margin-top: 7rem;
      width: 300px;
      -webkit-transform: translateX(25%);
      -ms-transform: translateX(25%);
      transform: translateX(25%);
    }

    .onboarding-main-illustration.twofa-2 {
      margin-top: 9rem;
      width: 350px;
      -webkit-transform: translateX(25%);
      -ms-transform: translateX(25%);
      transform: translateX(25%);
    }

    .onboarding-main-illustration.workspace-2 {
      margin-top: 0rem;
      width: 300px;
      -webkit-transform: translateX(34%);
      -ms-transform: translateX(34%);
      transform: translateX(34%);
    }

    .onboarding-main-illustration.step-two {
      margin-top: 0;
      width: 400px;
    }

    .onboarding-main-illustration.f-pwd {
      margin-top: 2rem;
      width: 400px;
    }

    .onboarding-main-illustration.step-four {
      width: 450px;
      -webkit-transform: translateX(0%);
      -ms-transform: translateX(0%);
      transform: translateX(0%);
    }

    .onboarding-main-illustration.vert-ct {
      margin-top: 9rem;
      -webkit-transform: translateX(15%);
      -ms-transform: translateX(15%);
      transform: translateX(15%);
      width: 370px;
    }

    .onboarding-main-illustration.work-space {
      -webkit-transform: translateX(8%);
      -ms-transform: translateX(8%);
      transform: translateX(8%);
    }
  }

  .onboarding-number-wrapper {
    background: #f5f5f5;
    padding: 16px;
    font-size: 1.6rem;
    font-weight: var(--font-bold);
    text-align: center;
    border-radius: 6px;
  }

  @media only screen and (min-width: 1400px) {
    .onboarding-container {
      max-width: 1100px;
      margin: 0 auto;
    }
  }

  @media only screen and (max-height: 750px) {
    .onboarding-main-illustration.inverted {
      transform: rotateY(-180deg) translateY(-3rem);
    }
  }

  .select:not(.is-multiple):not(.is-loading)::after {
    display: none;
  }

  label {
    display: block;
    margin-bottom: 8px;
    font-size: 1.3rem;
    font-weight: 500;
    letter-spacing: 0;
  }

  .react-tags__selected {
    flex-wrap: wrap;
  }

  .spin-gif {
    width: 24px;
    margin-bottom: 32px;
  }

  .relay-modal.welcome-modal .onboarding-text-wrapper .onboarding-header.left {
    font-weight: 700;
    font-family: "Sharp grotesk";
    text-align: left;
  }

  .relay-modal.welcome-modal .onboarding-text-wrapper .onboarding-info {
    font-size: 1.4rem !important;
    font-family: "Atlas";
  }

  .relay-modal .relay-modal-footer .button:not(.send-options) {
    font-family: "Atlas";
  }

  .buy-numbers-side-content-body .button {
    min-width: 285px;
  }
`;
