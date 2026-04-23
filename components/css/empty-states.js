import css from "styled-jsx/css";

export default css.global`
  /*
* Prefixed by https://autoprefixer.github.io
* PostCSS: v8.3.6,
* Autoprefixer: v10.3.1
* Browsers: last 4 version
*/

  /*Empty States Styles*/
  .illustration-wrapper {
    height: 100%;
    width: 100%;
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
    text-align: center;
    background: #f5f5f5;
  }

  .tasks-tab-wrapper.no-bg .illustration-wrapper {
    background: transparent;
  }

  .illustration-wrapper.empty-state {
    height: calc(100vh - 360px);
    border-radius: 6px;
  }

  .illustration-wrapper.mid {
    height: 16rem;
  }

  .illustration-wrapper .empty-state-illustration {
    height: 30rem;
  }

  .illustration-wrapper .empty-state-header {
    font-weight: var(--font-regular);
    font-size: 1.3rem;
    margin-top: 1rem;
    max-width: 42rem;
  }

  .illustration-wrapper .empty-state-header.wider {
    max-width: 33rem;
  }

  .illustration-wrapper .empty-state-subtext {
    font-size: 1.4rem;
    margin-top: 0.4rem;
    margin-bottom: 0.2rem;
    color: var(--text-color-secondary);
  }

  .illustration-wrapper .empty-state-header .tooltip-content {
    font-size: 1.3rem;
    font-family: var(--font-regular);
  }

  .illustration-wrapper .empty-state-button-wrapper {
    margin-top: 1rem;
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
  }

  .illustration-wrapper .empty-state-button-wrapper .button + .button {
    margin-left: 1rem;
  }

  .tasks-tab-wrapper.small .illustration-wrapper .empty-state-illustration {
    height: 10rem;
    margin-top: 2rem;
  }

  .tasks-tab-wrapper.small .illustration-wrapper .empty-state-illustration.with-fa {
    height: 3.6rem;
    font-size: 3.6rem;
    color: var(--border-color-button);
  }

  .tasks-tab-wrapper.small .illustration-wrapper .empty-state-header {
    font-size: 1.4rem;
    margin-top: 1rem;
  }

  .illustration-wrapper.mid .empty-state-illustration {
    height: 16rem;
    margin-top: 2rem;
  }

  .illustration-wrapper.mid .empty-state-header {
    font-size: 1.6rem;
    margin-top: 0.5rem;
  }

  .illustration-wrapper .empty-state-illustration.with-fa {
    height: 7.6rem;
    font-size: 5.6rem;
    color: var(--border-color-button);
  }

  .dropdown-menu.main-menu .illustration-wrapper {
    height: 8rem;
    margin-bottom: 3.2rem;
    color: var(--text-color-primary);
  }

  .dropdown-menu.main-menu .illustration-wrapper .empty-state-illustration {
    height: unset;
    font-size: 1.6rem;
  }

  .navigator-item-wrapper .illustration-wrapper .empty-state-illustration {
    height: unset;
    font-size: 2.2rem;
    margin-top: -3rem;
  }

  .dropdown-menu.main-menu .illustration-wrapper .empty-state-header {
    font-size: 1.3rem;
  }

  .dropdown-menu.is-dark .illustration-wrapper,
  .navigator-menu.is-dark .illustration-wrapper {
    color: #f3f3f5;
  }

  .dropdown-menu.is-dark .illustration-wrapper .empty-state-illustration,
  .navigator-menu.is-dark .illustration-wrapper .empty-state-illustration {
    color: #515e6d;
  }

  .illustration-wrapper .loader-illustration-wrapper {
    position: relative;
    border-radius: 50rem;
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-pack: center;
    -ms-flex-pack: center;
    justify-content: center;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
  }

  .illustration-wrapper .loader-illustration-wrapper .empty-state-illustration {
    z-index: 1;
  }

  .illustration-wrapper .loader-illustration-wrapper .lds-ring {
    position: absolute;
    top: 1.2rem;
    right: 7rem;
    z-index: 0;
  }

  .illustration-wrapper .dropdown {
    margin-top: 1rem;
  }

  /* ==== Error Pages Styles ==== */

  /*Top Nav Styles*/
  .error-page-nav-bar {
    height: 7rem;
    width: 100%;
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-pack: center;
    -ms-flex-pack: center;
    justify-content: center;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    /* border-bottom: 1px solid var(--border-color-primary); */
    /* background-color: #fff;
  box-shadow: 0 0 3px 0 rgba(98, 103, 109, .1); */
  }

  .error-page-nav-bar .company-branding {
    padding: 1rem;
  }

  .error-page-nav-bar .company-branding img {
    height: 2.4rem;
  }

  /*Body Styles*/
  .container.error-page {
    height: calc(100vh - 7rem);
  }

  .container.error-page .illustration-wrapper {
    height: 100%;
    width: 100%;
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-orient: vertical;
    -webkit-box-direction: normal;
    -ms-flex-direction: column;
    flex-direction: column;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    -webkit-box-pack: center;
    -ms-flex-pack: center;
    justify-content: center;
    text-align: center;
    /* background: var(--neutral-color); */
  }

  .container.error-page .illustration-wrapper .empty-state-illustration {
    height: 32rem;
  }

  .container.error-page .illustration-wrapper .empty-state-header {
    font-weight: var(--font-bold);
    font-size: 1.8rem;
    margin-top: 1rem;
  }

  .container.error-page .illustration-wrapper .empty-state-text {
    font-size: 1.3rem;
    margin-top: 1rem;
    margin-bottom: 1rem;
    width: 55%;
    line-height: 2;
    letter-spacing: 0;
  }

  .container.error-page .illustration-wrapper .button {
    margin-top: 1rem;
    height: 3.8rem;
  }

  .container.error-page .illustration-wrapper.small .empty-state-illustration {
    height: 10em;
    margin-top: 2em;
  }

  .container.error-page .illustration-wrapper.small .empty-state-header {
    font-size: 1.4em;
    margin-top: 1em;
  }

  .empty-state-container {
    background-color: #ecececb8;
    text-align: center;
    width: 100%;
    padding: 48px 24px;
    border-radius: 16px;
    margin-top: 0.4rem;
  }

  .empty-state-title {
    font-size: 15px;
    font-weight: var(--font-bold);
    margin-bottom: 4px;
  }

  .empty-box {
    width: 74px;
    margin-left: auto;
    margin-right: auto;
    margin-bottom: 12px;
  }

  .tasks-tab-wrapper.small .illustration-wrapper img {
    height: 20rem !important;
    width: unset;
  }
`;
