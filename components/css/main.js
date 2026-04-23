import css from "styled-jsx/css";

export default css.global`
  /*
* Prefixed by https://autoprefixer.github.io
* PostCSS: v8.3.6,
* Autoprefixer: v10.3.1
* Browsers: last 4 version
*/

  /* ==== Font Declaration ==== */
  @font-face {
    font-family: "Atlas";
    src: url("/fonts/AtlasGrotesk-Bold-Web.woff");
    font-weight: 700;
    font-style: normal;
    font-stretch: normal;
  }
  @font-face {
    font-family: "Atlas";
    src: url("/fonts/AtlasGrotesk-Medium-Web.woff");
    font-weight: 500;
    font-style: normal;
    font-stretch: normal;
  }
  @font-face {
    font-family: "Atlas";
    src: url("/fonts/AtlasGrotesk-Regular-Web.woff");
    font-weight: 400;
    font-style: normal;
    font-stretch: normal;
  }
  @font-face {
    font-family: "Atlas";
    src: url("/fonts/AtlasGrotesk-Light-Web.woff");
    font-weight: 300;
    font-style: normal;
    font-stretch: normal;
  }

  /* ==== Variable Declarations ==== */
  :root {
    font-size: 62.5% !important;
    --font-regular: 400;
    --font-medium: 400;
    --font-bold: 600;
    --font-black: 600;
    --neutral-color: #ffffff;
    --primary-color: #2561ea;
    --accent-color: #27ae60;
    --accent-color-two: #db0202;
    --background-color-secondary: #f0f6fb;
    --background-color-dark: #1a2632;
    --background-color-grey: #e8e9e9;
    --link-color-hover: #5a6b90;
    --border-color-hover: #2684ff;
    --text-color-primary: #000515;
    --text-color-secondary: #858da5;
    --background-color-primary: #f5f5f5;
    --border-color-primary: #cfd5e6;
    --border-color-button: #cdd2e0;
    /*color palette for theme colors*/
    --theme-color-one: #0f55eb;
    --theme-color-two: #638be1;
    --theme-color-three: #aac0f2;
    --theme-color-four: #6cbf84;
    --theme-color-five: #aeef97;
    --theme-color-six: #87619e;
    --theme-color-seven: #cda3e8;
    --theme-color-eight: #f67db0;
    --theme-color-nine: #fd6767;
    --theme-color-ten: #f79735;
  }

  /* ==== Global Styles ==== */
  *,
  *:focus,
  *:hover {
    outline: none;
  }

  html {
    -webkit-box-sizing: border-box;
    box-sizing: border-box;
    overflow-y: hidden;
  }

  body {
    font-weight: var(--font-regular);
    font-family: "Atlas", sans-serif;
    font-weight: 400;
    font-size: 1.25rem;
    letter-spacing: 0.03rem;
    text-rendering: optimizeLegibility;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
    background: var(--background-color-primary);
    color: var(--text-color-primary);
    margin: 0;
    padding: 0;
  }

  main {
    margin: 0;
    padding: 0;
    height: 100vh;
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
  }

  .logout-overlay,
  .rules-overlay {
    width: 100%;
    right: 0;
    top: 0;
    z-index: 99;
    height: 100vh;
    position: fixed;
    background: transparent;
  }

  /* Trial Period Notice Styles */
  .trial-period-notification {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    -webkit-box-pack: justify;
    -ms-flex-pack: justify;
    justify-content: space-between;
    width: 100%;
    height: 4.8rem;
    padding: 0 2.4rem;
    font-size: 1.2rem;
    font-weight: var(--font-bold);
    background: #293645;
    border-bottom: 0.1rem solid var(--border-color-primary);
  }

  .trial-period-text {
    color: #fff;
    font-weight: var(--font-bold);
  }

  .trial-period-cta {
    color: #6ece9d;
    display: inline-block;
    margin-left: 3rem;
  }

  .trial-period-cta:hover {
    color: #4fb681;
  }

  body.has-trial-period-notice main {
    height: calc(100vh - 4.8rem);
  }

  b {
    font-weight: var(--font-bold) !important;
    font-weight: normal;
  }

  a {
    color: var(--primary-color);
    -webkit-transition: all 140ms ease-in-out 0s;
    -o-transition: all 140ms ease-in-out 0s;
    transition: all 140ms ease-in-out 0s;
  }

  a:hover {
    color: var(--link-color-hover);
  }

  a.disabled {
    color: var(--link-color-hover) !important;
  }

  .custom-tab-item a.disabled {
    color: var(--link-color-hover) !important;
    cursor: pointer;
  }

  .custom-tab-item a.disabled span {
    opacity: 0.5;
  }

  a.disabled:hover {
    color: var(--link-color-hover) !important;
    cursor: default !important;
  }

  a.is-black {
    color: var(--text-color-primary);
  }

  a.is-black:hover {
    color: var(--link-color-hover);
  }

  a.is-red {
    color: var(--accent-color-two);
  }

  a.is-red:hover {
    color: var(--link-color-hover);
  }

  a.for-load-more {
    font-size: 1.15rem;
  }

  .direction-link {
    font-size: 1.25rem;
    margin-bottom: 2.4rem;
    color: var(--text-color-primary);
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
  }

  .direction-link:hover {
    color: var(--link-color-hover);
  }

  .direction-link .fas {
    font-size: 1.5rem;
  }

  .direction-link.back .fas {
    margin-right: 0.6rem;
  }

  .direction-link.fwd .fas {
    margin-left: 0.6rem;
  }

  .blue {
    color: var(--primary-color);
  }

  .white {
    color: #fff;
    font-weight: var(--font-bold);
  }

  .lite-grey {
    color: #3e4a578c;
  }

  .has-caps {
    text-transform: capitalize;
  }

  .has-all-caps {
    text-transform: uppercase;
  }

  .is-fullwidth {
    width: 100%;
  }

  .is-align-center {
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
  }

  .is-just-center {
    -webkit-box-pack: center;
    -ms-flex-pack: center;
    justify-content: center;
  }

  *.is-all-center {
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    -webkit-box-pack: center;
    -ms-flex-pack: center;
    justify-content: center;
  }

  .avatar {
    border-radius: 50%;
  }

  .avatar-placeholder {
    color: var(--neutral-color);
    font-size: 1.45rem;
    font-weight: var(--font-bold);
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    -webkit-box-pack: center;
    -ms-flex-pack: center;
    justify-content: center;
    background-color: #87619e;
  }

  .avatar-team-member.avatar-placeholder {
    min-height: 2.6rem;
    min-width: 2.6rem;
    height: 2.6rem;
    width: 2.6rem;
    border: 0.2rem solid var(--neutral-color);
    border-radius: 50%;
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    font-size: 1.1rem;
  }

  /* Custom Scrollbar Styles */
  ::-webkit-scrollbar-track {
    background: var(--background-color-primary);
    border-radius: 0;
  }

  ::-webkit-scrollbar {
    width: 0.6rem;
    height: 0.6rem;
  }

  ::-webkit-scrollbar-thumb {
    background: #dde3e9;
  }

  .dark-mode ::-webkit-scrollbar-thumb {
    background: #353535;
    /* border-radius: 55px; */
  }

  /* --for firefox */
  * {
    scrollbar-color: #dde3e9 transparent;
    scrollbar-width: thin;
  }

  /* Buttons Styles */
  .button {
    font-weight: var(--font-regular);
    height: auto;
    font-size: 1.3rem;
    padding: 0 1.8rem;
    border-radius: 0.4rem;
    -webkit-transition: background-color 140ms ease-in-out 0s, border-color 140ms ease-in-out 0s,
      color 140ms ease-in-out 0s;
    -o-transition: background-color 140ms ease-in-out 0s, border-color 140ms ease-in-out 0s, color 140ms ease-in-out 0s;
    transition: background-color 140ms ease-in-out 0s, border-color 140ms ease-in-out 0s, color 140ms ease-in-out 0s;
    font-family: "Atlas", sans-serif;
  }

  .button path {
    -webkit-transition: fill 140ms ease-in-out 0s;
    -o-transition: fill 140ms ease-in-out 0s;
    transition: fill 140ms ease-in-out 0s;
  }

  .button.is-disabled {
    cursor: default;
  }

  .button.is-small {
    padding: 0.3rem 1.2rem;
    font-size: 1.1rem;
    border-radius: 0.4rem;
  }

  .button:not(.is-small) {
    height: 4rem;
  }

  .button.is-outlined {
    border-color: #bdbdbd;
    background-color: transparent;
  }

  .button.is-outlined.is-disabled,
  .button.is-outlined.is-disabled:hover {
    border-color: #000515;
    color: #000515;
    background-color: var(--neutral-color);
  }

  .button.is-outlined:hover,
  .button.is-outlined:focus {
    border-color: #000515;
    background-color: transparent;
    color: #000515;
  }

  .button.is-outlined:hover path,
  .button.is-outlined:focus path {
    fill: #000515;
  }

  .dark-mode .button.has-icon {
    background: transparent;
    -webkit-box-shadow: none;
    box-shadow: none;
    border: none;
    width: 35px;
  }

  .dark-mode .button.has-icon {
    background: transparent;
    -webkit-box-shadow: none;
    box-shadow: none;
    border: none;
    width: 35px;
  }

  .dark-mode .button.has-icon img {
    max-width: 20px;
  }

  .dark-mode .button.is-outlined:hover path,
  .dark-mode .button.is-outlined:focus path {
    fill: #fff;
  }

  .button.is-link,
  .button.is-link.is-disabled,
  .button.is-link.is-disabled:hover,
  .button.is-link.is-active,
  .button.is-link:active {
    border-color: var(--background-color-dark);
    background-color: var(--background-color-dark);
    font-weight: var(--font-bold);
    letter-spacing: 0.03rem;
    border-radius: 66px;
    height: 40px;
    font-size: 12px;
  }

  .button.is-link:hover {
    color: var(--neutral-color);
    background: #000515;
  }

  .input-sub-group .button.is-link.is-medium {
    height: 35px;
    margin-top: 0.4rem;
  }

  .button.is-black,
  .button.is-black.is-disabled,
  .button.is-black.is-disabled:hover {
    border-color: var(--text-color-primary);
    background-color: var(--text-color-primary);
    font-weight: var(--font-bold);
  }

  .button.is-black:hover,
  .button.is-black:focus {
    background-color: #272829;
  }

  .button.is-outlined.is-black {
    border-color: var(--text-color-primary);
  }

  .button.is-outlined.is-black:hover,
  .button.is-outlined.is-black:focus {
    background-color: #272829;
    border-color: #272829;
    color: var(--neutral-color);
  }

  .button.is-danger,
  .button.is-danger.is-disabled,
  .button.is-danger.is-disabled:hover {
    border-color: #e83b3b;
    background-color: var(--neutral-color);
    color: #e83b3b;
  }

  .button.is-danger:hover,
  .button.is-danger:focus {
    border-color: var(--accent-color-two);
    background-color: var(--neutral-color);
    color: var(--accent-color-two);
  }

  .button:focus:not(:active),
  .button.is-focused:not(:active),
  .button.is-link:focus:not(:active),
  .button.is-link.is-focused:not(:active) {
    -webkit-box-shadow: 0 0 0 0.125em rgb(158 182 222 / 25%);
    box-shadow: 0 0 0 0.125em rgb(158 182 222 / 25%);
  }

  .button.call-button svg path {
    -webkit-transition: fill 140ms ease-in-out 0s;
    -o-transition: fill 140ms ease-in-out 0s;
    transition: fill 140ms ease-in-out 0s;
  }

  .button.call-button:hover svg path {
    fill: var(--primary-color);
  }

  .button-tab-group {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    margin-bottom: 1.6rem;
    box-shadow: 0px 1px 2px 0px #61616133 inset;
    background-color: #f5f5f5;
    height: 40px;
    padding: 4px 0px;
    border-radius: 666px;
  }

  .button-tab-group.is-fullwidth {
    width: 100%;
  }

  .button-tab-group .button-tab {
    border-radius: 6666px;
    border: none;
    background-color: #f5f5f5;
    padding: 0 2rem;
    cursor: pointer;
    color: #333;
    transition: all 0.3s linear;
  }

  .button-tab-group.is-fullwidth .button-tab {
    width: 50%;
  }

  .button-tab-group .button-tab:not(.is-active):hover {
    background-color: #e0e0e080;
  }

  .button-tab-group .button-tab:nth-child(1) {
    margin: 0px 4px 0;
  }

  .button-tab-group .button-tab:nth-child(2) {
    margin: 0px 4px 0px;
  }

  .button-tab-group .button-tab:hover {
    color: var(--text-color-primary);
  }

  .button-tab-group .button-tab.is-active {
    background: #ffffff;
    font-weight: bold;
    box-shadow: 0px 1px 2px rgba(97, 97, 97, 0.2), 0px 2px 4px rgba(97, 97, 97, 0.2);
  }

  .button-tab-group .button-tab:active,
  .button-tab-group .button-tab:focus:not(:active) {
    outline: none;
  }

  .button-tab-group.double .button-tab {
    width: 50%;
  }

  .checkbox-select-group {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -ms-flex-wrap: wrap;
    flex-wrap: wrap;
    -webkit-box-pack: justify;
    -ms-flex-pack: justify;
    justify-content: space-between;
  }

  .checkbox-select-group .static-input-group {
    -ms-flex-wrap: nowrap;
    flex-wrap: nowrap;
  }

  .checkbox-select-group .static-input-group .input-text {
    padding-left: 1rem;
    padding-right: 1rem;
    text-align: center;
    border-right-width: 0;
  }

  .checkbox-select-group .checkbox-select {
    display: none;
  }

  .office-hours-block:not(:last-child) {
    margin-bottom: 3.2rem;
  }

  .office-hours-block .checkbox-select-group {
    display: -ms-grid;
    display: grid;
    -ms-grid-columns: 2fr 0.8rem 2fr 0.8rem 2fr 0.8rem 2fr 0.8rem 2fr;
    grid-template-columns: repeat(5, 2fr);
    grid-gap: 0.8rem;
    width: 80%;
  }

  .office-hours-block .custom-date-block {
    margin-left: 0;
    margin-top: 1.6rem;
    margin-bottom: 0.8rem;
  }

  .office-hours-block .remove-time-block {
    color: var(--accent-color-two);
  }

  .office-hours-block .remove-time-block:hover {
    color: var(--link-color-hover);
  }

  .call-purpose-tag-wrapper {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -ms-flex-wrap: wrap;
    flex-wrap: wrap;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
  }

  .call-purpose-tag {
    font-size: 1.1rem;
    color: var(--text-color-primary);
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    height: 2.4rem;
    padding: 0 1.4rem;
    border: 0.1rem solid var(--border-color-button);
    background: var(--background-color-primary);
    border-radius: 5rem;
    margin: 0.4rem 0.6rem 0.4rem 0;
    -webkit-transition: background-color 140ms ease-in-out 0s;
    -o-transition: background-color 140ms ease-in-out 0s;
    transition: background-color 140ms ease-in-out 0s;
  }

  .call-purpose-tag-input {
    background: transparent;
    border: 0;
    margin: 0.4rem 0.6rem 0.4rem 0;
    height: 2.4rem;
    -webkit-box-flex: 1;
    -ms-flex: 1;
    flex: 1;
  }

  .call-purpose-tag:hover {
    background: var(--neutral-color);
    cursor: pointer;
  }

  .checkbox-select-group .checkbox-select-label {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    width: -webkit-fit-content;
    width: fit-content;
    width: -moz-fit-content;
    font-size: 1.25rem;
    -webkit-box-pack: center;
    -ms-flex-pack: center;
    justify-content: center;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    padding: 0 1.6rem;
    cursor: pointer;
    height: 4rem;
    border-radius: 0.4rem;
    width: auto;
    background: transparent;
    border: 0.1rem solid var(--border-color-button);
    -webkit-transition: border-color 140ms ease-in-out 0s, color 140ms ease-in-out 0s;
    -o-transition: border-color 140ms ease-in-out 0s, color 140ms ease-in-out 0s;
    transition: border-color 140ms ease-in-out 0s, color 140ms ease-in-out 0s;
  }

  .checkbox-select-group .checkbox-select:checked + .checkbox-select-label,
  .checkbox-select-group .checkbox-select-label.check-selected {
    border: 2px inset var(--text-color-primary);
    background: var(--neutral-color);
    color: #000515;
    font-weight: var(--font-bold);
  }

  .input-group .checkbox-select-group .checkbox-select-label.time-checked {
    border: 2px solid#4fb681;
    background: var(--neutral-color);
    color: #4fb681;
    font-weight: var(--font-bold);
  }

  .checkbox-select-group .checkbox-select:checked + .static-input-group .checkbox-select-label {
    border-color: var(--border-color-hover);
    color: #000515;
  }

  .checkbox-select-group .checkbox-select:checked + .static-input-group .input-text {
    border-color: var(--border-color-hover);
  }

  .upcoming-label {
    background-color: rgb(255 248 239 / 86%);
    color: rgb(167 98 10);
    padding: 0.4rem 0.8rem 0.6rem;
    border-radius: 5rem;
    font-size: 1.25rem;
  }

  /* ==== Small Sidebar Styles ==== */
  .sm-sidebar {
    z-index: 96;
    height: 100%;
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-flex: 1;
    -ms-flex-positive: 1;
    flex-grow: 1;
    text-align: center;
    -webkit-box-orient: vertical;
    -webkit-box-direction: normal;
    -ms-flex-direction: column;
    flex-direction: column;
    min-width: 6.6rem;
    max-width: 6.6rem;
    position: relative;
    border-right: 0.1rem solid var(--border-color-primary);
    background-color: var(--background-color-primary);
  }

  .company-logo {
    position: relative;
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    -webkit-box-pack: center;
    -ms-flex-pack: center;
    justify-content: center;
    cursor: pointer;
    margin: 1.8rem 0 2.5rem;
  }

  .company-logo .logo-img {
    width: 4.2rem;
    margin-left: 0.2rem;
    -webkit-transition: all 320ms ease-in-out 0s;
    -o-transition: all 320ms ease-in-out 0s;
    transition: all 320ms ease-in-out 0s;
  }

  .company-logo .logo-img.for-hover {
    position: absolute;
    opacity: 0;
  }

  .company-logo:hover .logo-img {
    opacity: 0;
  }

  .company-logo:hover .logo-img.for-hover {
    opacity: 1;
  }

  .sm-sidebar .org-switcher {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-pack: center;
    -ms-flex-pack: center;
    justify-content: center;
    padding: 1.2rem 0 1.2rem;
    color: var(--neutral-color);
  }

  .sm-sidebar .org-switcher .org-initial {
    width: 3rem;
    height: 3rem;
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    -webkit-box-pack: center;
    -ms-flex-pack: center;
    justify-content: center;
    font-weight: var(--font-bold);
    font-size: 1.2rem;
    border-radius: 0.3rem;
    background: #87619e;
  }

  .sm-sidebar .notifications-icon {
    width: 3rem;
    height: 3rem;
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    -webkit-box-pack: center;
    -ms-flex-pack: center;
    justify-content: center;
    border-radius: 5rem;
    background: var(--background-color-dark);
  }

  .sm-sidebar .notifications-icon .notifications-count {
    font-weight: var(--font-bold);
    color: var(--neutral-color);
    font-size: 1.2rem;
  }

  .sm-sidebar .notifications-icon.has-badge .notifications-count::after {
    content: " ";
    position: absolute;
    background: #e42f2f;
    height: 1.2rem;
    width: 1.2rem;
    bottom: 2rem;
    left: 2rem;
    border-radius: 5rem;
    border: 0.2rem solid var(--background-color-secondary);
  }

  .sm-sidebar .nav-icon {
    text-align: center;
    padding: 0.6rem;
    width: 100%;
    cursor: pointer;
  }

  .sm-sidebar .nav-icon.for-add-org {
    padding: 0.6rem 0;
  }

  .sm-sidebar .nav-icon:last-child {
    margin-bottom: 2.4rem;
    padding: 1rem 1.8rem 0;
    width: auto;
  }

  .sm-sidebar .nav-icon svg {
    width: 2.6rem;
    height: 2.6rem;
    -webkit-transition: fill 140ms ease-in-out 0s;
    -o-transition: fill 140ms ease-in-out 0s;
    transition: fill 140ms ease-in-out 0s;
  }

  .sm-sidebar .nav-icon:hover path,
  .sm-sidebar .nav-icon.is-active path {
    fill: var(--primary-color);
  }

  .sm-sidebar .nav-icon .call-status-icon {
    position: absolute;
    top: -0.4px;
    left: 0px;
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-pack: center;
    -ms-flex-pack: center;
    justify-content: center;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    width: 2.9rem;
    height: 2.9rem;
    min-width: 2.9rem;
    min-height: 2.9rem;
    border-radius: 50%;
    background: #f5f5f5;
    border: 1px solid #ccc;
    z-index: 5;
  }

  .sm-sidebar .nav-icon .call-status-icon img {
    /* position: absolute;
  bottom: -2px;
  right: -4px; */
  }

  .sm-sidebar .nav-icon .user-avatar {
    width: 2.8rem;
    height: 2.8rem;
    -webkit-filter: unset;
    filter: unset;
    border-radius: 5rem;
    margin-right: unset;
  }

  .sm-sidebar .nav-icon .user-avatar.avatar-placeholder {
    color: var(--neutral-color);
    font-size: 1.25rem;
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

  .sm-sidebar .nav-icon:not(.notifications):hover .user-avatar {
    -webkit-filter: unset;
    filter: unset;
  }

  .sm-sidebar .sm-sidebar-bottom {
    margin-top: auto;
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-orient: vertical;
    -webkit-box-direction: normal;
    -ms-flex-direction: column;
    flex-direction: column;
  }

  .sm-sidebar .sm-sidebar-bottom .nav-icon svg {
    width: 3rem;
    height: 3rem;
  }

  /* ==== Sub Sidebar Styles ==== */
  .sub-sidebar {
    height: 100%;
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-flex: 1;
    -ms-flex-positive: 1;
    flex-grow: 1;
    -webkit-box-orient: vertical;
    -webkit-box-direction: normal;
    -ms-flex-direction: column;
    flex-direction: column;
    min-width: 22rem;
    max-width: 22rem;
    font-size: 1.2rem;
    background-color: var(--background-color-primary);
    position: relative;
  }

  .sub-sidebar.is-closed {
    display: none;
  }

  .sub-sidebar .org-options i,
  .button i {
    padding-top: 4px;
  }

  .sub-sidebar .menu-links-wrapper {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-orient: vertical;
    -webkit-box-direction: normal;
    -ms-flex-direction: column;
    flex-direction: column;
    -webkit-box-flex: 1;
    -ms-flex-positive: 1;
    flex-grow: 1;
    /* overflow-y: auto; */
    padding: 1rem 0 4.8rem;
    overflow: auto;
  }

  .sub-sidebar-section {
    padding: 0.7rem 1.2rem 1.3rem;
    position: relative;
  }

  .sub-sidebar-section:not(:last-of-type) {
    margin-bottom: 1.4rem;
  }

  .sub-sidebar-section hr:not(.dropdown-divider) {
    position: absolute;
    bottom: 0;
    width: 100%;
    left: 0;
    margin: 0;
    height: 0.1rem;
    background-color: var(--border-color-primary);
  }

  .sub-sidebar-section.head {
    -ms-flex-negative: 0;
    flex-shrink: 0;
    padding: 3rem 1.5rem 2.5rem 2.2rem;
    margin-bottom: 0;
    -webkit-transition: all 140ms ease-in-out 0s;
    -o-transition: all 140ms ease-in-out 0s;
    transition: all 140ms ease-in-out 0s;
  }

  .sub-sidebar-section.head div {
    width: 100%;
  }

  .sub-sidebar-section.head .navigator-org-name {
    width: 100%;
    display: flex;
    align-items: center;
    justify-content: space-between;
  }

  .sub-sidebar-section.head .navigator-org-name .org-name {
    max-width: 15.6rem;
    white-space: nowrap;
    overflow: hidden;
    -o-text-overflow: ellipsis;
    text-overflow: ellipsis;
    margin-right: 0.4rem;
  }

  .sub-sidebar-section.head:hover,
  .sub-sidebar-section.is-active {
    cursor: pointer;
    color: var(--primary-color);
    z-index: 3353 !important;
  }

  .sub-sidebar-footer {
    height: 7.4rem;
    -ms-flex-negative: 0;
    flex-shrink: 0;
    padding: 0;
    margin-bottom: 0;
    border-top: 0.1rem solid var(--border-color-primary);
  }

  .sub-sidebar-footer .dropdown-text {
    width: 22rem;
    padding: 2rem 2.2rem 0;
  }

  .sub-sidebar-footer .status-text {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-pack: justify;
    -ms-flex-pack: justify;
    justify-content: space-between;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    width: 100%;
    margin-bottom: 0.2rem;
  }

  .sub-sidebar-footer .status-subtext {
    color: var(--text-color-secondary);
  }

  .sub-sidebar-section ul {
    list-style-type: none;
    margin: 0;
    padding: 0;
    width: 100%;
  }

  .sub-sidebar-section a,
  .sub-sidebar-section a:visited {
    color: var(--text-color-secondary);
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-pack: justify;
    -ms-flex-pack: justify;
    justify-content: space-between;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    width: 100%;
  }

  .sub-sidebar-section a:hover,
  .sub-sidebar-section a:active {
    color: var(--primary-color);
  }

  .sub-sidebar-section .sidebar-menu-head {
    color: var(--text-color-primary);
    font-weight: var(--font-bold);
    padding: 0 0.4rem 1rem 1rem;
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    -webkit-box-pack: justify;
    -ms-flex-pack: justify;
    justify-content: space-between;
    cursor: default;
    text-transform: capitalize;
  }

  .sub-sidebar-section .sidebar-menu-head.collapsible {
    cursor: pointer;
  }

  .sub-sidebar-section a.sidebar-menu-more {
    padding: 0.3rem 1rem 0.6rem 2.2rem;
    font-weight: var(--font-bold);
    color: var(--text-color-primary);
    font-size: 1.15rem;
  }

  .sub-sidebar-section a.sidebar-menu-more:hover {
    color: var(--primary-color);
  }

  .sub-sidebar-section .sidebar-menu-search {
    padding: 0 1rem 0.7rem;
  }

  .sm-sidebar .search-field,
  .sub-sidebar-section .search-field {
    height: 2.4rem;
    background-color: var(--neutral-color);
    border-color: var(--border-color-button);
    font-size: 1.2rem;
    -webkit-box-shadow: none;
    box-shadow: none;
    width: 100%;
    margin: 0.2rem 0;
    padding: 0.2rem 1rem 0.4rem 2.7rem !important;
    -webkit-transition: border-color 140ms ease-in-out 0s;
    -o-transition: border-color 140ms ease-in-out 0s;
    transition: border-color 140ms ease-in-out 0s;
  }

  .sm-sidebar .search-field::-webkit-input-placeholder,
  .sub-sidebar-section .search-field::-webkit-input-placeholder {
    color: #999;
  }

  .sm-sidebar .search-field::-moz-placeholder,
  .sub-sidebar-section .search-field::-moz-placeholder {
    color: #999;
  }

  .sm-sidebar .search-field:-ms-input-placeholder,
  .sub-sidebar-section .search-field:-ms-input-placeholder {
    color: #999;
  }

  .sm-sidebar .search-field::-ms-input-placeholder,
  .sub-sidebar-section .search-field::-ms-input-placeholder {
    color: #999;
  }

  .sm-sidebar .search-field::placeholder,
  .sub-sidebar-section .search-field::placeholder {
    color: #999;
  }

  .sm-sidebar .search-icon,
  .sub-sidebar-section .search-icon {
    top: 0.26rem !important;
    margin-left: 1.2rem;
    color: #62676dd4 !important;
    font-size: 1.1rem !important;
  }

  .sm-sidebar .search-field:focus,
  .sm-sidebar .search-field:active,
  .sub-sidebar-section .search-field:focus,
  .sub-sidebar-section .search-field:active {
    border-color: var(--border-color-hover);
    -webkit-box-shadow: none;
    box-shadow: none;
  }

  .sub-sidebar-section .sidebar-menu-item {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    padding: 0 0.4rem 1rem 1rem;
    border-radius: 0.2rem;
    text-transform: capitalize;
  }

  .sub-sidebar-section .sidebar-menu-item.has-cs {
    color: var(--text-color-secondary);
    cursor: default;
  }

  .sub-sidebar-section .sidebar-menu-inline {
    padding-left: 1.4rem;
  }

  .sub-sidebar-section .sidebar-menu-item .link-text {
    width: 12rem;
    white-space: nowrap;
    overflow: hidden;
    -o-text-overflow: ellipsis;
    text-overflow: ellipsis;
  }

  .sub-sidebar-section .sidebar-menu-inline .link-text {
    width: 12.8rem;
  }

  .sub-sidebar-section .sidebar-menu-item .link-text.full-width {
    width: 100%;
    white-space: normal;
    overflow: visible;
  }

  .sub-sidebar-section .sidebar-menu-item .link-count:not(.head) {
    font-size: 1.15rem;
  }

  .sub-sidebar-section .sidebar-menu-item:hover a,
  .sub-sidebar-section .sidebar-menu-item.is-active a,
  .sub-sidebar-section .sidebar-menu-item:hover .link-count:not(.head),
  .sub-sidebar-section .sidebar-menu-item.is-active .link-count:not(.head) {
    color: var(--text-color-primary);
    cursor: pointer;
  }

  .sub-sidebar-section .sidebar-menu-item .inbox-label {
    min-width: 0.8rem;
    min-height: 0.8rem;
    margin-right: 0.6rem;
    border-radius: 50%;
  }

  .label-one {
    background-color: var(--theme-color-one);
  }

  .label-two {
    background-color: var(--theme-color-two);
  }

  .label-three {
    background-color: var(--theme-color-three);
  }

  .label-four {
    background-color: var(--theme-color-four);
  }

  .label-five {
    background-color: var(--theme-color-five);
  }

  .label-six {
    background-color: var(--theme-color-six);
  }

  .label-seven {
    background-color: var(--theme-color-seven);
  }

  .label-eight {
    background-color: var(--theme-color-eight);
  }

  .label-nine {
    background-color: var(--theme-color-nine);
  }

  .label-ten {
    background-color: var(--theme-color-ten);
  }

  .sub-sidebar-footer:hover,
  .sub-sidebar-footer .dropdown-text:hover {
    background-color: #f0f6fb;
    cursor: pointer;
  }

  .sub-sidebar-footer:hover .status-text,
  .sub-sidebar-footer .dropdown-text:hover .status-text {
    color: #0f55eb;
  }

  /* ==== Dashboard Container Styles ==== */
  .dashboard-wrapper {
    height: 100vh;
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    width: calc(100% - 28.6rem);
    -webkit-box-orient: vertical;
    -webkit-box-direction: normal;
    -ms-flex-direction: column;
    flex-direction: column;
    background-color: var(--background-color-primary);
    position: relative;
    border: 0.1rem solid var(--border-color-primary);
  }

  .dashboard-wrapper.has-inline-slideout {
    width: calc(100% - 44.6rem);
  }

  .dashboard-wrapper.is-fullwidth {
    width: 100%;
  }

  body.has-trial-period-notice .dashboard-wrapper {
    height: 100%;
  }

  .dashboard-nav {
    height: 7.4rem;
    -ms-flex-negative: 0;
    flex-shrink: 0;
    padding: 2rem 3rem 1.4rem;
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-orient: vertical;
    -webkit-box-direction: normal;
    -ms-flex-direction: column;
    flex-direction: column;
    z-index: 33;
  }

  .dashboard-nav .dropdown-menu.sm-filter-options {
    top: 4.2rem;
  }

  .dashboard-nav .subtitle .button {
    font-weight: bold;
  }

  .dashboard-nav .button {
    font-weight: bold;
  }

  .dashboard-nav .subtitle {
    font-size: 2rem;
    font-weight: 800;
    color: var(--text-color-primary);
    font-family: "Atlas", sans-serif;
    letter-spacing: 0;
  }

  .dashboard-nav .subtitle .icon {
    margin-left: 0.5rem;
  }

  .dashboard-nav .search-field {
    width: 24rem;
    height: 3rem;
    font-size: 1.25rem;
    padding: 0.8rem 1rem 1rem 3.5rem !important;
    -webkit-box-shadow: none;
    box-shadow: none;
    border-color: var(--border-color-button);
    color: var(--text-color-primary);
    -webkit-transition: all 140ms ease-in-out 0s;
    -o-transition: all 140ms ease-in-out 0s;
    transition: all 140ms ease-in-out 0s;
  }

  .dashboard-nav .search-field::-webkit-input-placeholder,
  .dashboard-nav .input::-webkit-input-placeholder {
    color: #999;
  }

  .dashboard-nav .search-field::-moz-placeholder,
  .dashboard-nav .input::-moz-placeholder {
    color: #999;
  }

  .dashboard-nav .search-field:-ms-input-placeholder,
  .dashboard-nav .input:-ms-input-placeholder {
    color: #999;
  }

  .dashboard-nav .search-field::-ms-input-placeholder,
  .dashboard-nav .input::-ms-input-placeholder {
    color: #999;
  }

  .dashboard-nav .search-field::placeholder,
  .dashboard-nav .input::placeholder {
    color: #999;
  }

  .dashboard-nav .search-field:focus {
    outline: 0;
    border-color: #3898ec;
    -webkit-box-shadow: none;
    box-shadow: none;
    width: 36rem;
  }

  .dashboard-nav .search-icon {
    top: 0.2rem !important;
    margin-left: 0.5em;
    color: #62676dd4 !important;
    font-size: 1.2rem !important;
  }

  .dashboard-nav .badge.empty:after {
    display: none;
  }

  .dashboard-sub-nav {
    height: 3rem;
    padding: 0 3rem;
    background-color: var(--neutral-color);
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-orient: vertical;
    -webkit-box-direction: normal;
    -ms-flex-direction: column;
    flex-direction: column;
    -webkit-box-pack: center;
    -ms-flex-pack: center;
    justify-content: center;
  }

  .dashboard-sub-nav .tabs {
    font-size: 1.2rem;
  }

  .dashboard-sub-nav .tabs ul {
    border-bottom-color: transparent;
  }

  .dashboard-sub-nav .tabs a {
    border-bottom-color: transparent;
    color: #637282;
    padding: 0.5rem 0.3rem;
    margin-right: 1.4rem;
  }

  .dashboard-sub-nav .tabs a:hover {
    border-bottom-color: transparent;
    color: #333;
  }

  .dashboard-sub-nav .tabs .is-active a {
    border-bottom-color: #333;
    color: #333;
  }

  .dashboard-sub-nav .level-right {
    position: absolute;
    bottom: 2rem;
    right: 3rem;
  }

  .dashboard-nav .level-right > .level-item .button.has-icon {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    height: 28px;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    padding-left: 2rem;
    padding-right: 2rem;
    font-size: 12px;
    font-weight: var(--font-bold);
  }

  .dashboard-nav .level-right > .level-item .button.has-icon:hover {
    background: #32363c;
    border: none;
    -webkit-box-shadow: none;
    box-shadow: none;
  }

  .dashboard-nav .level-right > .level-item .button:focus {
    outline: none;
    border: none;
  }

  .dial-pad.dark-mode .dropdown-content .dropdown-item .button.is-dark {
    background: #32363c;
    border-color: #32363c;
  }

  .dashboard-nav .level-right > .level-item .button.is-outlined {
    background: #fff;
    border-color: #bdbdbd;
  }

  .dashboard-nav .level-right > .level-item .button.is-outlined:hover {
    border-color: #000515;
    color: #000515;
  }

  .dashboard-nav .level-right > .level-item {
    margin: 0;
  }

  .dashboard-sub-nav .level-right .level-item:not(:last-child) {
    margin-right: 1rem;
  }

  .dashboard-nav .header-icon-wrapper {
    padding: 0 0.8rem;
    height: 40px;
    width: 40px;
    border-radius: 6px;
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    -webkit-box-pack: center;
    -ms-flex-pack: center;
    justify-content: center;
    -webkit-transition: all 140ms ease-in-out;
    -o-transition: all 140ms ease-in-out;
    transition: all 140ms ease-in-out;
  }

  .dashboard-nav .header-icon-wrapper.more {
    padding: 0 0rem;
    margin-left: 1rem;
  }

  .dashboard-nav .header-icon-wrapper.more:hover {
    background: #e7e7e7;
  }

  .level-item:not(:last-child),
  .level-item:not(:last-child) .header-icon-wrapper,
  .level-item:not(:last-child).header-icon-wrapper {
    margin-right: 1rem !important;
  }

  .level-item .header-icon-wrapper:hover,
  .level-item.header-icon-wrapper:hover {
    background: #e7e7e7;
    border-radius: 66px;
  }

  .dashboard-nav .caret-icon {
    font-size: 1.2rem;
    line-height: 8;
    margin-left: 0.4rem;
  }

  .dashboard-nav .user-name {
    margin-left: 0.8rem;
    margin-right: 0.4rem;
    color: var(--text-color-secondary);
    font-size: 1.25rem;
  }

  .dashboard-nav .notifications-icon {
    width: 2.8rem;
    height: 2.8rem;
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    -webkit-box-pack: center;
    -ms-flex-pack: center;
    justify-content: center;
    border-radius: 5rem;
    background: var(--background-color-dark);
  }

  .dashboard-nav .notifications-icon .notifications-count {
    font-weight: var(--font-bold);
    color: var(--neutral-color);
    font-size: 1rem;
  }

  .dashboard-nav .notifications-icon.has-badge .notifications-count::after {
    content: " ";
    position: absolute;
    background: var(--accent-color-two);
    height: 1.2rem;
    width: 1.2rem;
    bottom: 2.2rem;
    left: 2.5rem;
    border-radius: 5rem;
    border: 0.2rem solid var(--neutral-color);
  }

  .image.is-30x30 {
    width: 2.1em;
    height: 2.1em;
  }

  /* ==== dashboard body styling ==== */
  .dashboard-body {
    height: calc(100vh - 7.4rem);
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-orient: vertical;
    -webkit-box-direction: normal;
    -ms-flex-direction: column;
    flex-direction: column;
  }

  body.has-trial-period-notice .dashboard-body {
    height: calc(100vh - 12.2rem);
  }

  .tab-content-wrapper {
    display: none;
    height: calc(100vh - 18.9rem);
  }

  .tab-content-wrapper.top-sp {
    padding-top: 1.6rem;
  }

  .tab-content-wrapper.is-opened {
    background-color: #f5f5f5;
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-orient: vertical;
    -webkit-box-direction: normal;
    -ms-flex-direction: column;
    flex-direction: column;
    -webkit-box-flex: 1;
    -ms-flex-positive: 1;
    flex-grow: 1;
  }

  .tab-content-wrapper.scrollable.is-opened {
    overflow: auto;
  }

  .tab-content-wrapper.is-opened.no-scroll {
    overflow: visible;
  }

  .site-visitor.tab-content-wrapper.is-opened {
    background-color: #fff;
    overflow: unset;
  }

  /* .tab-content-wrapper.is-opened::-webkit-scrollbar {
  width: 1.2rem;
  height: 1.2rem;
} */

  /* ==== Tooltip Styles ==== */
  .qtip {
    position: relative;
    cursor: pointer;
  }

  /*the tip*/
  .qtip:before {
    content: attr(data-tip);
    font-size: 1.25rem;
    position: absolute;
    background: #fff;
    color: #62676d;
    padding: 10px 20px;
    border: 1px solid #e6e8eb;
    -webkit-box-shadow: 0px 1px 8px 0px rgba(110, 118, 125, 0.15);
    box-shadow: 0px 1px 8px 0px rgba(110, 118, 125, 0.15);
    text-align: center;
    opacity: 0;
    visibility: hidden;
    -webkit-transition: all 300ms ease-in-out;
    -o-transition: all 300ms ease-in-out;
    transition: all 300ms ease-in-out;
    z-index: 2;
  }

  .qtip:after {
    width: 0;
    height: 0;
    border-style: solid;
    content: "";
    position: absolute;
    opacity: 0;
    visibility: hidden;
    -webkit-transition: all 300ms ease-in-out;
    -o-transition: all 300ms ease-in-out;
    transition: all 300ms ease-in-out;
    z-index: 2;
  }

  .qtip:hover:before,
  .qtip.show:before,
  .qtip.show:after,
  .qtip:hover:after {
    visibility: visible;
    opacity: 1;
  }

  /*right*/
  .qtip.tip-right:before {
    right: 0;
    top: 50%;
    max-width: 20rem;
    -webkit-transform: translate(calc(100% + 8px), -50%);
    -ms-transform: translate(calc(100% + 8px), -50%);
    transform: translate(calc(100% + 8px), -50%);
    -webkit-box-sizing: border-box;
    box-sizing: border-box;
    border-radius: 3px;
    white-space: nowrap;
    overflow: hidden;
    -o-text-overflow: ellipsis;
    text-overflow: ellipsis;
  }

  .qtip.tip-right:after {
    border-width: 9px 9px 9px 0;
    border-color: transparent #fff transparent transparent;
    right: -10px;
    top: 50%;
    -webkit-transform: translate(0, -50%);
    -ms-transform: translate(0, -50%);
    transform: translate(0, -50%);
  }

  /*top*/
  .qtip.tip-top:before {
    top: 1rem;
    left: 50%;
    -webkit-transform: translate(-50%, calc(-100% - 8px));
    -ms-transform: translate(-50%, calc(-100% - 8px));
    transform: translate(-50%, calc(-100% - 8px));
    -webkit-box-sizing: border-box;
    box-sizing: border-box;
    border-radius: 3px;
  }

  .qtip.tip-top:after {
    border-width: 8px 8px 0 8px;
    border-color: #fff transparent transparent transparent;
    top: -8px;
    left: 50%;
    -webkit-transform: translate(-50%, 0);
    -ms-transform: translate(-50%, 0);
    transform: translate(-50%, 0);
  }

  /*bottom*/
  .qtip.tip-bottom:before {
    bottom: 0.5rem;
    left: 50%;
    -webkit-transform: translate(-50%, calc(100% + 8px));
    -ms-transform: translate(-50%, calc(100% + 8px));
    transform: translate(-50%, calc(100% + 8px));
    -webkit-box-sizing: border-box;
    box-sizing: border-box;
    border-radius: 3px;
    z-index: 66666;
  }

  .qtip.tip-bottom:after {
    border-width: 0 8px 8px 8px;
    border-color: transparent #fff transparent transparent;
    bottom: -13px;
    left: 50%;
    -webkit-transform: translate(-50%, 0) rotate(-45deg);
    -ms-transform: translate(-50%, 0) rotate(-45deg);
    transform: translate(-50%, 0) rotate(-45deg);
  }

  .qtip.is-dark::before,
  .qtip.is-dark::after {
    background-color: #1b2126;
    color: #fff;
    border-color: #000515;
    white-space: nowrap;
  }

  /* ==== Checkbox Styles ==== */
  .checkbox-wrapper {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
  }

  .checkbox-wrapper .checkbox-group {
    margin: 0.6rem 1rem 0 0;
  }

  .inp-cbx {
    display: none;
  }

  .cbx {
    -webkit-user-select: none;
    -moz-user-select: none;
    -ms-user-select: none;
    user-select: none;
    -webkit-tap-highlight-color: transparent;
    cursor: pointer;
  }

  .cbx span {
    display: inline-block;
    vertical-align: middle;
  }

  .cbx span:first-child {
    position: relative;
    width: 20px;
    height: 20px;
    border-radius: 2px;
    vertical-align: middle;
    border: 1px solid var(--border-color-button);
    -webkit-transition: all 0.2s ease;
    -o-transition: all 0.2s ease;
    transition: all 0.2s ease;
  }

  .cbx span:first-child svg {
    position: absolute;
    z-index: 1;
    top: 6px;
    left: 4px;
    fill: none;
    stroke: white;
    stroke-width: 2.4;
    stroke-linecap: round;
    stroke-linejoin: round;
    stroke-dasharray: 16px;
    stroke-dashoffset: 0;
    visibility: hidden;
    -webkit-transition: all 0.3s ease;
    -o-transition: all 0.3s ease;
    transition: all 0.3s ease;
  }

  .inp-cbx:checked + .cbx span:first-child {
    border-color: var(--primary-color);
    background: var(--primary-color);
    -webkit-animation: check 0.3s ease;
    animation: check 0.3s ease;
  }

  .inp-cbx:checked + .cbx span:first-child svg {
    visibility: visible;
  }

  /* ==== Typing Indicator Styles ==== */
  .typing-indicator {
    will-change: transform;
    width: auto;
    border-radius: 5rem;
    margin-right: 0.8rem;
    display: table;
    position: relative;
    -webkit-animation: 2s bulge infinite ease-out;
    animation: 2s bulge infinite ease-out;
  }

  .typing-indicator span {
    height: 0.7rem;
    width: 0.7rem;
    float: left;
    background-color: var(--border-color-button);
    display: block;
    border-radius: 50%;
    opacity: 0.4;
  }

  .typing-indicator span:not(:last-child) {
    margin: 0 0.5rem 0 0;
  }

  .typing-indicator span:nth-of-type(1) {
    -webkit-animation: 1s blink infinite 0.3333s;
    animation: 1s blink infinite 0.3333s;
  }

  .typing-indicator span:nth-of-type(2) {
    -webkit-animation: 1s blink infinite 0.6666s;
    animation: 1s blink infinite 0.6666s;
  }

  .typing-indicator span:nth-of-type(3) {
    -webkit-animation: 1s blink infinite 0.9999s;
    animation: 1s blink infinite 0.9999s;
  }

  @-webkit-keyframes blink {
    50% {
      opacity: 1;
    }
  }

  @keyframes blink {
    50% {
      opacity: 1;
    }
  }

  @-webkit-keyframes bulge {
    50% {
      -webkit-transform: scale(1.05);
      transform: scale(1.05);
    }
  }

  @keyframes bulge {
    50% {
      -webkit-transform: scale(1.05);
      transform: scale(1.05);
    }
  }

  /* ==== Import Item Block Styles ==== */
  .import-item-block {
    width: 91%;
    height: 100%;
    padding: 2.4rem;
    border: 0.1rem dashed var(--border-color-button);
    border-radius: 0.4rem;
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-orient: vertical;
    -webkit-box-direction: normal;
    -ms-flex-direction: column;
    flex-direction: column;
    background: #fff;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    -webkit-box-pack: center;
    -ms-flex-pack: center;
    justify-content: center;
    -ms-flex-negative: 0;
    flex-shrink: 0;
    margin-top: 1.6rem;
    margin-left: auto;
    margin-right: auto;
  }

  .import-item-block.is-danger {
    border-color: #f14668;
  }

  .import-item-block.is-fullwidth {
    width: 100%;
  }

  .email-details-wrapper ~ .import-item-block {
    width: 95%;
  }

  .import-item-block .import-item-icon {
    height: 4rem;
  }

  .import-item-block .import-item-text {
    color: #95a5a6;
    margin: 1rem auto 1.2rem;
    text-align: center;
  }

  .import-item-block .import-item-text a {
    color: #000515;
    font-weight: var(--font-bold);
  }

  .import-item-block .import-preview-wrapper {
    display: flex;
  }

  .dropdown .import-item-block .import-preview-wrapper {
    display: flex;
    justify-content: center;
  }

  .dropdown-check-box-container {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: start;
    -ms-flex-align: start;
    align-items: flex-start;
    margin-bottom: 1.6rem;
  }

  .dropdown-check-box-container label {
    padding-top: 0.3rem;
  }

  .import-item-block .import-preview-block {
    width: 11.2rem;
    height: 10.8rem;
    border: 0.1rem dashed var(--border-color-button);
    border-radius: 0.4rem;
    padding: 0.8rem;
    position: relative;
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-orient: vertical;
    -webkit-box-direction: normal;
    -ms-flex-direction: column;
    flex-direction: column;
    -webkit-box-pack: center;
    -ms-flex-pack: center;
    justify-content: center;
    text-align: left;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
  }

  .import-item-block .import-preview-block:nth-child(4n + 0),
  .import-item-block .import-preview-block:last-child {
    margin-right: 0;
  }

  .import-item-block .import-preview-block.is-existing {
    border: 0.1rem solid var(--border-color-primary);
    background-color: var(--background-color-primary);
    font-weight: var(--font-bold);
    font-size: 1.15rem;
    text-align: center;
  }

  .import-item-block .import-preview-block .delete-block-icon {
    position: absolute;
    top: 0;
    right: 0;
    font-size: 1.3rem;
    padding: 0.4rem 0.6rem;
    color: var(--text-color-secondary);
    display: none;
  }

  .import-item-block .import-preview-block:hover .delete-block-icon {
    cursor: pointer;
    display: block;
  }

  .import-item-block .import-preview-img,
  .import-preview-block .import-preview-img {
    width: 5rem;
    height: 5rem;
    margin: 0.4rem auto 0;
    background-repeat: no-repeat;
    background-size: contain;
    border-radius: 0.4rem;
  }

  .import-preview-block .import-preview-img {
    margin: 0;
  }

  .import-item-list {
    margin-top: 1rem;
    padding-right: 3rem;
    padding-bottom: 7rem;
  }

  .import-item-list .import-preview-block {
    border-radius: 6px;
    border: 1px solid #e7e7e7;
    padding: 0.8rem;
    margin-bottom: 1rem;
  }

  .import-preview-img.not-pic {
    background-image: url(/images/preview-icon.svg);
    background-size: auto;
    background-position: center;
  }

  .import-item-block .preview-file-name {
    white-space: nowrap;
    overflow: hidden;
    -o-text-overflow: ellipsis;
    text-overflow: ellipsis;
    width: 100%;
    margin-top: 6px;
  }

  .import-preview-details .import-preview-details-item {
    width: 100%;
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

  .import-preview-details .progress-bar,
  .import-item-block .progress-bar {
    background-color: #ccc;
    border-radius: 12px;
    /* box-shadow: 0 1px 3px rgba(0, 0, 0, 0.2); */
    height: 5px;
    width: 500px;
    max-width: 100%;
    margin-top: 8px;
  }

  p.preview-file-name {
    font-weight: var(--font-bold);
  }

  .progress {
    background: #219653;
    border-radius: 12px;
    height: 5px;
    width: 0;
    -webkit-transition: width 0.5s ease-in;
    -o-transition: width 0.5s ease-in;
    transition: width 0.5s ease-in;
  }

  .progress-wide {
    width: 100%;
  }

  .import-preview-details .import-preview-details-item {
    width: 100%;
  }

  .import-preview-details .import-preview-details-item {
    width: 100%;
  }

  .import-preview-block .import-preview-details {
    width: calc(100% - 6.6rem);
  }

  .import-scrollable-wrapper .import-preview-block {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-pack: justify;
    -ms-flex-pack: justify;
    justify-content: space-between;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
  }

  .import-error-wrapper {
    min-width: 68%;
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-orient: vertical;
    -webkit-box-direction: normal;
    -ms-flex-direction: column;
    flex-direction: column;
  }

  .import-error-wrapper .error-item {
    margin-top: 0.8rem;
    background-color: rgba(255, 226, 179, 0.6);
    color: #8f5100;
    padding: 0.8rem 1.2rem;
    border-radius: 0.4rem;
  }

  /* ==== Recording Player Styles ==== */
  .recording-wrapper {
    width: 100%;
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
  }

  .recording-wrapper .recording-player {
    width: 88%;
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    margin-right: 1rem;
  }

  .recording-wrapper .volume-control {
    width: 24%;
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
  }

  .recording-wrapper .recording-player .recording-action-wrapper {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    -ms-flex-negative: 0;
    flex-shrink: 0;
    margin-right: 0.8rem;
  }

  .recording-wrapper .recording-player .recording-action {
    padding: 0.4rem;
    border-radius: 5rem;
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-pack: center;
    -ms-flex-pack: center;
    justify-content: center;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    -ms-flex-negative: 0;
    flex-shrink: 0;
    background: var(--neutral-color);
    height: 3.2rem;
    width: 3.2rem;
  }

  .recording-wrapper .recording-player .recording-action.play {
    margin-left: 0.4rem;
    margin-right: 0.4rem;
  }

  .recording-wrapper .recording-player .recording-action img {
    width: 100%;
  }

  .recording-wrapper .recording-player .recording-action:hover {
    cursor: pointer;
    background: var(--background-color-primary);
  }

  .recording-wrapper .volume-control .volume-icon {
    height: 1.6rem;
    margin-right: 0.8rem;
  }

  .recording-wrapper .recording-player .recording-timetrack,
  .recording-wrapper .volume-control .volume-track {
    border-radius: 5rem;
    padding: 0.1rem;
    height: 0.6rem;
    background: var(--text-color-primary);
    width: 100%;
    position: relative;
    margin-right: 0.8rem;
  }

  .recording-wrapper .recording-timetrack .time-indicator,
  .recording-wrapper .volume-control .volume-indicator {
    border-radius: 5rem;
    height: 0.4rem;
    background: var(--neutral-color);
    width: 60%;
    position: relative;
  }

  .recording-wrapper .recording-timetrack .time-indicator::after,
  .recording-wrapper .volume-control .volume-indicator::after {
    content: " ";
    height: 1.2rem;
    width: 1.2rem;
    background: var(--neutral-color);
    border: 0.1rem solid var(--text-color-primary);
    /*border-left-color: var(--neutral-color);*/
    position: absolute;
    right: 0.01rem;
    top: -0.4rem;
    border-radius: 5rem;
    z-index: 1;
  }

  /* ==== Embed Code Styles ==== */
  .embed-code-wrapper {
    width: 80%;
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-orient: vertical;
    -webkit-box-direction: normal;
    -ms-flex-direction: column;
    flex-direction: column;
    margin-bottom: 1rem;
    border: 0.1rem solid #3e4a57;
    background-color: #293645;
    color: var(--neutral-color);
    border-radius: 0.4rem;
  }

  .team-settings-wrapper .embed-code-wrapper .caution-text-wrapper {
    margin: 2.4rem 2.4rem 0.8rem;
    width: calc(100% - 4.8rem);
  }

  .embed-code-wrapper .input-group {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-orient: vertical;
    -webkit-box-direction: normal;
    -ms-flex-direction: column;
    flex-direction: column;
    font-size: 1.25rem;
    padding: 1.6rem 2.4rem 2.4rem;
    width: 50%;
  }

  .embed-code-wrapper .input-group .input-text {
    background-color: var(--background-color-dark);
    border-color: #515e6d;
    color: var(--neutral-color);
  }

  .embed-code-wrapper .input-group .input-text:focus {
    background-color: var(--background-color-dark) !important;
    border-color: var(--neutral-color);
  }

  .embed-code-wrapper .input-group .form-link {
    color: var(--neutral-color);
    font-size: 1.25rem;
  }

  .embed-code-wrapper .input-group .form-link:hover {
    color: #afb3b7;
  }

  .embed-code-wrapper pre {
    border-top: 0.1rem solid #3e4a57;
    height: auto;
    width: 100%;
    max-height: 32rem;
    -ms-flex-negative: 0;
    flex-shrink: 0;
    border-radius: 0.4rem;
    text-align: left;
    white-space: pre-wrap;
    background-color: #293645;
    color: var(--neutral-color);
    padding: 2.4rem 2.4rem 0.8rem;
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-orient: vertical;
    -webkit-box-direction: normal;
    -ms-flex-direction: column;
    flex-direction: column;
  }

  .embed-code-wrapper pre .snippet-header {
    margin-bottom: 1.6rem;
    font-size: 1.2em;
  }

  .embed-code-wrapper pre::-webkit-scrollbar-track {
    background: transparent;
  }

  .embed-code-wrapper pre::-webkit-scrollbar-thumb {
    background: #3e4a57;
  }

  .embed-code-wrapper hr.code-divider {
    background-color: #3e4a57;
    height: 0.1rem;
    width: calc(100% + 4.8rem);
    display: table;
    margin: 1.6rem -2.4rem;
  }

  .embed-code-wrapper code {
    font-size: 1.25rem;
    border-radius: 0.4rem;
  }

  .snippet-comment {
    color: rgb(255, 255, 255, 0.5);
  }

  .embed-code-wrapper .embed-code-footer {
    border-top: 0.1rem solid #3e4a57;
    padding: 1.6rem 2.4rem;
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    -webkit-box-pack: justify;
    -ms-flex-pack: justify;
    justify-content: space-between;
    border-bottom-left-radius: 0.4rem;
    border-bottom-right-radius: 0.4rem;
  }

  .embed-code-footer .copy-code-confirm {
    font-family: monospace;
    font-size: 1.6rem;
  }

  .embed-code-footer .buttons-group {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
  }

  .embed-code-footer .button.copy-code {
    -ms-flex-negative: 0;
    flex-shrink: 0;
  }

  .embed-code-footer .buttons-group .button.copy-code {
    margin-left: 0.8rem;
  }

  .embed-code-footer .button.is-link:hover {
    background: #515e6d;
  }

  .embed-code-footer .button.is-link {
    color: #f3f3f5;
    background: #495461;
    border-color: transparent;
  }

  .embed-code-footer .button.is-outlined:hover {
    color: #f3f3f5;
    border-color: #515e6d;
  }

  .embed-code-footer .button.is-outlined {
    color: #f3f3f5;
    background: transparent;
    border: 0.2rem solid #495461;
  }

  .embed-code-footer .setup-link {
    color: var(--neutral-color);
    margin-left: 0.8rem;
    font-size: 1.25rem;
  }

  .embed-code-footer .setup-link:hover {
    color: #afb3b7;
  }

  /* ==== Card Information Styles ==== */
  .billing-payment-block {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
  }

  .billing-payment-block:not(:last-of-type) {
    margin-bottom: 1.6rem;
  }

  .billing-payment-content {
    margin-top: -0.2rem;
  }

  .billing-payment-icon {
    height: 2rem;
    width: 2.6rem;
    margin-right: 0.8rem;
  }

  .billing-payment-icon.bank-card {
    height: 2.6rem;
    width: auto;
  }

  .billing-payment-item {
    margin-bottom: 0.2rem;
  }

  .billing-payment-item.actions {
    margin-top: 0.8rem;
  }

  .billing-payment-item.secondary {
    color: var(--text-color-secondary);
  }

  /* ==== Status Indicator Styles ==== */
  .conversation-top-line .media-left,
  .sender-avatar-wrapper,
  .comment-avatar-wrapper,
  .status-avatar-wrapper,
  .member-status-avatar-wrapper,
  .sidebar-avatar-wrapper {
    position: relative;
  }

  .online::after {
    background-color: var(--accent-color);
    border: 0.2rem solid var(--neutral-color);
    border-radius: 50%;
  }

  .offline::after {
    background-color: #afb3b7;
    border: 0.2rem solid var(--neutral-color);
    border-radius: 50%;
  }

  .on-call::after {
    background-color: var(--accent-color-two);
    border: 0.2rem solid var(--neutral-color);
    border-radius: 50%;
  }

  .other-status::after {
    background-color: #e67e22;
    border: 0.2rem solid var(--neutral-color);
    border-radius: 50%;
  }

  .status-avatar-wrapper.online::after,
  .status-avatar-wrapper.offline::after,
  .status-avatar-wrapper.on-call::after,
  .status-avatar-wrapper.other-status::after {
    position: absolute;
    content: " ";
    width: 1.2rem;
    height: 1.2rem;
    right: -0.1rem;
    bottom: 0.1rem;
  }

  .conversation-top-line .media-left.online::after,
  .conversation-top-line .media-left.offline::after,
  .conversation-top-line .media-left.other-status::after {
    position: absolute;
    content: " ";
    width: 1.2rem;
    height: 1.2rem;
    right: 0.1rem;
    bottom: -0.3rem;
  }

  .sender-avatar-wrapper.online::after,
  .sender-avatar-wrapper.offline::after,
  .sender-avatar-wrapper.on-call::after,
  .sender-avatar-wrapper.other-status::after,
  .member-status-avatar-wrapper.online::after,
  .member-status-avatar-wrapper.offline::after,
  .member-status-avatar-wrapper.on-call::after,
  .member-status-avatar-wrapper.other-status::after {
    position: absolute;
    content: " ";
    width: 1.1rem;
    height: 1.1rem;
    right: -0.2rem;
    bottom: -0.3rem;
  }

  .sidebar-avatar-wrapper.online::after,
  .sidebar-avatar-wrapper.offline::after,
  .sidebar-avatar-wrapper.other-status::after,
  .comment-avatar-wrapper.online::after,
  .comment-avatar-wrapper.offline::after,
  .comment-avatar-wrapper.other-status::after {
    position: absolute;
    content: " ";
    width: 1.2rem;
    height: 1.2rem;
    right: -0.3rem;
    bottom: 0.1rem;
  }

  .sidebar-avatar-wrapper .indicator {
    display: block;
    position: absolute;
    top: 1.8rem;
    left: 1.8rem;
    z-index: 11;
    width: 1.2rem;
    height: 1.2rem;
    border-radius: 50%;
    background: var(--accent-color);
    border: 2px solid #fff;
  }

  .sidebar-avatar-wrapper.has-placeholder.online::after,
  .sidebar-avatar-wrapper.has-placeholder.offline::after,
  .sidebar-avatar-wrapper.has-placeholder.other-status::after,
  .comment-avatar-wrapper.has-placeholder.online::after,
  .comment-avatar-wrapper.has-placeholder.offline::after,
  .comment-avatar-wrapper.has-placeholder.other-status::after {
    bottom: -0.1rem;
  }

  /* ==== Setup Guide Slideout Styles ==== */
  .guide-tabs-wrapper {
    padding: 2.4rem;
    border-bottom: 0.1rem solid var(--border-color-primary);
    background: var(--neutral-color);
  }

  .guide-tabs-header {
    font-size: 1.5rem;
    margin-bottom: 2.4rem;
  }

  .guide-tabs-container {
    display: -ms-grid;
    display: grid;
    -ms-grid-columns: 1fr 1.6rem 1fr 1.6rem 1fr 1.6rem 1fr;
    grid-template-columns: repeat(4, 1fr);
    grid-gap: 1.6rem;
  }

  .guide-tabs-container .guide-tab-block {
    border: 0.1rem solid var(--border-color-button);
    border-radius: 0.4rem;
    padding: 1.6rem;
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    background: var(--neutral-color);
    -webkit-transition: all 140ms ease-in-out 0s;
    -o-transition: all 140ms ease-in-out 0s;
    transition: all 140ms ease-in-out 0s;
  }

  .guide-tabs-container .guide-tab-block.is-active {
    background: var(--text-color-primary);
    color: var(--neutral-color);
    border-color: var(--text-color-primary);
  }

  .guide-tabs-container .guide-tab-block.is-completed {
    background: var(--background-color-primary);
    color: var(--text-color-secondary);
  }

  .guide-tabs-container .guide-tab-block:hover {
    border-color: var(--text-color-primary);
    cursor: pointer;
  }

  .guide-tabs-container .guide-tab-block.is-active.is-completed {
    background: var(--text-color-primary);
    color: #afb3b7;
  }

  .guide-tab-block .guide-tab-select {
    height: 2.8rem;
    width: 2.8rem;
    -ms-flex-negative: 0;
    flex-shrink: 0;
    border: 0.1rem solid var(--border-color-button);
    border-radius: 5rem;
    margin-right: 1.6rem;
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    -webkit-box-pack: center;
    -ms-flex-pack: center;
    justify-content: center;
    background: var(--neutral-color);
    -webkit-transition: all 140ms ease-in-out 0s;
    -o-transition: all 140ms ease-in-out 0s;
    transition: all 140ms ease-in-out 0s;
  }

  .guide-tab-block:hover .guide-tab-select {
    border-color: var(--text-color-primary);
  }

  .guide-tab-block.is-completed .guide-tab-select {
    border-color: var(--accent-color);
    background-color: var(--accent-color);
  }

  .guide-tab-block .guide-tab-inner {
    display: none;
    background: var(--neutral-color);
    width: 1.8rem;
    height: 1.8rem;
    -ms-flex-negative: 0;
    flex-shrink: 0;
    border-radius: 5rem;
  }

  .guide-tab-block.is-active .guide-tab-select {
    background: var(--text-color-primary);
    border-color: var(--neutral-color);
  }

  .guide-tab-block.is-active .guide-tab-inner {
    display: block;
  }

  .guide-tab-block.is-active.is-completed .guide-tab-inner {
    display: none;
  }

  .guide-tab-block .guide-tab-details .guide-tab-title {
    font-size: 1.5rem;
  }

  .guide-tab-block .guide-tab-details .guide-tab-subtext {
    color: var(--text-color-secondary);
  }

  .guide-tab-block.is-active .guide-tab-details .guide-tab-subtext {
    color: #afb3b7;
  }

  .guide-tab-block .completed-indicator {
    color: var(--neutral-color);
    display: none;
    font-size: 1.2rem;
    margin-top: 0.1rem;
  }

  .guide-tab-block.is-completed .completed-indicator {
    display: block;
  }

  .guide-body.is-opened {
    padding: 2.4rem 2.4rem 5.6rem;
    background-color: var(--background-color-primary);
    overflow-y: auto;
    -webkit-box-flex: 0;
    -ms-flex-positive: 0;
    flex-grow: 0;
  }

  .guide-body .guide-body-header {
    font-size: 1.5rem;
    margin-bottom: 0.4rem;
  }

  .guide-body .guide-body-subheader {
    margin-bottom: 1.6rem;
  }

  .guide-body .trial-rewards-wrapper {
    margin-bottom: 2.4rem;
    width: 78%;
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
  }

  .trial-rewards-wrapper .trial-rewards-label {
    margin-left: 0.8rem;
    -ms-flex-negative: 0;
    flex-shrink: 0;
  }

  .trial-rewards-wrapper .progress {
    height: 0.7rem;
    border-radius: 50rem;
    margin-bottom: 0 !important;
  }

  .trial-rewards-wrapper .progress::-webkit-progress-bar {
    background-color: #e8ecf1;
  }

  .trial-rewards-wrapper .progress::-webkit-progress-value {
    background-color: var(--accent-color);
    border-radius: 50rem;
  }

  .trial-rewards-wrapper .progress::-moz-progress-bar {
    background-color: var(--accent-color);
  }

  .trial-rewards-wrapper .progress::-ms-fill {
    background-color: var(--accent-color);
    border: none;
  }

  .guide-steps-wrapper {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    max-width: 108rem;
    margin: 0 auto;
  }

  .guide-steps-wrapper .guide-info-wrapper {
    padding-right: 2.4rem;
    width: 40%;
  }

  .guide-info-wrapper .header-text {
    margin-bottom: 0.8rem;
  }

  .guide-info-wrapper .video-info {
    line-height: 1.6;
    margin-bottom: 1.6rem;
  }

  .guide-info-wrapper .video-cta-wrapper {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
  }

  .guide-info-wrapper .video-cta-wrapper .button {
    margin-right: 1.2rem;
  }

  .guide-info-wrapper .button i {
    font-size: 1.4rem;
    padding: 0.4rem;
  }

  .guide-info-wrapper .button .icon:first-child:not(:last-child) {
    margin-right: 0.4rem;
  }

  .guide-steps-wrapper .guide-steps-container {
    width: 60%;
    -ms-flex-negative: 0;
    flex-shrink: 0;
  }

  .guide-steps-wrapper .guide-step-block {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    padding: 1.6rem 2.4rem 1.6rem 1.6rem;
    border: 0.1rem solid var(--border-color-button);
    border-radius: 0.4rem;
    background: var(--neutral-color);
    margin-bottom: 1.6rem;
    -webkit-box-pack: justify;
    -ms-flex-pack: justify;
    justify-content: space-between;
    -webkit-transition: all 140ms ease-in-out 0s;
    -o-transition: all 140ms ease-in-out 0s;
    transition: all 140ms ease-in-out 0s;
  }

  .guide-steps-wrapper .guide-step-block:hover {
    border-color: var(--text-color-primary);
    cursor: pointer;
  }

  .guide-steps-wrapper .guide-step-block.is-completed {
    color: var(--text-color-secondary);
    background: var(--background-color-primary);
  }

  .guide-steps-wrapper .guide-step-block.is-completed:hover {
    border-color: var(--border-color-button);
    cursor: default;
  }

  .guide-step-block .step-title {
    margin-bottom: 0.2rem;
  }

  .guide-step-block .step-trial-reward {
    font-size: 1.15rem;
    color: var(--text-color-secondary);
  }

  .guide-step-block .step-completed-indicator {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
  }

  .guide-step-block .step-completed-checkbox {
    margin-right: 0.4rem;
  }

  /* ==== Loading Overlay Styles ==== */
  .has-loading-overlay {
    position: relative;
  }

  .loading-overlay {
    position: absolute;
    height: 100%;
    width: 100%;
    top: 0;
    left: 0;
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-pack: center;
    -ms-flex-pack: center;
    justify-content: center;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    background: rgba(27, 32, 39, 0.5);
  }

  .loading-overlay .lds-ring {
    width: 48px;
    height: 48px;
  }

  .loading-overlay .lds-ring div {
    width: 48px;
    height: 48px;
  }

  /* ==== Tags Styles ==== */
  .tag-block {
    font-size: 1.1rem;
    color: var(--text-color-primary);
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    height: 2.4rem;
    padding: 0 0.8rem 0 1.1rem;
    border: 0.1rem solid var(--border-color-button);
    background: var(--neutral-color);
    border-radius: 5rem;
    margin: 0 0.4rem 0.4rem 0;
    max-width: 100%;
    font-weight: var(--font-bold);
    -webkit-transition: background-color 140ms ease-in-out 0s;
    -o-transition: background-color 140ms ease-in-out 0s;
    transition: background-color 140ms ease-in-out 0s;
  }

  .tag-block:hover {
    background: var(--background-color-primary);
    cursor: pointer;
  }

  .tag-block.static:hover {
    background: var(--neutral-color);
  }

  .tag-block .tag-text {
    white-space: nowrap;
    overflow: hidden;
    -o-text-overflow: ellipsis;
    text-overflow: ellipsis;
    margin-right: 0.3rem;
    font-weight: 500;
  }

  .tag-block .tag-close-icon {
    height: 1.6rem;
    transform: translateX(4px);
  }

  .tag-block:hover .tag-close-icon {
    display: block;
    cursor: pointer;
  }

  .floating-dialer {
    position: absolute;
    top: 5%;
    right: 5%;
    z-index: 4000;
    cursor: move;
    width: 385px;
  }

  .floating-dialer .dropdown-menu-background input[type="checkbox"]:checked {
    color: #fff;
    background: #6ece9d;
    border-color: #6ece9d;
  }

  .float-close {
    position: absolute;
    right: 8px;
    top: 2px;
    cursor: pointer;
  }

  .floating-dialer-ex-actions {
    height: 45px;
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: end;
    -ms-flex-align: end;
    align-items: flex-end;
  }

  .floating-dialer-ex-left {
    min-width: 50%;
    position: relative;
    padding-right: 0.8rem;
  }

  .floating-dialer-ex-info-inner {
    display: inline-block;
    -o-text-overflow: ellipsis;
    text-overflow: ellipsis;
    max-width: 180px;
    overflow: hidden;
    white-space: nowrap;
    padding-left: 8px;
  }

  .floating-dialer-ex-info {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: end;
    -ms-flex-align: end;
    align-items: flex-end;
  }

  .floating-custom-btn.button.is-small {
    font-weight: var(--font-bold);
    color: #000515;
    background: #6ece9d;
    border-color: #6ece9d;
  }

  .floating-custom-btn.button.is-small:focus {
    outline: 0;
    border-color: #6ece9d;
  }

  .floating-custom-btn.button.is-small {
    font-weight: var(--font-bold);
    color: #000515;
    background: #6ece9d;
    border-color: #6ece9d;
    height: 30px;
    -webkit-box-shadow: none;
    box-shadow: none;
  }

  .floating-tag {
    font-size: 1.1rem;
    padding: 0.2rem 1rem;
    border-radius: 66px;
    border: 1px solid #575757;
    display: inline-block;
    margin-top: 0.4rem;
  }

  .floating-dialer-ex-details-container {
    background: #1b2127;
    border-radius: 6px;
    margin-bottom: 0.4rem;
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    -webkit-box-pack: justify;
    -ms-flex-pack: justify;
    justify-content: space-between;
    padding: 1rem 1.6rem;
    color: #fff;
  }

  .floating-dialer-ex-details-container h3 {
    max-width: 100%;
    overflow: hidden;
    -o-text-overflow: ellipsis;
    text-overflow: ellipsis;
    font-weight: var(--font-bold);
    white-space: nowrap;
    color: #fff;
  }

  .tag-input input {
    background: none;
    border: none;
    width: 100%;
    font-size: inherit;
    color: var(--text-color-primary);
    font-family: atlas;
    height: 22px;
  }

  .floating-header-pill {
    background-color: var(--background-color-dark);
    color: var(--neutral-color);
    font-weight: var(--font-bold);
    display: inline-block;
    padding: 6px 14px;
    border-radius: 50px;
    font-size: 1rem;
    -webkit-box-shadow: 0 0.5rem 1rem rgba(0, 0, 0, 0.15) !important;
    box-shadow: 0 0.5rem 1rem rgba(0, 0, 0, 0.15) !important;
  }

  .floating-dialer-container {
    background-color: #1b2127;
    margin-top: 6px;
    border-radius: 6px;
    -webkit-box-shadow: 0 0.5rem 1rem rgba(0, 0, 0, 0.15) !important;
    box-shadow: 0 0.5rem 1rem rgba(0, 0, 0, 0.15) !important;
  }

  .floating-dialer-info {
    padding: 1.6rem;
  }

  .avatar-container {
    height: 32px;
    width: 32px;
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    -webkit-box-pack: center;
    -ms-flex-pack: center;
    justify-content: center;
    border-radius: 4px;
    overflow: hidden;
    background-color: #27ae60;
    color: var(--neutral-color);
    font-weight: var(--font-bold);
    font-size: 1.4rem;
  }

  .avatar-container img {
    min-width: 100%;
  }

  .floating-info-name {
    color: var(--neutral-color);
    font-weight: var(--font-bold);
    display: block;
  }

  .floating-info-sub-detail {
    color: #f3f3f5;
    font-size: 1rem;
  }

  .floating-dialer-info {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: end;
    -ms-flex-align: end;
    align-items: flex-end;
    -webkit-box-pack: justify;
    -ms-flex-pack: justify;
    justify-content: space-between;
    background: #1b2127;
    border-radius: 6px;
  }

  .floating-info-link {
    color: var(--neutral-color);
    font-weight: var(--font-bold);
  }

  .floating-inner-wrapper {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
  }

  .floating-info-detail-wrapper {
    padding-left: 0.8rem;
  }

  .floating-dialer-group-avatar-inner-container {
    height: 2.4rem;
    width: 2.4rem;
    border-radius: 50%;
    position: relative;
    overflow: hidden;
    border: 1px solid #1a2632;
    background: #529264;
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

  .floating-dialer-group-avatar-inner-container span {
    color: #fff;
  }

  .floating-dialer-group-avatar-inner-container.c-adjusted {
    -webkit-transform: translateX(-1rem);
    -ms-transform: translateX(-1rem);
    transform: translateX(-1rem);
  }

  .floating-dialer-group-avatar-inner-container img {
    height: 100%;
    width: 100%;
  }

  .floating-dialer-group-avatar-container {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    margin-right: 0.5rem;
  }

  .floating-dialer-group-avatar-container .icon {
    color: #fff;
    cursor: pointer;
    -webkit-transform: translateX(-0.7rem);
    -ms-transform: translateX(-0.7rem);
    transform: translateX(-0.7rem);
  }

  .floating-dialer-btn-group {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    padding: 0.8rem 1.2rem;
    background: #393e45;
    border-radius: 8px;
  }

  .floating-dialer-actions .call-action-wrapper .call-action:hover {
    background: #4b525b;
    cursor: pointer;
  }

  .floating-dialer-actions {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    -webkit-box-pack: justify;
    -ms-flex-pack: justify;
    justify-content: space-between;
    padding: 1.3rem 1.6rem;
  }

  .floating-dialer-btn-group.call-action-wrapper .call-action:not(:last-child) {
    margin-right: 1rem;
  }

  .floating-dialer-btn-group.call-action-wrapper .call-action.disabled {
    opacity: 0.2;
    cursor: not-allowed;
  }

  .floating-dialer-btn-group.call-action-wrapper .call-action.disabled:not(:last-child) {
    background: #000000a6 !important;
  }

  .floating-dialer .dropdown-menu {
    position: relative !important;
    background-color: var(--background-color-dark);
    border: 0.1rem solid #1b2127 !important;
    display: none;
  }

  .floating-dialer .dropdown-menu.is-opened {
    display: block;
  }

  .floating-dialer .dropdown-menu.number-pad .number-pad-wrapper {
    max-width: 350px;
    margin: auto;
  }

  .floating-dialer .dropdown-menu.number-pad .number-pad-wrapper .number-input-wrapper {
    -webkit-box-pack: center;
    -ms-flex-pack: center;
    justify-content: center;
  }

  .floating-dialer .dropdown-menu.number-pad .number-pad-wrapper .input-text {
    width: auto;
  }

  .floating-dialer .dropdown-menu.assign-conversation {
    position: relative;
    top: 0;
    width: 100%;
    margin: auto;
    -webkit-box-shadow: none;
    box-shadow: none;
    border: none;
  }

  .floating-dialer .dropdown-menu.is-dark .dropdown-content {
    background-color: #1b2127;
  }

  .floating-dialer .dropdown-list-header {
    padding: 0.7rem 1.4rem 1.2rem 1.1rem;
    font-size: 1.2rem !important;
    color: #e67e22;
    font-weight: var(--font-bold);
    display: block;
  }

  .floating-dialer .dropdown-menu.is-dark {
    border: 0.1rem solid var(--background-color-dark);
    background-color: var(--background-color-dark);
  }

  .floating-dialer .dropdown-item-search-form {
    display: -ms-grid;
    display: grid;
    -ms-grid-columns: auto 40px;
    grid-template-columns: auto 40px;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    background: #323b44;
    border-radius: 55px;
  }

  .floating-dialer .dropdown-item-search-form input {
    background: transparent !important;
    border: none !important;
    padding: 1rem 1rem 1rem 1.5rem;
  }

  .floating-dialer .dropdown-item-search-form input {
    color: var(--neutral-color) !important;
  }

  .floating-dialer .dropdown-item-search-form input::-webkit-input-placeholder {
    color: rgb(168, 168, 168) !important;
    font-family: "Atlas", sans-serif !important;
  }

  .floating-dialer .dropdown-item-search-form input::-moz-placeholder {
    color: rgb(168, 168, 168) !important;
    font-family: "Atlas", sans-serif !important;
  }

  .floating-dialer .dropdown-item-search-form input:-ms-input-placeholder {
    color: rgb(168, 168, 168) !important;
    font-family: "Atlas", sans-serif !important;
  }

  .floating-dialer .dropdown-item-search-form input::-ms-input-placeholder {
    color: rgb(168, 168, 168) !important;
    font-family: "Atlas", sans-serif !important;
  }

  .floating-dialer .dropdown-item-search-form input::placeholder {
    color: rgb(168, 168, 168) !important;
    font-family: "Atlas", sans-serif !important;
  }

  .floating-dialer .search-icon-container {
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

  .floating-dialer .dropdown-item.head .dropdown-item {
    padding: 0;
  }

  .floating-dialer .dropdown-item.head {
    padding-left: 1.6rem;
    padding-right: 1.6rem;
    padding-top: 0;
  }

  .call-action-wrapper .call-action.action {
    background: #4d5864;
    cursor: pointer;
  }

  .floating-dialer .dropdown-list-container:not(:last-child) {
    margin-bottom: 2rem;
  }

  .floating-dialer input.input.search-field {
    background-color: rgb(50, 54, 59);
    border-color: #ffffff73;
    color: var(--neutral-color);
    min-height: 40px;
    border-radius: 6666px;
    padding-left: 4rem !important;
  }

  .floating-dialer input.input.search-field:focus,
  .floating-dialer input.input.search-field:active {
    background-color: rgb(50, 54, 59) !important;
    border-color: #ffffff;
  }

  .floating-dialer .fa-search {
    font-size: 16px;
  }

  .floating-dialer .level-item-link-container img.call-action-icon {
    width: 1.8rem;
    position: relative;
  }

  .floating-dialer .dropdown-menu .level-item-link-container .button.is-link {
    background: #32363c;
    border-color: transparent;
  }

  .floating-dialer .dropdown-menu .level-item-link-container .button.is-link {
    padding-left: 0.6rem;
    padding-right: 0.6rem;
    width: 4rem;
    min-width: 4rem;
    border-radius: 5px;
  }

  .floating-dialer .avatar {
    position: relative;
  }

  .floating-dialer .avatar-placeholder {
    position: relative;
    border-radius: 50%;
  }

  .floating-dialer .avatar-placeholder.offline::after,
  .floating-dialer .avatar-placeholder.online::after {
    content: " ";
    position: absolute;
    background: var(--accent-color-two);
    height: 1.2rem;
    width: 1.2rem;
    bottom: 0;
    left: 2.5rem;
    border-radius: 5rem;
    border: 0.2rem solid #1b2127;
    left: 100%;
    transform: translate(-60%, 10%);
  }

  .floating-dialer .avatar-placeholder.online::after {
    background: var(--accent-color);
  }

  .floating-transfer-toggle-container {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    margin-top: 0.2rem;
  }

  .floating-transfer-toggle {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    color: #fff;
    font-size: 1rem;
    border: 1px solid #525c68;
    height: 1.6rem;
    -webkit-box-pack: center;
    -ms-flex-pack: center;
    justify-content: center;
    padding-left: 0.5rem;
    padding-right: 0.5rem;
    border-radius: 52px;
    background: #293645;
    margin-right: 1rem;
    cursor: pointer;
  }

  .floating-transfer-toggle .icon {
    padding-top: 0.2rem;
  }

  .floating-dialer .input-group .select-option {
    background-color: transparent !important;
    color: #fff;
  }

  .floating-dialer .input-group .select-option option {
    color: var(--text-color-primary);
  }

  /* .floating-dialer .dropdown-menu .dropdown-menu-body {
  overflow-y: auto;
  max-height: 28rem;
  padding: 0 .16rem;
  margin: 0 -.8rem;
} */

  .floating-dialer .dropdown-menu-tab {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    -webkit-box-pack: start;
    -ms-flex-pack: start;
    justify-content: flex-start;
    position: absolute;
    width: 100%;
    position: sticky;
    top: 0;
    background-color: #1b2127;
    -webkit-box-shadow: 0 1px #ffffff17;
    box-shadow: 0 1px #ffffff17;
    z-index: 200;
    padding: 0 1.6rem;
  }

  .floating-dialer .dropdown-list-container .dropdown-menu-tab {
    padding: 0;
  }

  .floating-dialer .dropdown-menu-tab .dropdown-menu-tab-item {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-pack: center;
    -ms-flex-pack: center;
    justify-content: center;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    color: #acaeb1;
    height: 4.5rem;
    margin-bottom: 0.4rem;
    cursor: pointer;
    position: relative;
    margin-right: 4rem;
  }

  .floating-dialer .dropdown-accordion-item {
    width: 100%;
    background: rgb(41 46 52);
    border: 1px solid rgba(255, 255, 255, 0.1);
    border-radius: 0.8rem;
    padding: 0 1.5rem;
    margin-top: 1.6rem;
    padding-bottom: 1.6rem;
  }

  .floating-dialer .dropdown-accordion-item .nested {
    margin: 0 -1.5rem;
    width: 110%;
  }

  .floating-dialer .dropdown-menu-generic-item.active ~ .dropdown-accordion-item.nested {
    margin-top: 1.6rem;
  }

  .floating-dialer .dropdown-accordion-item h4 {
    height: 45px;
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-pack: justify;
    -ms-flex-pack: justify;
    justify-content: space-between;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    font-weight: var(--font-bold);
    font-size: 1.2rem;
    cursor: pointer;
    margin: 0.6rem 0;
  }

  .floating-dialer .js-tab-container {
    display: none;
  }

  .floating-dialer .js-tab-container.active {
    display: block;
  }

  .floating-dialer .dropdown-menu-tab .dropdown-menu-tab-item::after {
    content: "";
    height: 2px;
    width: 0%;
    background: transparent;
    display: block;
    position: absolute;
    bottom: -4px;
    border-radius: 1rem;
    -webkit-transition: all 0.3s linear;
    -o-transition: all 0.3s linear;
    transition: all 0.3s linear;
  }

  .floating-dialer .dropdown-menu-tab .dropdown-menu-tab-item.active {
    color: #f3f3f5;
    font-weight: var(--font-bold);
  }

  .floating-dialer .dropdown-menu-tab .dropdown-menu-tab-item.active {
    color: #f3f3f5;
    font-weight: var(--font-bold);
  }

  .floating-dialer .dropdown-menu-tab .dropdown-menu-tab-item.active::after {
    color: #f3f3f5;
    font-weight: var(--font-bold);
    background: #e69822;
    width: 100%;
  }

  .floating-dialer .dropdown-content {
    padding: 0 0rem;
  }

  .floating-dialer .dropdown-menu-generic-header {
    font-weight: var(--font-bold);
    font-size: 1.3rem;
    color: #f3f3f5;
    margin-bottom: 1.4rem;
    padding-top: 2.4rem;
  }

  .floating-dialer .dropdown-menu-generic-header:first {
    padding-top: 2rem;
  }

  .floating-dialer .dropdown-menu-body-text {
    color: #b0b2b5;
  }

  .floating-dialer .dropdown-menu-generic-item {
    display: none;
  }

  .dropdown-content-sticky-header {
    padding: 1rem 1.6rem;
    border-bottom: 1px solid rgba(255, 255, 255, 0.067);
    /* border-top: 1px solid rgba(255, 255, 255, 0.067); */
  }

  .floating-dialer .dropdown-menu-background {
    margin-bottom: 1.6rem;
    padding-bottom: 2.4rem;
    border-bottom: 1px solid rgba(143, 143, 143, 0.151);
  }

  .floating-dialer .button.header-action.button.is-link.is-small {
    height: auto;
  }

  .floating-dialer .team-member-link-block .level-right {
    width: 20% !important;
  }

  .floating-dialer .dropdown-menu-generic-item.active {
    display: block;
  }

  .floating-dialer .dropdown-menu-script-inner.content {
    padding-top: 1.6rem;
    display: none;
    padding-bottom: 0;
    margin-bottom: 0;
  }

  .floating-dialer .dropdown-menu-script-inner.content.active {
    display: block;
  }

  .floating-dialer .dropdown-menu-script-inner.no-h-padding {
    padding: 1.4rem 0rem 1.4rem 0rem;
  }

  .floating-dialer .dropdown-menu-script-inner.no-h-padding .container-check {
    margin-bottom: 0;
  }

  .floating-dialer .dropdown-menu-script-inner label {
    color: #fff;
    font-weight: var(--font-regular);
  }

  .floating-dialer .dropdown-menu-script-sub-header,
  .dropdown-menu-script-list-header {
    font-weight: var(--font-bold);
    font-size: 1.3rem;
    color: #f3f3f5;
    margin-bottom: 1rem;
  }

  .floating-dialer .dropdown-menu .dropdown-menu-body {
    margin: 0 0rem;
    padding: 0rem 1.6rem 3rem;
    max-height: 37rem;
    position: relative;
  }

  .floating-dialer .dropdown-menu-script-inner-header {
    font-weight: var(--font-bold);
    font-size: 1.3rem;
    color: #f3f3f5;
    padding-bottom: 1rem;
    border-bottom: 1px solid #393d43;
    margin-bottom: 2.4rem;
  }

  .floating-dialer .dropdown-menu-script-greet {
    font-size: 1.3rem;
    color: #c2c3c6;
    display: block;
    margin: 1.6rem 0 2.4rem 0;
  }

  .floating-dialer .dropdown-menu-main-container {
    height: 100%;
  }

  .floating-dialer .dropdown-menu .dropdown-menu-body .dropdown-menu-script-inner p {
    color: #c2c3c6;
    display: block;
    margin-bottom: 1.6rem;
  }

  .floating-dialer .dropdown-menu-script-list li:not(:first-child) {
    font-size: 1.3rem;
    color: #c2c3c6;
    padding: 0.4rem 0;
  }

  .floating-dialer .dropdown-menu-script-list li:first-child {
    margin: 3.2rem 0 0.8rem 0;
  }

  .floating-dialer .dropdown-menu-script-list li:not(:first-child)::before {
    content: "";
    height: 5px;
    width: 5px;
    border-radius: 50%;
    background: #fff;
    display: inline-block;
    margin: 0 0.8rem 0.2rem 0;
  }

  .floating-dialer .dropdown-menu-input-container {
    padding: 0.8rem 0 0 0;
  }

  .floating-dialer .dropdown-menu-input-container .dropdown-menu-toggle-input-inner-container {
    display: none;
  }

  .floating-dialer .dropdown-menu-input-container.active .dropdown-menu-toggle-input-inner-container {
    display: block;
  }

  .floating-dialer .dropdown-menu-input-container-header span {
    display: block;
    color: #ffffff;
    font-weight: bold;
  }

  .floating-dialer .dropdown-menu-input-container-header {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-pack: justify;
    -ms-flex-pack: justify;
    justify-content: space-between;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    margin-bottom: 0rem;
    -webkit-transition: all 0.3s linear;
    -o-transition: all 0.3s linear;
    transition: all 0.3s linear;
  }

  .floating-dialer .dropdown-menu-input-container.active .dropdown-menu-input-container-header {
    margin-bottom: 1.6rem;
  }

  .floating-dialer .dropdown-menu-input-container-header .fas {
    font-size: 1.6rem;
    cursor: pointer;
  }

  /* .floating-dialer .dropdown-menu-toggle-input-inner-container {
  display: flex;
  align-items: center;
} */

  .floating-dialer .dropdown-control {
    padding: 0.8rem 1rem;
    border-radius: 6px;
    border: 1px solid rgb(255 255 255 / 34%);
    width: 100%;
    background: #2c2c2c3a;
    -webkit-transition: all 0.3s linear;
    -o-transition: all 0.3s linear;
    transition: all 0.3s linear;
    color: #e6e8eb;
    min-height: 40px;
  }

  .floating-dialer small.info-text {
    color: #bbb;
  }

  .floating-dialer-inner-container {
    border-radius: 16px;
  }

  .floating-dialer .dropdown-control:focus {
    border: 1px solid #fff;
  }

  .floating-dialer .container {
    position: relative;
    padding-left: 26px;
    margin-bottom: 20px;
    cursor: pointer;
    -webkit-user-select: none;
    -moz-user-select: none;
    -ms-user-select: none;
    user-select: none;
    display: block;
  }

  .floating-dialer .container input {
    position: absolute;
    opacity: 0;
    cursor: pointer;
  }

  .floating-dialer .checkmark {
    position: absolute;
    top: 2px;
    left: 0;
    min-height: 16px;
    min-width: 16px;
    border-radius: 50%;
    border: 2px solid #4c845d;
  }

  .floating-dialer .checkmark:after {
    content: "";
    position: absolute;
    display: none;
  }

  .floating-dialer .container input:checked ~ .checkmark:after {
    display: block;
  }

  .floating-dialer .container .checkmark:after {
    top: 1px;
    left: 1px;
    min-width: 10px;
    min-height: 10px;
    border-radius: 50%;
    background: #4c845d;
  }

  .floating-dialer .settings-divider {
    background-color: #f5f5f514;
    border: none;
    display: block;
    height: 2px;
    margin: 3.5rem -16px;
  }

  .floating-dialer .dropdown-menu-toggle-input-inner-container .call-purpose-tag-wrapper .call-purpose-tag {
    color: #f3f3f5;
    margin: 0.4rem 1rem 0.8rem 0;
    background: #393e44;
    border: 1px solid #8f8f8f38;
  }

  .floating-dialer .dropdown-menu-toggle-input-inner-container .call-purpose-tag-wrapper .call-purpose-tag:hover {
    background: rgba(58, 62, 67, 0);
  }

  .floating-dialer .radio-select-group .radio-select {
    display: none;
  }

  .floating-dialer .link-right {
    display: flex;
    justify-content: flex-end;
    padding-top: 8px;
  }

  .floating-dialer .is-link {
    color: #6ecf9d;
  }

  .floating-dialer .radio-select-group.for-sentiment .radio-select:checked + .radio-select-label {
    background: var(--background-color-primary);
    border-color: var(--border-color-button);
    -webkit-transform: scale(1.1);
    -ms-transform: scale(1.1);
    transform: scale(1.1);
  }

  .floating-dialer .radio-select-group.for-sentiment .radio-select-label {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    -webkit-box-pack: center;
    -ms-flex-pack: center;
    justify-content: center;
    height: 3.2rem;
    width: 3.2rem;
    border-radius: 50%;
    font-size: 2rem;
    margin-right: 0.6rem;
    border: 1px solid transparent;
    cursor: pointer;
    -webkit-transition: all 100ms ease-in-out;
    -o-transition: all 100ms ease-in-out;
    transition: all 100ms ease-in-out;
  }

  .floating-dialer .radio-select-group.for-sentiment .radio-select:checked + .radio-select-label {
    background: #f5f5f538;
    border-color: #f5f5f538;
    -webkit-transform: scale(1.1);
    -ms-transform: scale(1.1);
    transform: scale(1.1);
  }

  .floating-dialer .radio-select-group {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -ms-flex-wrap: wrap;
    flex-wrap: wrap;
  }

  .floating-dialer .container.no-space {
    margin-bottom: 0px;
  }

  .dropdown-menu-script-inner .input-group:not(:last-child) {
    margin-bottom: 1.6rem;
  }

  .floating-dialer .input-group .select-option {
    background-color: #1b2127;
    border: 1px solid rgba(228, 228, 228, 44%);
    color: #ffffff8c;
  }

  .floating-dialer .input-group .select-option:focus {
    border: 1px solid #fff;
  }

  .floating-dialer .input-group .select-option option {
    background-color: #1b2127;
    color: rgba(255, 255, 255, 0.781);
  }

  .floating-dialer .input-btn {
    margin: 1rem 0 2rem 0;
  }

  .dropdown-menu-script-inner .container-check {
    display: block;
    position: relative;
    padding-left: 35px;
    margin-bottom: 12px;
    cursor: pointer;
    -webkit-user-select: none;
    -moz-user-select: none;
    -ms-user-select: none;
    user-select: none;
  }

  /* Hide the browser's default checkbox */
  .dropdown-menu-script-inner .container-check input {
    position: absolute;
    opacity: 0;
    cursor: pointer;
    height: 0;
    width: 0;
  }

  /* Create a custom checkbox */
  .dropdown-menu-script-inner .checkmark-check {
    position: absolute;
    top: 0;
    left: 0;
    height: 18px;
    width: 18px;
    border: 2px solid #4c845d;
    border-radius: 4px;
  }

  /* On mouse-over, add a grey background color */
  .dropdown-menu-script-inner .container:hover input ~ .checkmark-check {
    background-color: #ccc;
  }

  /* When the checkbox is checked, add a blue background */
  .dropdown-menu-script-inner .container-check input:checked ~ .checkmark-check {
    background-color: #4c845d;
  }

  /* Create the checkmark/indicator (hidden when not checked) */
  .dropdown-menu-script-inner .checkmark-check:after {
    content: "";
    position: absolute;
    display: none;
  }

  /* Show the checkmark when checked */
  .dropdown-menu-script-inner .container-check input:checked ~ .checkmark-check:after {
    display: block;
  }

  /* Style the checkmark/indicator */
  .dropdown-menu-script-inner .container-check .checkmark-check:after {
    left: 5px;
    top: 2px;
    width: 5px;
    height: 9px;
    border: solid white;
    border-width: 0 3px 3px 0;
    -webkit-transform: rotate(45deg);
    -ms-transform: rotate(45deg);
    transform: rotate(45deg);
  }

  .list-accordion-item {
    height: 50px;
    overflow: hidden;
    -webkit-transition: all 0.3s linear;
    -o-transition: all 0.3s linear;
    transition: all 0.3s linear;
    border: 1px solid #e0e0e0;
    margin-bottom: 0.8rem;
    border-radius: 0.6rem;
  }

  .list-accordion-item hr {
    height: 1px;
    background: #f2f2f2;
    width: calc(100% - 3.2rem);
    margin: 0 auto;
  }

  .list-accordion-arr-down {
    width: 9px;
    position: absolute;
    right: 1.6rem;
    top: 50%;
    -webkit-transform: translateY(-50%) rotate(0deg);
    -ms-transform: translateY(-50%) rotate(0deg);
    transform: translateY(-50%) rotate(0deg);
    -webkit-transform-origin: center;
    -ms-transform-origin: center;
    transform-origin: center;
    -webkit-transition: all 0.2s linear;
    -o-transition: all 0.2s linear;
    transition: all 0.2s linear;
  }

  .list-accordion-item.is-active .list-accordion-arr-down {
    -webkit-transform: translateY(-50%) rotate(90deg);
    -ms-transform: translateY(-50%) rotate(90deg);
    transform: translateY(-50%) rotate(90deg);
  }

  .list-accordion-item.is-active {
    height: 116px;
  }

  .list-accordion-item.is-active .list-accordion-header {
    background: #fff;
  }

  .block-accordion-flex {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    -ms-flex-wrap: wrap;
    flex-wrap: wrap;
  }

  .block-numbered-accordion-content {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    margin-right: 1.6rem;
    font-size: 1.2rem;
  }

  .block-numbered-accordion-content span {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    -webkit-box-pack: center;
    -ms-flex-pack: center;
    justify-content: center;
    margin-right: 0.6rem;
    height: 18px;
    width: 18px;
    border-radius: 50%;
    font-weight: var(--font-bold);
    background: #fff;
    border: 1px solid #e0e0e0;
    color: #000515;
    font-size: 1rem;
  }

  .list-accordion-avatar {
    height: 30px;
    width: 30px;
    background-color: #9b51e0;
    border-radius: 50%;
    color: #fff;
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-pack: center;
    -ms-flex-pack: center;
    justify-content: center;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    font-weight: var(--font-bold);
    position: relative;
  }

  .list-accordion-avatar-sm {
    height: 25px;
    width: 25px;
  }

  .accordion-flex-content {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
  }

  .list-accordion-avatar img {
    width: 100%;
    height: 100%;
    border-radius: 50%;
  }

  .list-accordion-info h6 {
    font-weight: var(--font-bold);
    font-size: 12px;
    line-height: 1;
  }

  .list-accordion-info {
    padding-left: 1rem;
  }

  .list-accordion-info span {
    font-weight: var(--font-regular);
    font-size: 10px;
  }

  .list-avatar-status {
    height: 7px;
    width: 7px;
    border-radius: 50%;
    border: 1px solid #fff;
    background: #27ae60;
    display: block;
    position: absolute;
    top: 0px;
    right: 2px;
  }

  .list-accordion-header {
    background: #f5f5f5;
    height: 50px;
    padding: 0 1.6rem;
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    position: relative;
    cursor: pointer;
  }

  .list-accordion-header-content {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
  }

  .list-accordion-inner-body {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: end;
    -ms-flex-align: end;
    align-items: flex-end;
    min-height: 50px;
    padding: 0 1.6rem;
  }

  .list-accordion-body {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: end;
    -ms-flex-align: end;
    align-items: flex-end;
    -webkit-box-pack: justify;
    -ms-flex-pack: justify;
    justify-content: space-between;
    padding-bottom: 1.6rem;
  }

  .list-accordion-body-info {
    min-width: 130px;
    padding-right: 1rem;
    font-size: 12px;
    font-weight: var(--font-bold);
  }

  .list-accordion-action-btns {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-pack: justify;
    -ms-flex-pack: justify;
    justify-content: space-between;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    width: 110px;
    padding-right: 1.6rem;
  }

  .list-accordion-action-btns .btn {
    height: 32px;
    width: 32px;
    border-radius: 4px;
    background: transparent;
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-pack: center;
    -ms-flex-pack: center;
    justify-content: center;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    cursor: pointer;
    -webkit-box-shadow: none;
    box-shadow: none;
    border: none;
  }

  .list-accordion-action-btns .btn:hover {
    background: #f5f5f5;
  }

  .list-accordion-body-info span {
    display: block;
    font-size: 10px;
    font-weight: var(--font-regular);
    color: #666;
  }

  .floating-dialer .label-title {
    margin: 2rem 0 1.2rem 0;
    display: block;
  }

  .floating-dialer .dropdown-menu-sub .container-check {
    margin: 2rem 0;
  }

  .floating-dialer .dropdown-menu-footer {
    height: 60px;
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    padding: 0 1.6rem;
    background: #252a30;
    border-top: 1px solid rgba(143, 143, 143, 0.27);
  }

  .floating-dialer .button.is-success {
    background-color: #6ece9d;
    font-weight: var(--font-bold);
    color: #000515;
  }

  .floating-dialer .button.is-success:hover,
  .button.is-success.is-hovered {
    background-color: #6ece81;
    border-color: transparent;
  }

  .floating-dialer .dropdown-menu.is-dark .button.is-outlined {
    color: #f3f3f5;
    background: transparent;
    border: 0.1rem dashed #495461;
  }

  .floating-dialer .dropdown-menu-background:last-child {
    margin-bottom: 0;
    border-bottom: none;
    padding-bottom: 0;
  }

  .floating-dialer .dropdown-schedule-tab {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    -webkit-box-pack: justify;
    -ms-flex-pack: justify;
    justify-content: space-between;
    position: relative;
  }

  .floating-dialer .dropdown-schedule-tab div {
    display: block;
    width: 48%;
    position: relative;
    padding: 0.7rem 0;
    text-align: center;
    cursor: pointer;
    border-radius: 4px;
  }

  .floating-dialer .dropdown-schedule-tab div label {
    display: block;
    width: 100%;
    border: 1px solid #ffffff45;
    padding: 0.7rem 0;
    text-align: center;
    cursor: pointer;
    border-radius: 4px;
    color: rgb(247, 247, 247);
  }

  .floating-dialer .dropdown-schedule-tab div input {
    display: none;
  }

  .floating-dialer .dropdown-schedule-tab div input:checked + label {
    border: 1px solid #fff;
    background: #1b2127;
    color: #ffffffba;
  }

  .floating-dialer.acw-active .floating-header-pill {
    display: none;
  }

  .floating-dialer.acw-active .floating-dialer-container {
    overflow: hidden;
  }

  .floating-dialer.acw-active .floating-dialer-actions {
    display: none;
  }

  .floating-dialer.acw-active .floating-dialer-progress-bar {
    height: 3.5px;
    background: #fff;
    width: 100%;
    position: relative;
    overflow: hidden;
  }

  .floating-dialer.acw-active .floating-dialer-progress-bar div {
    height: 100%;
    background: #e69822;
    width: 0%;
    -webkit-transition: width 0.3s linear;
    -o-transition: width 0.3s linear;
    transition: width 0.3s linear;
  }

  .floating-info-detail-wrapper-acw {
    display: none;
  }

  .floating-dialer.acw-active .floating-info-detail-wrapper {
    display: none;
  }

  .floating-dialer.acw-active .floating-info-detail-wrapper.floating-info-detail-wrapper-acw {
    display: block;
  }

  .roles-table-wrapper {
    display: -ms-grid;
    display: grid;
    -ms-grid-columns: 0.9fr 1.1fr 1.2fr;
    grid-template-columns: 0.9fr 1.1fr 1.2fr;
    border-radius: 9px;
    border: 1px solid #bdbdbd;
    -webkit-box-flex: 1;
    -ms-flex: 1;
    flex: 1;
    margin: 0 3rem 3rem 3rem;
    overflow: hidden;
    background: var(--neutral-color);
    position: relative;
  }

  .roles-names-container,
  .roles-members-container,
  .roles-permissions-container {
    overflow: auto;
    height: 100%;
    position: relative;
  }

  .roles-names-container .upgrade-dropdown .upgrade-dropdown-content {
    position: fixed;
    top: 270px;
    left: 420px;
  }

  .roles-names-container {
    z-index: 11;
  }

  .roles-members-container {
    border-right: 1px solid #e0e0e0;
    border-left: 1px solid #e0e0e0;
  }

  .roles-members-container:nth-child(2) .role-content-item .input-group .select-option {
    height: auto;
  }

  .roles-permissions-container .roles-content-body {
    border: 0;
    padding-top: 2.4rem;
    padding-bottom: 2.4rem;
  }

  .role-permission-block {
    border-bottom: 1px solid #e0e0e0;
  }

  .role-content-header {
    height: 55px;
    border-bottom: 1px solid #e0e0e0;
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    width: 100%;
    padding-left: 1.6rem;
    padding-right: 1.6rem;
    font-weight: var(--font-bold);
    -webkit-box-pack: justify;
    -ms-flex-pack: justify;
    justify-content: space-between;
  }

  .role-content-header button.button {
    height: 3.5rem;
  }

  .role-content-body {
    height: calc(100% - 55px);
    overflow-y: auto;
  }

  .role-content-item,
  .role-content-item-link {
    color: #000515;
    padding: 1.6rem;
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-pack: justify;
    -ms-flex-pack: justify;
    justify-content: space-between;
    border-bottom: 1px solid #e0e0e0;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    min-height: 70px;
  }

  .role-content-item label {
    font-weight: var(--font-bold);
  }

  .role-content-item .input-group {
    width: 100%;
  }

  .role-content-item .input-group .input-wrapper {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
  }

  .role-content-item .input-group .input-wrapper button.button {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    height: 3.5rem;
    margin-left: 0.8rem;
  }

  .role-content-item .input-group .input-wrapper button.button:disabled {
    opacity: 1;
    background-color: rgba(255, 255, 255, 0.5);
    color: #00051579;
  }

  .role-content-item .form-wrap input[type="text"] {
    max-width: 155px;
    min-width: 155px;
    border-radius: 5px;
    height: 3rem;
    border: 0px solid transparent;
    margin-right: 0.8rem;
    font-weight: var(--font-bold);
    -webkit-transition: all 0.1s linear;
    -o-transition: all 0.1s linear;
    transition: all 0.1s linear;
    background: transparent;
    padding: 0;
    display: none;
  }

  .role-content-item .form-wrap.is-active input[type="text"] {
    display: block;
  }

  .role-content-item .form-wrap.is-active .role-item-title {
    display: none;
  }

  .role-content-item .form-wrap input[type="text"] ~ button.button.is-small {
    height: 3rem;
  }

  .role-content-item .form-wrap.is-active input[type="text"] ~ button.button.is-small {
    display: initial;
  }

  .role-content-item form input[type="text"] ~ button.button.is-small {
    display: none;
  }

  .role-content-item img.close {
    -ms-flex-item-align: right;
    -ms-grid-row-align: right;
    align-self: right;
    display: none;
  }

  .role-content-item .form-wrap.is-active ~ img.close {
    display: inherit;
    cursor: pointer;
  }

  .role-content-item .form-wrap.is-active ~ .dropdown {
    display: none;
  }

  .role-content-item .form-wrap:not(.is-active) ~ .dropdown {
    display: block;
    z-index: -1;
  }

  .role-content-item .form-wrap.is-active input[type="text"] {
    display: block;
    border: 1px solid var(--border-color-primary);
    padding: 0 0.7rem;
  }

  .role-content-item .form-wrap.is-active input[type="text"]:focus {
    border: 2px solid #000515;
  }

  .role-content-item form {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
  }

  .role-content-item:hover,
  .role-content-item.active {
    background: #f5f5f5;
    cursor: pointer;
  }

  a.role-content-item-link:hover,
  a.role-content-item-link.active {
    background: #f5f5f5;
  }

  .role-content-header-link {
    /* color: var(--background-color-dark); */
  }

  .role-content-item .role-item-title,
  .role-content-item-link h6 {
    font-weight: var(--font-bold);
    color: #000515 !important;
    margin: 0.4rem 0;
  }

  .roles-members-container .role-content-item-link h6 {
    width: 130px;
    text-overflow: ellipsis;
    overflow: hidden;
    white-space: nowrap;
  }

  .role-content-item small {
    font-weight: var(--font-regular);
    color: #666;
    display: block;
  }

  .role-content-item-link form ~ img,
  .role-carret {
    width: 30px;
  }

  .role-content-item-link .role-del {
    cursor: pointer;
    width: 14px;
  }

  .role-content-item-link .del-btn {
    height: 32px;
    width: 32px;
    border-radius: 4px;
    border: none;
    background: transparent;
    cursor: pointer;
  }

  .role-content-item-link .del-btn:hover {
    background: #f5f5f5;
  }

  .role-content-item-link:hover form ~ img,
  .role-content-item-link:hover .role-carret {
    -webkit-transform: translate(0px, -50%);
    -ms-transform: translate(0px, -50%);
    transform: translate(0px, -50%);
  }

  .role-avatar-container {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
  }

  .role-permission-block-head-text {
    font-weight: var(--font-bold);
    max-width: 75%;
  }

  .role-permission-block-desc {
    color: #828282;
    max-width: 75%;
    font-size: 12px;
  }

  .role-permission-block-head {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    -webkit-box-pack: justify;
    -ms-flex-pack: justify;
    justify-content: space-between;
    padding-right: 2.4rem;
    margin-bottom: 0.4rem;
  }

  .role-permission-block-body .toggle-block {
    -webkit-box-ordinal-group: 3;
    -ms-flex-order: 2;
    order: 2;
  }

  .role-permission-select-wrapper {
    margin: 2rem 0;
  }

  .role-permission-select-wrapper .checkbox-group {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: start;
    -ms-flex-align: start;
    align-items: flex-start;
    margin-bottom: 1.6rem;
  }

  .role-permission-block .checkbox-label {
    padding-left: 0.8rem;
    font-size: 12px;
    margin-top: 2px;
  }

  .role-permission-block {
    padding: 2.3rem 0px;
    margin: 13px 2.4rem;
  }

  .custom-float-botton {
    height: 32px;
    width: 32px;
    border-radius: 50%;
    background: #000515;
    position: absolute;
    border: none;
    cursor: pointer;
    right: 1.6rem;
    bottom: 1.6rem;
    font-weight: var(--font-regular);
    font-size: 2rem;
    color: #fff;
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-pack: center;
    -ms-flex-pack: center;
    justify-content: center;
    -webkit-box-shadow: 0px 4px 4px rgba(50, 50, 71, 0.08), 0px 4px 8px rgba(50, 50, 71, 0.06);
    box-shadow: 0px 4px 4px rgba(50, 50, 71, 0.08), 0px 4px 8px rgba(50, 50, 71, 0.06);
  }

  .custom-float-botton:hover {
    -webkit-box-shadow: 0px 20px 20px rgba(50, 50, 71, 0.1), 0px 32px 40px rgba(50, 50, 71, 0.1);
    box-shadow: 0px 20px 20px rgba(50, 50, 71, 0.1), 0px 32px 40px rgba(50, 50, 71, 0.1);
  }

  .role-content-item .input-group .input-text,
  .role-content-item .input-group .select-option {
    height: 3.5rem;
  }

  .sales-step-icon-container {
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
    position: relative;
    background: #f2f2f2;
  }

  .sales-step-item-wrapper {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    margin: 1.6rem 0 0.8rem 0;
  }

  .sales-step-text {
    padding-left: 1rem;
    font-size: 1.3rem;
    color: #999;
  }

  .sales-step-sub-list {
    height: 0;
    -webkit-transition: all 0.3s linear;
    -o-transition: all 0.3s linear;
    transition: all 0.3s linear;
    overflow: hidden;
  }

  .sales-step-sub-list.active {
    height: 104px;
    overflow: auto;
  }

  .sales-step-sub-list.two.active {
    height: 76px;
  }

  .sales-step-sub-list.active .sales-step-sub-item {
    margin: 1.2rem 0 1.2rem 3.5rem;
    display: block;
    color: #666;
  }

  .sales-step-sub-list.active .sales-step-sub-item.active {
    font-weight: var(--font-bold);
  }

  .sales-step-sub-list.active .sales-step-sub-item.active::before {
    content: "✓";
    margin-right: 2.4rem;
    margin-left: -3.5rem;
  }

  .sales-step-item-wrapper.active .sales-step-icon-container {
    background: #219653;
  }

  .sales-step-item-wrapper.active .sales-step-text {
    color: #000515;
    font-weight: var(--font-bold);
  }

  .sales-step-container {
    margin-top: 3.5rem;
  }

  .site-visitor-company.tab-content-wrapper.is-opened {
    background: #fff;
    overflow: unset;
  }

  img.options-icon {
    -webkit-transform: rotate(90deg);
    -ms-transform: rotate(90deg);
    transform: rotate(90deg);
  }

  .button.is-rounded {
    padding-left: 2em !important;
    padding-right: 2em !important;
    border-radius: 6667px;
  }

  .button.is-rounded.button.is-small {
    padding-left: 1.3em !important;
    padding-right: 1.3em !important;
    border-radius: 6667px;
  }

  .text-left {
    text-align: left !important;
  }

  input[type="checkbox"] {
    vertical-align: middle;
    height: 1.6rem;
    width: 1.6rem;
  }

  input[type="checkbox"] {
    position: relative;
    width: 22px;
    height: 22px;
    min-width: 22px;
    min-height: 22px;
    color: #000;
    border: 1px solid #bdbdbd;
    border-radius: 6px;
    -webkit-appearance: none;
    -moz-appearance: none;
    appearance: none;
    outline: 0;
    cursor: pointer;
    -webkit-transition: background 175ms cubic-bezier(0.1, 0.1, 0.25, 1);
    -o-transition: background 175ms cubic-bezier(0.1, 0.1, 0.25, 1);
    transition: background 175ms cubic-bezier(0.1, 0.1, 0.25, 1);
  }

  input[type="checkbox"]:checked {
    color: #333;
    border-color: #ddd;
    background: #f2f2f2;
  }

  input[type="checkbox"]::before {
    position: absolute;
    content: "";
    display: block;
    top: 2px;
    left: 7px;
    width: 6px;
    height: 13px;
    border-style: solid;
    border-color: #333;
    border-radius: 1px;
    border-width: 0 2px 2px 0;
    -webkit-transform: rotate(45deg);
    -ms-transform: rotate(45deg);
    transform: rotate(45deg);
    opacity: 0;
  }

  input[type="checkbox"]:checked::before {
    opacity: 1;
  }

  .new-pill-tab-wrapper {
    border: 1px solid var(--border-color-primary);
    padding: 1.3rem 1.6rem;
    border-radius: 8px;
  }

  .new-pill-tab-wrapper.collapsed {
    height: 47px;
    overflow: hidden;
  }

  .new-pill-tab-container {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    width: 100%;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    height: 40px;
    border-radius: 8888px;
    background: #e2e2e2;
    border: 1px solid #e2e2e2;
    position: relative;
  }

  a.new-pill-tab-link {
    width: 50%;
    height: 100%;
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    -webkit-box-pack: center;
    -ms-flex-pack: center;
    justify-content: center;
    color: #000515;
    font-weight: var(--font-regular);
    cursor: pointer;
    font-size: 1.2rem;
  }

  a.new-pill-tab-link.active {
    font-weight: var(--font-bold);
    background: #000515;
    color: #fff;
    border-radius: 88888px;
  }

  .new-pill-tab-header {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    -webkit-box-pack: justify;
    -ms-flex-pack: justify;
    justify-content: space-between;
    padding-bottom: 2rem;
    font-weight: var(--font-bold);
    cursor: pointer;
  }

  .new-pill-tab-header span.icon {
    font-size: 1.7rem;
    cursor: pointer;
  }

  .new-tab-pill-content {
    width: 100%;
    display: none;
    -webkit-box-pack: center;
    -ms-flex-pack: center;
    justify-content: center;
    padding: 3rem 0;
  }

  .new-tab-pill-content.active {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
  }

  .mock-screen-container {
    height: 534px;
    width: 266px;
    position: relative;
  }

  .mock-screen-container img {
    width: 100%;
    height: 100%;
  }

  .mock-screen-content {
    height: 100%;
    padding: 3.4rem 1.6rem;
    position: absolute;
    top: 20%;
    left: 0;
    width: 100%;
    z-index: 22;
    padding: 3rem;
  }

  .mock-screen-content img {
    height: 108px;
    width: 179px;
  }

  .mock-text-bubble {
    background: #e8e9e9;
    padding: 1rem 0.8rem;
    font-size: 1.1rem;
    font-weight: var(--font-regular);
    color: #000515;
    border-radius: 8px;
    margin-top: 0.8rem;
  }

  span.interpunct {
    display: inline-block;
    height: 4px;
    width: 4px;
    border-radius: 50%;
    background: #000515;
    vertical-align: middle;
    margin: 0 0.2rem;
  }

  .disposition-link-container {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-pack: justify;
    -ms-flex-pack: justify;
    justify-content: space-between;
    -webkit-box-align: end;
    -ms-flex-align: end;
    align-items: flex-end;
    margin-bottom: 1em;
    width: 100%;
  }

  .attachment-blk {
    border: 1px solid #e0e0e0;
    border-radius: 6px;
    position: relative;
    padding: 0 1.6rem;
    margin: 0 3rem 2rem;
  }

  .attachment-blk-header {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    -webkit-box-pack: justify;
    -ms-flex-pack: justify;
    justify-content: space-between;
    cursor: pointer;
    height: 50px;
  }

  .attachment-blk-title {
    font-size: 1.3rem;
    font-weight: var(--font-bold);
  }

  .attachment-blk-title span {
    display: inline-block;
    padding: 0px 10px;
    border-radius: 66px;
    background: #f5f5f5;
    font-size: 1rem;
    font-weight: var(--font-bold);
    margin-left: 2px;
  }

  .attachment-contents {
    display: -ms-grid;
    display: grid;
    -ms-grid-columns: 1fr 16px 1fr 16px 1fr 16px 1fr;
    grid-template-columns: 1fr 1fr 1fr 1fr;
    grid-gap: 16px;
    padding-bottom: 16px;
  }

  .attachment-thumbnail-item {
    border: 1px solid #e0e0e0;
    border-radius: 6px;
    cursor: pointer;
    position: relative;
  }

  .attachment-thumbnail-item.not-pic figure {
    background-image: url(/images/preview-icon.svg);
    background-size: auto;
    background-position: center;
    background-repeat: no-repeat;
  }

  .attachment-blk figure {
    height: 100px;
    overflow: hidden;
    border-radius: 6px 6px 0 0;
    width: 100%;
    position: relative;
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-pack: center;
    -ms-flex-pack: center;
    justify-content: center;
    background-size: cover;
    background-position: center top;
  }

  .attachment-blk figure img {
    width: 100%;
  }

  .attachment-footer {
    width: 100%;
    border-top: 1px solid #e0e0e0;
    background: #f5f5f5;
    height: 35px;
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    padding: 0 8px;
  }

  .attachment-footer small {
    font-size: 1rem;
    overflow: hidden;
    width: 100%;
    -o-text-overflow: ellipsis;
    text-overflow: ellipsis;
    color: #666;
  }

  .attachment-footer img {
    max-width: 20px;
  }

  .attachment-thumbnail-item .close-button {
    position: absolute;
    right: 8px;
    display: none;
    top: 16px;
    z-index: 12;
  }

  .attachment-thumbnail-item:hover .close-button {
    display: block;
  }

  .attachment-thumbnail-item:hover figure span {
    display: block;
    background: #fff;
    opacity: 0.8;
    width: 100%;
    height: 100%;
    position: absolute;
    top: 0;
    left: 0;
  }

  .attachment-blk.collapsed {
    height: 50px;
    overflow: hidden;
  }

  .oneline-text {
    white-space: nowrap !important;
  }

  .level-item {
    max-width: 100%;
  }

  .level-header {
    font-size: 1.6rem;
    font-weight: 900;
  }

  .util-01 {
    height: calc(100vh - 291px) !important;
    -webkit-box-align: center !important;
    -ms-flex-align: center !important;
    align-items: center !important;
    -webkit-box-pack: center !important;
    -ms-flex-pack: center !important;
    justify-content: center !important;
  }

  .ex-bt-sp {
    margin-bottom: 12px;
  }

  .loading-icon {
    width: 24px;
  }

  .custom-rules-container {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
  }

  .input-group .custom-rules-container .input-text {
    max-width: 65px;
    text-align: center;
    display: block;
    margin-top: 0 8px;
  }

  .button.is-dark.is-loading-custom::before {
    border-color: transparent transparent whitesmoke whitesmoke !important;
  }

  .button.is-loading-custom::before {
    position: absolute;
    left: unset;
    top: unset;
    position: relative !important;
    margin-right: 8px;
  }

  .button.is-loading-custom::before,
  .select.is-loading-custom::before,
  .control.is-loading-custom::before,
  .loader {
    -webkit-animation: spinAround 500ms infinite linear;
    animation: spinAround 500ms infinite linear;
    border: 2px solid #dbdbdb;
    border-radius: 290486px;
    border-right-color: transparent;
    border-top-color: transparent;
    content: "";
    display: block;
    height: 1em;
    position: relative;
    width: 1em;
  }

  .upgrade-container {
    cursor: pointer;
  }

  .upgrade-icon {
    width: 18px;
  }

  .upgrade-container.as-tooltip .upgrade-dropdown-content {
    border-width: 1px;
    border-color: var(--border-color-primary);
    background: #f5f5f5;
  }

  .upgrade-dropdown {
    display: inline-flex;
    position: relative;
    padding-bottom: 3px;
  }

  .opacity-h {
    opacity: 0.5;
  }

  .upgrade-dropdown .upgrade-container img {
    width: 16px;
    vertical-align: middle;
    margin-bottom: 0.15rem;
    margin-left: 0.8rem;
    min-width: 8px;
  }

  .upgrade-dropdown .upgrade-dropdown-content {
    position: absolute;
    min-width: 320px;
    background: #fff;
    border: 2px solid #000515;
    border-radius: 8px;
    box-shadow: 0px 32px 40px 0px #3232471a;
    box-shadow: 0px 20px 20px 0px #3232471a;
    display: none;
    z-index: 55;
  }

  .upgrade-dropdown .upgrade-dropdown-content h3 {
    font-weight: var(--font-bold);
    font-size: 1.4rem;
    margin-bottom: 0.4rem;
    color: #000515;
  }

  .upgrade-dropdown .upgrade-dropdown-content p {
    color: #000515;
    font-weight: var(--font-regular);
  }

  .upgrade-dropdown-footer {
    border-top: 1px solid var(--border-color-primary);
    padding: 1.6rem;
  }

  .upgrade-dropdown-body {
    padding: 1.6rem;
    text-align: left;
  }

  .upgrade-dropdown-body.as-tooltip {
    padding: 1rem 1rem 1rem 1.6rem;
    text-align: left;
  }

  .upgrade-dropdown-body.as-tooltip p {
    white-space: normal;
  }

  .upgrade-dropdown .upgrade-dropdown-content.bottom {
    top: 100%;
    left: 0px;
  }

  .upgrade-dropdown .upgrade-dropdown-content.top {
    bottom: 110%;
    left: unset !important;
    right: 0;
  }

  .upgrade-dropdown .upgrade-dropdown-content.right {
    top: 107%;
    right: 0%;
    left: unset;
  }

  .button:hover.top .upgrade-dropdown .upgrade-dropdown-content {
    bottom: 110%;
    left: unset !important;
    right: 0;
  }

  .upgrade-dropdown .upgrade-container:hover .upgrade-dropdown-content,
  .upgrade-dropdown:hover .upgrade-dropdown-content {
    display: block;
  }

  .upgrade-dropdown .upgrade-btn.button.is-success {
    background-color: #6ece9d !important;
    font-weight: var(--font-bold);
    color: #000515;
  }

  .button.is-link[disabled] {
    background-color: #000515;
  }

  .button.no-margin {
    margin: 0 !important;
  }

  .tag-status {
    font-size: 11px;
    background: transparent;
    color: #000515;
    border: none;
    padding: 3px 12px;
    border-radius: 666px;
    font-weight: var(--font-medium);
  }

  .tag-status-answered {
    color: #219653;
    background: rgba(197, 242, 199, 0.5);
  }

  .tag-status-snoozed {
    color: var(--primary-color);
    background: #3898ec28;
  }

  .tag-status-missed {
    color: var(--accent-color-two);
    background: #fd676718;
  }

  .tag-status-declined {
    color: #000515b4;
    background: #f5f5f5;
  }

  .tag-status-routed {
    color: #e67e22;
    background: #e6982223;
  }

  .tag-status-waiting {
    color: #e6b222;
    background: #e6b22228;
  }

  .img-sm {
    width: 24px !important;
  }

  .set-container {
    display: grid;
    grid-template-columns: auto 355px;
  }

  .setup-wrapper {
    padding-left: 3rem;
    padding-right: 3rem;
    padding-bottom: 4rem;
    padding-top: 2rem;
    overflow: auto;
    width: 100%;
  }

  .setup-txt {
    line-height: 1.6;
    font-size: 13px;
  }

  .set-container-item h2 {
    font-size: 16px;
    font-weight: var(--font-bold);
    margin-bottom: 1rem;
  }

  .set-progress-container {
    max-width: 50%;
  }

  .set-progress-container span {
    font-weight: var(--font-bold);
    font-size: 1.2rem;
    transform: translateY(-8px);
  }

  .set-container-item-box {
    border-radius: 8px;
    padding: 24px 0px;
    margin-top: 32px;
  }

  .set-container-item-box h3 {
    font-size: 1.4rem;
    font-weight: var(--font-bold);
    margin-bottom: 1.6rem;
  }

  .setup-accordion-item {
    border: 2px solid #000515;
    padding-bottom: 0rem;
    padding-top: 0.4rem;
    padding-right: 2rem;
    padding-left: 2rem;
    border-radius: 6px;
    margin-bottom: 16px;
    background-color: #fff;
  }

  .setup-accordion-header p {
    color: #000515;
    font-weight: var(--font-bold);
    font-size: 1.4rem;
  }

  .setup-accordion-header {
    cursor: pointer;
    padding: 16px 0;
    display: flex;
    align-items: center;
  }

  .setup-accordion-header-fl {
    display: block;
    width: 100%;
  }

  .setup-accordion-header img {
    margin-right: 2rem;
    width: 40px;
  }

  .setup-accordion-header p {
    display: flex;
    justify-content: space-between;
    align-items: center;
    cursor: pointer;
  }

  .setup-accordion-header span {
    font-size: 1.1rem;
    color: var(--theme-color-four);
    font-weight: var(--font-bold);
    padding-top: 0.8rem;
    display: block;
  }

  .setup-accordion-body-item {
    margin-bottom: 2.4rem;
    padding-left: 40px;
    position: relative;

    /* border-bottom: 1px solid #ccc; */
  }

  .setup-accordion-body-item p {
    max-width: 65%;
  }

  .setup-accordion-body-item .button.is-small {
    height: 28px;
  }

  .setup-accordion-item:last-child {
    margin-bottom: 0;
  }

  .setup-accordion-body-item:last-child {
    margin-bottom: 0;
  }

  .setup-accordion-item .setup-accordion-body {
    height: 0;
    overflow: hidden;
    padding-top: 0;
    padding-bottom: 0;
  }

  .setup-accordion-item.is-active {
    border-width: 2px;
  }

  .setup-accordion-item.is-active .setup-accordion-body {
    height: fit-content;
    overflow: unset;
    padding-top: 2rem;
    padding-bottom: 3rem;
    padding-left: 2rem;
    background-color: #ffffff;
    margin: 0 -2rem;
    border-radius: 0 0 7px 7px;
    border-top: 1px solid #e0e0e0;
  }

  .setup-accordion-body-item h4 a {
    font-weight: var(--font-bold);
    font-size: 1.3rem;
    color: #000515;
  }

  .setup-accordion-body-item h4 {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding-bottom: 0.6rem;
    padding-right: 2rem;
    position: relative;
    height: 24px;
  }

  .setup-accordion-body-item h4::before {
    content: "";
    display: inline-block;
    height: 8px;
    width: 8px;
    background-color: #000;
    border-radius: 50%;
    margin-right: 8px;
    position: absolute;
    left: -28px;
  }

  .setup-accordion-body-item::before {
    content: "";
    display: inline-block;
    height: calc(4rem + 100%);
    width: 1px;
    background-color: #e0e0e0;
    position: absolute;
    left: 15px;
    top: 10px;
  }

  .setup-accordion-body-item .inverted {
    margin-top: 16px;
    display: inline-block;
  }

  .setup-accordion-body-item .button:not(.is-outlined) {
    background-color: #6ece9d;
    border: none;
    font-weight: var(--font-bold);
    margin-top: 2px;
  }

  .setup-accordion-body-item:last-child::before {
    content: "";
    display: none;
  }

  .set-container-item-side {
    padding-left: 3rem;
  }

  .set-container-item-side-content {
    border: 1px solid var(--border-color-primary);
    border-radius: 6px;
    padding: 24px 24px 4px;
  }

  .set-container-item-side-content button.button {
    margin-bottom: 12px;
  }

  button.set-button:hover {
    border: 1px solid #000515;
  }

  .set-container-item-side hr.settings-set {
    background-color: var(--border-color-primary);
  }

  /* hr.settings-set {
  border: 1px solid #e0e0e0;

} */

  .set-button img {
    position: absolute;
    left: 0;
    top: 50%;
    transform: translate(16px, -50%);
  }

  .set-container-stat {
    margin: 48px 0 0 0;
  }

  .set-container-stat h4 {
    font-weight: var(--font-bold);
    margin-bottom: 2rem;
    font-size: 15px;
  }

  .set-container-stat .reports-wrapper {
    margin-left: 0;
    margin-right: 0;
  }

  .setup-accordion-header span.setup-arr-down {
    display: flex;
    justify-content: center;
    align-items: center;
    height: 16px;
    width: 16px;
    /* background-color: #e0e0e0; */
    border-radius: 4px;
    color: #000515;
    font-size: 18px;
    padding: 0;
  }

  .setup-template-notification {
    border: 0.1rem solid #d87218;
    background-color: #f6e9de;
    border-radius: 8px;
    padding: 16px;
    margin-bottom: 16px;
  }

  .setup-accordion-body-item .button:not(.is-small) {
    margin-top: 1.6rem;
  }

  .set-container-item-side-stat-info-item {
    display: flex;
    align-items: center;
    justify-content: space-between;
    border-bottom: 1px solid var(--border-color-primary);
    padding: 16px 0;
  }

  .set-container-item-side-stat-info-item:last-child {
    border-bottom: 1px solid transparent;
  }

  .set-container-item-side-stat-info-item h2 {
    font-size: 15px;
    font-weight: var(--font-bold);
  }

  .set-container-item-side-stat h1 {
    margin-bottom: 16px;
  }

  a.inverted {
    color: var(--link-color-hover);
  }

  a.inverted:hover {
    color: var(--primary-color);
  }

  a.is-underlined {
    text-decoration: underline;
  }

  .testimonials-section .slick-slide {
    padding: 0 16px;
  }

  .testimonials-section .slick-list {
    margin: 0 -16px;
  }

  .tab-content-wrapper {
    height: calc(100vh - 142px);
  }
`;
