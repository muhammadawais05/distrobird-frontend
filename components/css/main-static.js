import css from "styled-jsx/css";

// import css from "next/node_modules/styled-jsx/css";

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
    src: url("/fonts/SharpGroteskMedium22.otf");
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

  /* ==== Variable Declarations ==== */
  :root {
    font-size: 62.5% !important;
    --font-regular: 400;
    --font-medium: 500;
    --font-bold: 600;
    --font-black: 900;
    --font-alt: "Akkurat", sans-serif;
    --primary-color: #0f55eb;
    --primary-yellow: #fbe87e;
    --accent-color: #27ae60;
    --accent-blue: #d8ebe5;
    --accent-color-two: #db0202;
    --white-color: #ffffff;
    --purple: #8329f0;
    --dark-brown: #61082b;
    --black-color: #1b2027;
    --grey-color: #62676d;
    --pinkish-brown: #feb0a5;
    --grey-black: #000515;
    --grey-lite: #858da5;
    --lite-grey: #f5f5f5;
    --background-color-primary: #f8fafb;
    --background-color-secondary: #e8e9e9;
    --background-color-dark: #1a2632;
    --link-hover-color: #5a6b90;
    --border-color-primary: #d9e0e7;
    --border-color-secondary: #cfd5e6;
    --border-color-button: #c2ced9;
    --border-color-hover: #2684ff;
    --custom-blue: #d4ebff;
    --dark-custom-blue: #0d2481;
    --yellow-mustard: #fed745;
    --bright-blue: #3047ec;
    --light-brown: #e15f47;
  }

  /* ==== Global Styles ==== */
  html {
    overflow: unset;
    font-family: "Sharp Grotesk", sans-serif;
  }

  h1,
  h2,
  h3,
  h4,
  h5,
  h6 {
    font-size: 100%;
  }

  body {
    font-weight: var(--font-regular);
    font-family: "Sharp Grotesk", sans-serif;
    font-size: 1.5rem;
    letter-spacing: 0.03rem;
    text-rendering: optimizeLegibility;
    background: var(--white-color);
    color: var(--black-color);
    margin: 0;
    padding: 0;
  }

  body p,
  blockquote {
    line-height: 2.8rem !important;
    font-size: 1.5rem !important;
  }

  body .content-wrapper {
    width: 100%;
    max-width: 1240px;
    margin: 0 auto;
  }

  body hr.section-divider {
    width: 100%;
    max-width: 1140px;
    margin: 0 auto 3.2rem;
    background-color: var(--border-color-primary);
    height: 0.1rem;
  }

  body .section-wrapper {
    padding: 0 1.6rem;
  }

  body .section-relative {
    position: relative;
  }

  body .section-relative .plant-ill {
    position: absolute;
    bottom: 0;
    left: 34%;
    z-index: 2;
  }

  main {
    margin: 0;
    padding: 0;
  }

  strong {
    font-weight: var(--font-bold);
  }

  a {
    color: var(--primary-color);
    -webkit-transition: all 140ms ease-in-out 0s;
    -o-transition: all 140ms ease-in-out 0s;
    transition: all 140ms ease-in-out 0s;
  }

  a:hover {
    color: var(--link-hover-color);
  }

  b {
    font-weight: var(--font-bold);
  }

  button {
    font-family: "Sharp Grotesk", sans-serif;
  }

  .blue {
    color: var(--primary-color);
  }

  .tagged-custom {
    font-family: "Regina-script" !important;
    color: #ffb831;
    display: inline-flex;
    justify-content: center;
    align-items: center;
    border-radius: 16px;
    padding: 0 8px;
    height: 20px;
    border: 1px solid #ffb831;
  }

  .out {
    -webkit-transform: translate3d(0px, 3px, 0px) scale3d(1, 1, 1) rotateX(0deg) rotateY(0deg) rotateZ(0deg)
      skew(0deg, 0deg);
    transform: translate3d(0px, 3px, 0px) scale3d(1, 1, 1) rotateX(0deg) rotateY(0deg) rotateZ(0deg) skew(0deg, 0deg);
    opacity: 0;
    -webkit-transform-style: preserve-3d;
    transform-style: preserve-3d;
  }

  .in {
    -webkit-transform: translate3d(0px, 0px, 0px) scale3d(1, 1, 1) rotateX(0deg) rotateY(0deg) rotateZ(0deg)
      skew(0deg, 0deg);
    transform: translate3d(0px, 0px, 0px) scale3d(1, 1, 1) rotateX(0deg) rotateY(0deg) rotateZ(0deg) skew(0deg, 0deg);
    opacity: 1;
    -webkit-transform-style: preserve-3d;
    transform-style: preserve-3d;
    -webkit-transition: all 400ms ease-in-out 0.1s;
    -o-transition: all 400ms ease-in-out 0.1s;
    transition: all 400ms ease-in-out 0.1s;
  }

  /* Buttons Styles */
  .button {
    font-weight: var(--font-regular);
    color: var(--black-color);
    height: 3.2rem;
    font-size: 1.2rem;
    padding: 0 2.2rem;
    border-radius: 0.6rem;
    -webkit-transition: background-color 140ms ease-in-out 0s, border-color 140ms ease-in-out 0s,
      color 140ms ease-in-out 0s;
    -o-transition: background-color 140ms ease-in-out 0s, border-color 140ms ease-in-out 0s, color 140ms ease-in-out 0s;
    transition: background-color 140ms ease-in-out 0s, border-color 140ms ease-in-out 0s, color 140ms ease-in-out 0s;
  }

  .button .fa-chevron-right {
    font-size: 1.1rem;
    margin-left: 1rem;
    -webkit-transition: -webkit-transform 240ms ease-in-out;
    transition: -webkit-transform 240ms ease-in-out;
    -o-transition: transform 240ms ease-in-out;
    transition: transform 240ms ease-in-out;
    transition: transform 240ms ease-in-out, -webkit-transform 240ms ease-in-out;
  }

  .button:hover .fa-chevron-right {
    -webkit-transform: translateX(0.4rem);
    -ms-transform: translateX(0.4rem);
    transform: translateX(0.4rem);
  }

  .button.is-small {
    padding: 0.2rem 1.2rem;
    font-size: 0.8rem;
  }

  .button.is-mid {
    height: 3.8rem;
    font-size: 1.4rem;
  }

  .button.is-large {
    height: 4.2rem;
    font-size: 1.4rem;
    padding: 0 3.2rem;
  }

  .button.btn-green {
    background-color: #6ece9d;
    color: #000515;
    font-weight: var(--font-medium);
    border-color: #6ece9d;
  }

  .button.is-outlined {
    border-color: var(--border-color-button);
    color: var(--black-color);
    background-color: var(--white-color);
  }

  .button.is-outlined:hover,
  .button.is-outlined:focus {
    border-color: var(--black-color);
    background-color: var(--white-color);
    color: var(--black-color);
  }

  .button.is-outlined:focus:not(:active),
  .button.is-outlined.is-focused:not(:active) {
    -webkit-box-shadow: 0 0 0 0.1rem rgba(66, 72, 82, 0.25);
    box-shadow: 0 0 0 0.1rem rgba(66, 72, 82, 0.25);
  }

  .button.is-link {
    border-color: var(--primary-color);
    background-color: var(--primary-color);
  }

  .button.is-black {
    background-color: var(--black-color);
  }

  .button.is-black:hover,
  .button.is-black:focus {
    background-color: #21272f;
  }

  .section-header {
    font-weight: var(--font-black);
    font-size: 3.6rem;
    line-height: 6rem;
  }

  .section-header.small {
    font-weight: var(--font-regular);
    font-size: 1.6rem;
    color: var(--grey-color);
    line-height: unset;
  }

  .section-link {
    margin-top: 2.4rem;
    color: var(--black-color);
    font-size: 1.3rem;
    font-weight: var(--font-bold);
    text-transform: uppercase;
  }

  .section-link-text::after {
    display: inline-block;
    font-style: normal;
    font-variant: normal;
    text-rendering: auto;
    -webkit-font-smoothing: antialiased;
    font-family: "Font Awesome 5 Free";
    content: "\f054";
    font-weight: 900;
    font-size: 1.2rem;
    margin-left: 0.8rem;
    -webkit-transition: background-image 140ms ease-in-out 0s, -webkit-transform 240ms ease-in-out;
    transition: background-image 140ms ease-in-out 0s, -webkit-transform 240ms ease-in-out;
    -o-transition: transform 240ms ease-in-out, background-image 140ms ease-in-out 0s;
    transition: transform 240ms ease-in-out, background-image 140ms ease-in-out 0s;
    transition: transform 240ms ease-in-out, background-image 140ms ease-in-out 0s, -webkit-transform 240ms ease-in-out;
  }

  .section-link:hover .section-link-text::after {
    -webkit-transform: translateX(0.4rem);
    -ms-transform: translateX(0.4rem);
    transform: translateX(0.4rem);
  }

  .radio-tab-group {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
  }

  .radio-tab-group .radio-tab {
    display: none;
  }

  .radio-tab-group .radio-tab-label {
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
    padding: 0.8rem 1.2rem;
    background: var(--white-color);
    border: 0.1rem solid var(--border-color-primary);
    border-left-width: 0;
    -webkit-transition: background-color 140ms ease-in-out 0s, border-color 140ms ease-in-out 0s;
    -o-transition: background-color 140ms ease-in-out 0s, border-color 140ms ease-in-out 0s;
    transition: background-color 140ms ease-in-out 0s, border-color 140ms ease-in-out 0s;
  }

  .radio-tab-group .radio-tab-label:first-of-type {
    border-left-width: 0.1rem;
  }

  .radio-tab-group .radio-tab:checked + .radio-tab-label {
    border-color: transparent;
    background: var(--black-color);
    color: var(--white-color);
  }

  .dropdown-trigger {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
  }

  .dropdown-trigger i,
  .dropdown-trigger::after {
    margin-top: 0.2rem;
    margin-left: 0.4rem;
    font-size: 1rem;
  }

  .dropdown-trigger:hover,
  .dropdown-trigger:focus {
    cursor: pointer;
    color: var(--link-hover-color);
  }

  .tabs {
    font-size: 1.4rem;
    -ms-flex-negative: 0;
    flex-shrink: 0;
  }

  .tabs ul {
    border-bottom-color: rgba(255, 255, 255, 0.459);
  }

  .tabs a {
    border-bottom-color: transparent;
    color: #637282;
    padding: 0.5rem 0.3rem;
    margin-right: 1.4em;
  }

  .tabs a:hover {
    border-bottom-color: transparent;
    color: var(--primary-color);
  }

  .tabs .is-active a {
    border-bottom-color: var(--primary-color);
    color: var(--primary-color);
  }

  .tab-content-wrapper {
    display: none;
  }

  .tab-content-wrapper.is-active {
    display: block;
  }

  /* ==== Navigation Styles ==== */
  .header-section .mobile-navbar {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-orient: vertical;
    -webkit-box-direction: normal;
    -ms-flex-direction: column;
    flex-direction: column;
  }

  .header-section .default-navbar {
    display: none;
  }

  .mobile-navbar .navbar-top {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-pack: justify;
    -ms-flex-pack: justify;
    justify-content: space-between;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    padding: 0 2.4rem;
    height: 6.4rem;
    border-bottom: 0.1rem solid var(--border-color-primary);
  }

  .mobile-navbar .navbar-top .company-logo {
    height: 2rem;
  }

  .mobile-navbar .navbar-top .navbar-hamburger {
    margin-right: -1.2rem;
  }

  .mobile-navbar .navbar-top .navbar-menu-toggle {
    display: none;
  }

  .mobile-navbar .navbar-top .navbar-menu-toggle-label {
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

  .mobile-navbar .navbar-top .navbar-hamburger-icon {
    -webkit-transform: rotate(0) scale(0.5);
    -ms-transform: rotate(0) scale(0.5);
    transform: rotate(0) scale(0.5);
    -webkit-transition-duration: 0.2s;
    -o-transition-duration: 0.2s;
    transition-duration: 0.2s;
    transition-property: -webkit-transform;
    -webkit-transition-property: -webkit-transform;
    -o-transition-property: transform;
    transition-property: transform;
    transition-property: transform, -webkit-transform;
    -webkit-transition-timing-function: ease-out;
    -o-transition-timing-function: ease-out;
    transition-timing-function: ease-out;
  }

  .mobile-navbar #navbar-menu-toggle:checked ~ .navbar-menu-toggle-label .navbar-hamburger-icon {
    -webkit-transform: rotate(45deg) scale(0.5);
    -ms-transform: rotate(45deg) scale(0.5);
    transform: rotate(45deg) scale(0.5);
  }

  .mobile-navbar .navbar-top .navbar-hamburger-icon-line {
    background-color: var(--black-color);
    display: block;
    height: 0.4rem;
    margin-bottom: 0.8rem;
    margin-left: auto;
    margin-right: auto;
    margin-top: 0.8rem;
    -webkit-transition-duration: 0.2s, 0.2s;
    -o-transition-duration: 0.2s, 0.2s;
    transition-duration: 0.2s, 0.2s;
    transition-property: width, -webkit-transform;
    -webkit-transition-property: width, -webkit-transform;
    -o-transition-property: width, transform;
    transition-property: width, transform;
    transition-property: width, transform, -webkit-transform;
    -webkit-transition-timing-function: ease-out, ease-out;
    -o-transition-timing-function: ease-out, ease-out;
    transition-timing-function: ease-out, ease-out;
    width: 4rem;
  }

  .mobile-navbar #navbar-menu-toggle:checked ~ .navbar-menu-toggle-label .navbar-hamburger-icon-line:nth-child(1),
  .mobile-navbar #navbar-menu-toggle:checked ~ .navbar-hamburger-icon .navbar-hamburger-icon-line:nth-child(3) {
    -webkit-transition-delay: 0.1s;
    -o-transition-delay: 0.1s;
    transition-delay: 0.1s;
  }

  .mobile-navbar #navbar-menu-toggle:checked ~ .navbar-menu-toggle-label .navbar-hamburger-icon-line:nth-child(1) {
    -webkit-transform: translateY(12px);
    -ms-transform: translateY(12px);
    transform: translateY(12px);
  }

  .mobile-navbar #navbar-menu-toggle:checked ~ .navbar-menu-toggle-label .navbar-hamburger-icon-line:nth-child(2) {
    width: 0;
  }

  .mobile-navbar #navbar-menu-toggle:checked ~ .navbar-menu-toggle-label .navbar-hamburger-icon-line:nth-child(3) {
    -webkit-transform: translateY(-12px) rotate(90deg);
    -ms-transform: translateY(-12px) rotate(90deg);
    transform: translateY(-12px) rotate(90deg);
  }

  .mobile-navbar .navbar-bottom {
    background-color: var(--white-color);
    height: 0;
    margin: 0;
    max-height: 0;
    overflow-y: scroll;
    overflow-x: hidden;
    pointer-events: none;
    position: absolute;
    top: 6.4rem;
    left: 0;
    -webkit-transition: all 200ms;
    -o-transition: all 200ms;
    transition: all 200ms;
    opacity: 0;
    visibility: hidden;
    width: 100%;
    z-index: 11;
  }

  body .navbar-bottom .content-wrapper {
    max-width: 100%;
  }

  .mobile-navbar #navbar-menu-toggle:checked ~ .navbar-bottom {
    height: calc(100vh - 6.4rem);
    max-height: calc(100vh - 6.4rem);
    pointer-events: all;
    opacity: 1;
    visibility: visible;
  }

  .mobile-navbar .navbar-bottom .navlist {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-orient: vertical;
    -webkit-box-direction: normal;
    -ms-flex-direction: column;
    flex-direction: column;
    padding-top: 0.2rem;
  }

  .mobile-navbar .navlist .navlist-item {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-orient: vertical;
    -webkit-box-direction: normal;
    -ms-flex-direction: column;
    flex-direction: column;
    font-weight: var(--font-bold);
  }

  .mobile-navbar .navlist .navlist-submenu-trigger,
  .mobile-navbar .navlist .navlist-link {
    padding: 1.6rem 2.4rem;
  }

  .mobile-navbar .navlist .navlist-item.cta-group {
    border-top: 0.1rem solid var(--border-color-primary);
    -webkit-box-orient: horizontal;
    -webkit-box-direction: normal;
    -ms-flex-direction: row;
    flex-direction: row;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    -webkit-box-pack: justify;
    -ms-flex-pack: justify;
    justify-content: space-between;
    padding: 2rem 0;
    margin: 0 2.4rem;
  }

  .mobile-navbar .navlist .navlist-item.cta-group .navlist-link {
    padding: 0;
  }

  .mobile-navbar .navlist .navlist-submenu-trigger,
  .mobile-navbar .navlist .navlist-link,
  .mobile-navbar .navlist .navlist-link:visited {
    color: var(--black-color);
    font-size: 1.8rem;
  }

  .mobile-navbar .navlist .navlist-submenu .navlist-submenu-item.header {
    color: var(--black-color);
    font-size: 1.8rem;
    padding-left: 4.7rem;
    font-weight: var(--font-bold);
  }

  .mobile-navbar .navbar-bottom .navlist .navlist-submenu-trigger {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-pack: justify;
    -ms-flex-pack: justify;
    justify-content: space-between;
  }

  .mobile-navbar .navlist .navlist-submenu-trigger i {
    font-size: 1.6rem;
    margin-top: 0.4rem;
  }

  .mobile-navbar .navlist .navlist-submenu-trigger::after {
    display: inline-block;
    font-style: normal;
    font-variant: normal;
    text-rendering: auto;
    -webkit-font-smoothing: antialiased;
    font-family: "Font Awesome 5 Free";
    font-weight: 900;
    font-size: 1.6rem;
    margin-top: 0.4rem;
    -webkit-transition: all 164ms ease-in-out 0s;
    -o-transition: all 164ms ease-in-out 0s;
    transition: all 164ms ease-in-out 0s;
    content: "\f078";
  }

  .mobile-navbar .navlist .navlist-submenu-trigger.is-opened::after {
    -webkit-transform: rotate(180deg);
    -ms-transform: rotate(180deg);
    transform: rotate(180deg);
  }

  .mobile-navbar .navlist .navlist-submenu {
    background-color: var(--background-color-primary);
    margin: 0 -2.4rem;
  }

  .mobile-navbar .navlist .navlist-submenu-item {
    padding: 1.6rem 2.4rem;
  }

  /* ==== Hero Section Styles ==== */
  .hero-section .content-wrapper {
    padding: 6.4rem 0 12.8rem;
    display: -ms-grid;
    display: grid;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    grid-gap: 0.4rem;
    -ms-grid-columns: 1fr;
    grid-template-columns: 1fr;
    -ms-grid-rows: auto 0.4rem auto;
    grid-template-areas:
      "hero-section-text"
      "hero-section-media";
  }

  .hero-section-info {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-pack: center;
    -ms-flex-pack: center;
    justify-content: center;
  }

  .hero-section-info-item,
  .hero-section-info-item h3 {
    margin-top: 4rem;
    font-weight: 500;
  }

  .hero-section-info-item:nth-child(1) {
    margin-right: 2rem;
  }

  .hero-section-info-item:nth-child(2) {
    margin-left: 2rem;
  }

  .hero-section-info-item h3 {
    font-size: 3.2rem;
    font-weight: var(--font-black);
    color: #000515;
  }

  .hero-section-info-item span {
    font-size: 1.2rem;
    font-weight: var(--font-regular);
    color: #000515;
  }

  .hero-section-text .header-style .dynamic-name {
    display: inline-block;
    position: relative;
  }

  .hero-section-text .header-style .dynamic-name:after {
    content: "";
    width: 100%;
    height: 11px;
    background: #fed745;
    position: absolute;
    bottom: 4px;
    left: 0;
    z-index: -1;
  }

  .hero-section.mockup .hero-section-media .floating-img {
    position: absolute;
    bottom: 57px;
    left: 16px;
    max-width: 300px;
  }

  .hero-section.mockup {
    position: relative;
    overflow: hidden;
  }

  .hero-section.mockup .content-wrapper {
    padding-top: 8rem;
    padding-bottom: 8rem;
    /* min-height: 750px; */
  }

  .hero-section.mockup .content-wrapper img.voice-mockup {
    width: 100%;
    border: 3px solid #000515;
    border-radius: 1.6rem;
    -webkit-filter: drop-shadow(0px 0px 24px rgba(27, 32, 39, 0.1));
    filter: drop-shadow(0px 0px 24px rgba(27, 32, 39, 0.1));

    -webkit-transform: translate(0, 1.6rem);

    -ms-transform: translate(0, 1.6rem);

    transform: translate(0, 1.6rem);
  }

  .hero-section .hero-section-text {
    -ms-grid-row: 1;
    -ms-grid-column: 1;
    grid-area: hero-section-text;
    text-align: center;
  }

  .hero-section .hero-section-text .tagline {
    font-size: 1.3rem;
    margin-bottom: 0.9rem;
    text-transform: uppercase;
    color: var(--grey-color);
  }

  .hero-section .hero-section-text .tagline.spaced {
    margin-top: 6rem;
    font-size: 1.4rem;
    text-transform: unset;
    color: var(--grey-color);
  }

  .hero-section .hero-section-text .headline {
    font-size: 3.2rem;
    line-height: 4rem;
    font-weight: var(--font-black);
    margin-bottom: 1.6rem;
  }

  .hero-section .hero-section-text .headline.smaller {
    font-size: 3.2rem;
    line-height: 4.7rem;
    font-weight: var(--font-black);
    margin-bottom: 1.6rem;
  }

  .hero-section .hero-section-text .subheading {
    font-size: 1.6rem;
    margin-bottom: 1.6rem;
    font-weight: var(--font-regular) !important;
    font-weight: 400;
  }

  .hero-section .hero-section-text .signup-cta {
    margin-bottom: 1.6rem;
    background-color: #6ece9d;
    color: #000515;
    font-weight: var(--font-medium);
  }

  .hero-section .hero-section-text .login-cta {
    color: var(--grey-lite);
    font-size: 1.4rem;
    margin-top: 0.4rem;
  }

  .hero-section .hero-section-text .login-cta a,
  .hero-section .hero-section-text .login-cta a:visited {
    color: var(--grey-lite);
    text-decoration: underline;
  }

  .hero-section .hero-section-text .login-cta a:hover,
  .hero-section .hero-section-text .login-cta a:active {
    color: var(--grey-lite);
  }

  .hero-section .hero-section-media {
    margin-top: 2.4rem;
    position: relative;
  }

  .hero-section .hero-section-media .r-img {
    width: 100%;
    border-radius: 32px;
  }

  /* ==== Featured Solutions Section Styles ==== */
  .featured-solutions-section .content-wrapper {
    padding-bottom: 8rem;
    display: -ms-grid;
    display: grid;
    grid-gap: 2.8rem;
    -ms-grid-columns: 1fr;
    grid-template-columns: 1fr;
  }

  section.featured-products-section.section-wrapper {
    max-height: 0;
    opacity: 0;
    overflow: hidden;
    -webkit-transition: all 0.5s linear;
    -o-transition: all 0.5s linear;
    transition: all 0.5s linear;
  }

  section.featured-products-section.featured-products-section-active.section-wrapper {
    opacity: 1;
    overflow: auto;
    max-height: 100%;
  }

  .featured-solutions-section .solution-card {
    background: var(--white-color);
    color: var(--black-color);
    border: 0.2rem solid var(--border-color-secondary);
    border-radius: 0.6rem;
    -webkit-transition: background 200ms ease-in-out;
    -o-transition: background 200ms ease-in-out;
    transition: background 200ms ease-in-out;
    font-weight: var(--font-regular);
  }

  .featured-solutions-section .solution-card-active {
    border: 0.3rem solid var(--purple);
  }

  .featured-solutions-section .solution-card-active:nth-child(2) {
    border: 0.3rem solid var(--light-brown);
  }

  .featured-solutions-section .solution-card-active:nth-child(3) {
    border: 0.3rem solid var(--bright-blue);
  }

  .featured-solutions-section .solution-card-active .solution-card-label {
    color: var(--purple);
    font-weight: var(--font-medium);
  }

  .featured-solutions-section .solution-card-active:nth-child(2) .solution-card-label {
    color: var(--light-brown);
  }

  .featured-solutions-section .solution-card-active:nth-child(3) .solution-card-label {
    color: var(--bright-blue);
  }

  .featured-solutions-section .solution-card:hover {
    background: #f5f5f5;
  }

  .featured-solutions-section .solution-card-body {
    padding: 3rem 3.2rem;
  }

  .featured-solutions-section .solution-card-body .solution-card-heading {
    text-transform: capitalize;
    font-size: 1.6rem;
    font-weight: var(--font-medium);
    margin-bottom: 1rem;
  }

  .featured-solutions-section .solution-card-body .solution-card-info {
    font-size: 1.4rem;
    line-height: 2.4rem;
  }

  .featured-solutions-section .solution-card-body .card-tag {
    width: 4.8rem;
    height: 0.8rem;
    border-radius: 5rem;
    margin-bottom: 0.2rem;
  }

  .featured-solutions-section .solution-card-body .card-tag.red {
    background: #e74c3c;
  }

  .featured-solutions-section .solution-card-body .card-tag.blue {
    background: #7fffd4;
  }

  .featured-solutions-section .solution-card-body .card-tag.brown {
    background: #ffca7b;
  }

  .featured-solutions-section .solution-card-label {
    font-size: 1.3rem;
    /* text-transform: uppercase; */
    margin-bottom: 1rem;
    display: block;
  }

  /* ==== Featured Products Section Styles ==== */
  .featured-products-section .content-wrapper {
    padding-bottom: 8rem;
    display: -ms-grid;
    display: grid;
    grid-gap: 0.4rem;
    -ms-grid-columns: 1fr;
    grid-template-columns: 1fr;
    -ms-grid-rows: auto 0.4rem auto;
    grid-template-areas:
      "product-preview"
      "product-preview-content";
  }

  .featured-products-section .section-header {
    grid-area: section-header;
    margin-bottom: 4rem;
  }

  .featured-products-section .product-preview {
    -ms-grid-row: 1;
    -ms-grid-column: 1;
    grid-area: product-preview;
    height: auto;
    margin-bottom: 2.4rem;
    position: relative;
  }

  .featured-products-section .featured-products-heading {
    font-size: 4rem;
    line-height: 4.8rem;
    font-weight: var(--font-black);
    margin-bottom: 1.8rem;
  }

  .featured-products-section .featured-products-details {
    font-size: 1.5rem;
    line-height: 2.8rem;
    color: var(--grey-black);
  }

  .features-product-check {
    min-width: 16px;
    margin-right: 0.8rem;
    margin-top: 0.4rem;
  }

  .featured-products-section .feautured-products-btn {
    margin-bottom: 2.5rem;
  }

  .featured-products-section .feautured-products-btn-container,
  .comparison-section .feautured-products-btn-container {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    margin-top: 1rem;
    -webkit-box-orient: vertical;
    -webkit-box-direction: normal;
    -ms-flex-direction: column;
    flex-direction: column;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
  }

  .partners-section {
    background: #f5f5f5;
  }

  .partners-section .content-wrapper {
    padding-top: 8rem;
    padding-bottom: 8rem;
  }

  .partners-section .partners-wrapper {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-pack: justify;
    -ms-flex-pack: justify;
    justify-content: space-between;
    -webkit-box-align: end;
    -ms-flex-align: end;
    align-items: flex-end;
    -ms-flex-wrap: wrap;
    flex-wrap: wrap;
  }

  .partners-section .partners-left-content .partners-title {
    font-size: 4rem;
    line-height: 4.8rem;
    font-weight: var(--font-black);
    margin-bottom: 1.8rem;
  }

  .partners-section .partners-left-content {
    width: 100%;
  }

  .partners-section .partners-left-content .partners-sub-title {
    font-size: 1.6rem;
  }

  .partners-section .partners-right-content {
    width: 100%;
    margin-top: 4rem;
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-pack: justify;
    -ms-flex-pack: justify;
    justify-content: space-between;
    position: relative;
  }

  .partners-section .partners-right-content .partners-inner-left,
  .partners-section .partners-right-content .partners-inner-right {
    width: 45%;
    font-size: 1.5rem;
  }

  .partners-section .partners-right-content .partners-inner-left span,
  .partners-section .partners-right-content .partners-inner-right span {
    font-weight: 600;
  }

  .partners-section .partners-right-content .partners-lg-text {
    font-weight: var(--font-black) !important;
    font-size: 9rem;
    line-height: 1.3;
    color: var(--dark-custom-blue);
  }

  .partners-section .partners-right-content .partners-currency {
    font-weight: var(--font-bold);
    font-size: 3rem;
    line-height: 1.3;
  }

  .partners-section .partners-right-content .partners-inner-left .partners-text,
  .partners-section .partners-right-content .partners-inner-right .partners-text {
    font-weight: var(--font-regular);
    font-size: 1.4rem;
  }

  .comparison-list .comparison-link-list-container {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -ms-flex-wrap: wrap;
    flex-wrap: wrap;
    -webkit-box-pack: justify;
    -ms-flex-pack: justify;
    justify-content: space-between;
  }

  .comparison-list .comparison-link-list-container .link-list {
    font-weight: var(--font-black);
    font-size: 1.8rem;
    text-align: center;
    height: 100px;
    color: #000515;
    border: 1px solid #cfd5e6;
    border-radius: 6px;
    display: block;
    padding: 3.5rem 1.6rem;
    background-color: #fff;
    -webkit-transition: background-color 0.1s linear;
    -o-transition: background-color 0.1s linear;
    transition: background-color 0.1s linear;
    width: 100%;
    margin-bottom: 2rem;
  }

  .comparison-list .comparison-link-list-container .link-list:hover {
    border: 2px solid var(--grey-black);
    background-color: #f5f5f5;
  }

  .comparison-list .comparison-link-list-container .link-list i.fas.fa-chevron-right {
    margin-left: 1rem;
    margin-top: 0.2rem;
    font-weight: 700;
    font-size: 1.6rem;
    display: inline-block;
    -webkit-transform: translateX(0rem);
    -ms-transform: translateX(0rem);
    transform: translateX(0rem);
    -webkit-transition: -webkit-transform 0.3s linear;
    transition: -webkit-transform 0.3s linear;
    -o-transition: transform 0.3s linear;
    transition: transform 0.3s linear;
    transition: transform 0.3s linear, -webkit-transform 0.3s linear;
  }

  .comparison-list .comparison-link-list-container .link-list:hover i.fas.fa-chevron-right {
    -webkit-transform: translateX(1rem);
    -ms-transform: translateX(1rem);
    transform: translateX(1rem);
  }

  section.section-wrapper.comparison-list {
    padding-top: 5rem;
    padding-bottom: 11rem;
  }

  .subscribe-page .subscribe-container {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-pack: justify;
    -ms-flex-pack: justify;
    justify-content: space-between;
    min-height: 100vh;
  }

  .subscribe-page .subscribe-container .subscribe-content {
    width: 100%;
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-orient: vertical;
    -webkit-box-direction: normal;
    -ms-flex-direction: column;
    flex-direction: column;
    padding: 0 3rem;
  }

  .subscribe-page .subscribe-container .subscribe-content .subscribe-logo-container {
    height: 70px;
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-pack: center;
    -ms-flex-pack: center;
    justify-content: center;
    -webkit-box-align: end;
    -ms-flex-align: end;
    align-items: flex-end;
  }

  .subscribe-page .subscribe-container .subscribe-content .subscribe-text-content {
    -ms-flex: 1;
    /* IE 10 */
    -webkit-box-flex: 1;
    flex: 1;
    text-align: center;
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    -webkit-box-orient: vertical;
    -webkit-box-direction: normal;
    -ms-flex-direction: column;
    flex-direction: column;
    -webkit-box-pack: center;
    -ms-flex-pack: center;
    justify-content: center;
    margin-bottom: 3rem;
  }

  .subscribe-page .subscribe-container .subscribe-content .subscribe-text-content .illustration {
    width: 210px;
  }

  .subscribe-page .subscribe-container .subscribe-illustration-wrapper {
    width: 50%;
    display: none;
    background: #f5f5f5;
    height: 100vh;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    -webkit-box-pack: center;
    -ms-flex-pack: center;
    justify-content: center;
  }

  .subscribe-page .subscribe-container .subscribe-illustration-wrapper img {
    max-width: 60%;
  }

  .subscribe-page .subscribe-container .subscribe-content .subscribe-text-title {
    font-size: 3rem;
    font-weight: var(--font-black);
    color: #333;
    line-height: 1.8;
  }

  .subscribe-page .subscribe-container .subscribe-content .subscribe-text-title.subscribe-text-title-smaller {
    font-size: 2rem;
    margin: 1rem 0;
  }

  .subscribe-page .subscribe-container .subscribe-content .subscribe-text-paragraph {
    max-width: 375px;
  }

  .subscribe-page .subscribe-container .subscribe-content .subscribe-text-paragraph-faded {
    opacity: 0.5;
  }

  .subscribe-page .subscribe-container .subscribe-content .subscribe-footer {
    height: 75px;
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-pack: center;
    -ms-flex-pack: center;
    justify-content: center;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    -ms-flex-wrap: wrap;
    flex-wrap: wrap;
  }

  .subscribe-page .subscribe-container .subscribe-content .subscribe-footer .social-icon-wrapper .social-icon svg {
    width: 24px;
    height: 24px;
    margin-right: 0.8rem;
  }

  .subscribe-page .subscribe-container .subscribe-content a.subscribe-footer-link {
    text-decoration: underline;
    white-space: nowrap;
    font-size: 1.3rem;
    font-weight: var(--font-bold);
  }

  .subscribe-page .subscribe-container .subscribe-content .subscribe-footer .social-icon-wrapper,
  .subscribe-page .subscribe-container .subscribe-content .subscribe-footer .social-links-wrapper {
    width: 100%;
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-pack: center;
    -ms-flex-pack: center;
    justify-content: center;
  }

  .numbered-list-section {
    margin: 4rem 0 6rem 0;
  }

  .numbered-list-section .numbered-list-container {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -ms-flex-wrap: wrap;
    flex-wrap: wrap;
  }

  .numbered-list-section .numbered-list-item {
    width: 100%;
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-pack: justify;
    -ms-flex-pack: justify;
    justify-content: space-between;
    position: relative;
    margin-bottom: 6rem;
  }

  .numbered-list-section .numbered-list-item-avatar {
    width: 50px;
    height: 50px;
    background: #f5f5f5;
    border-radius: 50%;
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-pack: center;
    -ms-flex-pack: center;
    justify-content: center;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    font-weight: var(--font-black);
    font-size: 1.6rem;
  }

  .numbered-list-section .numbered-list-item-content {
    width: calc(100% - 74px);
  }

  r .numbered-list-section .numbered-list-title {
    font-size: 1.8rem;
    font-weight: var(--font-black);
    margin-bottom: 0.8rem;
  }

  .numbered-list-section .numbered-list-text-content {
    font-size: 1.4rem;
    line-height: 1.8;
  }

  .additional-resources {
    background: #f4f7f6;
  }

  .additional-resources .additional-resources-container {
    padding-top: 4rem;
    padding-bottom: 5rem;
  }

  .additional-resources .additional-resources-container .section-header {
    text-align: center;
    font-size: 2.6rem;
    font-weight: var(--font-black);
    margin-bottom: 4rem;
  }

  .additional-resources .additional-resources-container ul {
    display: -ms-grid;
    display: grid;
    -ms-grid-columns: 1fr;
    grid-template-columns: 1fr;
    grid-gap: 1.6rem 3rem;
  }

  .additional-resources .additional-resources-list::before {
    content: "\f00c";
    font-family: "Font Awesome 5 Free";
    display: inline-block;
    margin-right: 1.3rem;
    font-style: normal;
    font-variant: normal;
    text-rendering: auto;
    font-weight: 900;
  }

  .additional-resources .additional-resources-list {
    font-size: 1.4rem;
    font-weight: var(--font-bold);
    position: relative;
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    line-height: 2.8rem;
    padding-bottom: 0.8rem;
  }

  .tcpa-section {
    margin-top: 11rem;
    margin-bottom: 11rem;
  }

  .tcpa-section .section-header {
    font-weight: var(--font-black);
    text-align: center;
    margin-bottom: 2.4rem;
  }

  .tcpa-section .tcpa-text-content {
    text-align: center;
    max-width: 700px;
    margin: 0 auto;
    font-size: 1.5rem;
    line-height: 1.8;
  }

  .toggle-container .input-label {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    position: relative;
  }

  .control-container {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    -webkit-box-pack: justify;
    -ms-flex-pack: justify;
    justify-content: space-between;
    margin-bottom: 2rem;
    -ms-flex-wrap: wrap;
    flex-wrap: wrap;
    width: 100%;
  }

  .p-control {
    border: 1px solid #d3d3d3;
    border-radius: 4px;
    padding: 0.4rem;
    background: #ffffff;
  }

  .toggle-container {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
  }

  .toggle-container label.input-label:first-child {
    margin-right: 4rem;
  }

  .price-calc-inner-container {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: stretch;
    -ms-flex-align: stretch;
    align-items: stretch;
    border: 2px solid #000515;
    border-radius: 6px;
    -ms-flex-wrap: wrap;
    flex-wrap: wrap;
  }

  .price-calc-inner-left {
    width: 100%;
  }

  .price-calc-wrapper h3 {
    font-size: 3rem;
    font-weight: var(--font-black);
    margin-bottom: 3rem;
  }

  .price-calc-wrapper {
    display: block;
    -webkit-box-pack: justify;
    -ms-flex-pack: justify;
    justify-content: space-between;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
  }

  .price-calc-section.section-wrapper .calc-external-val {
    max-width: 350px;
    font-weight: var(--font-regular);
  }

  .price-calc-section.section-wrapper .calc-slider {
    max-width: 350px;
  }

  .price-calc-wrapper-right {
    width: 100%;
  }

  .price-calc-section.section-wrapper .calc-input-group {
    margin-bottom: 0;
  }

  .price-calc-wrapper .price-calc-input-wrapper-item #react-select-4-listbox,
  .price-calc-wrapper .price-calc-input-wrapper-item #react-select-5-listbox {
    max-height: 200px;
    height: unset;
  }

  .price-calc-wrapper-item-title {
    color: #666;
    font-size: 1.4rem;
    margin-bottom: 2rem;
    display: block;
  }

  .price-calc-section {
    padding-top: 5rem !important;
    padding-bottom: 5rem !important;
  }

  .price-calc-inner-right {
    width: 100%;
    padding: 3.2rem 0rem 1.6rem 0rem;
    background: var(--background-color-secondary);
    border-top: 2px solid #000515;
  }

  .price-settings-block {
    padding: 3.3rem 0;
    border-bottom: 2px solid #000515;
    position: relative;
    padding-left: 32px;
    padding-right: 32px;
  }

  .price-calc-inner-right .price-settings-block {
    padding-left: 16px;
    padding-right: 16px;
  }

  .price-settings-block:last-child {
    border-bottom: 1px solid transparent;
  }

  label.input-label-as-container {
    background-color: #f5f5f5;
    display: -webkit-inline-box;
    display: -ms-inline-flexbox;
    display: inline-flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    padding: 8px 12px;
    border-radius: 6px;
    position: relative;
    cursor: pointer;
    -webkit-user-select: none;
    -moz-user-select: none;
    -ms-user-select: none;
    user-select: none;
    margin-right: 1%;
    white-space: nowrap;
    margin-bottom: 1.6rem;
    font-size: 1.4rem;
  }

  .settings-input-group {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    -ms-flex-wrap: wrap;
    flex-wrap: wrap;
  }

  .settings-input-item label {
    margin-bottom: 0.8rem;
    display: block;
    font-weight: var(--font-bold);
    font-size: 1.3rem;
  }

  .settings-input-item {
    width: 100%;
    margin-bottom: 1.6rem;
  }

  .settings-input-item.is-fullwidth {
    width: 100%;
  }

  .settings-control {
    width: 100%;
    padding: 10px 8px;
    border: 0.1rem solid var(--border-color-button);
    border-radius: 6px;
    font-size: 1.5rem;
  }

  .settings-control:focus {
    outline: none;
    border: 1px solid var(--primary-color);
  }

  .settings-input-item:last-child {
    margin-right: 0%;
  }

  .price-select {
    width: 100%;
    height: 4rem;
    /* border: 0.1rem solid var(--border-color-button); */
    border-radius: 6px;
    font-size: 1.3rem;
    font-family: "Sharp Grotesk", sans-serif;
    background: #fff;
  }

  .price-select > div {
    height: 4rem;
    background: #fff;
  }

  .price-select > div:hover {
    height: 4rem;
    border-color: #000515;
  }

  .price-select:focus {
    outline: none;
    border: 1px solid var(--primary-color);
  }

  .price-calc-title {
    margin-bottom: 4rem;
  }

  label.input-label-as-container {
    border: 2px solid #f5f5f5;
  }

  label.input-label-as-container.active {
    border: 2px solid #000515;
  }

  label.input-label-as-container.active span {
    font-weight: var(--font-bold);
  }

  label.input-label-as-container input {
    position: absolute;
    opacity: 0;
    cursor: pointer;
    height: 0;
    width: 0;
  }

  .custom-check {
    position: relative;
    margin-right: 1.6rem;
    top: 0;
    left: 0;
    height: 22px;
    width: 22px;
    min-height: 22px;
    min-width: 22px;
    border-radius: 4px;
    border: 1px solid var(--border-color-primary);
    background-color: #fff;
  }

  .input-label-as-container input:checked ~ .custom-check {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    position: relative;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    -webkit-box-pack: center;
    -ms-flex-pack: center;
    justify-content: center;
  }

  .input-label-as-container input:checked ~ .custom-check:after {
    content: "";
    display: block;
    width: 7px;
    height: 13px;
    border: 2px solid #000;
    margin-bottom: 3px;
    border-width: 0 3px 3px 0;
    -webkit-transform: rotate(45deg);
    -ms-transform: rotate(45deg);
    transform: rotate(45deg);
  }

  .label-main-container {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: stretch;
    -ms-flex-align: stretch;
    align-items: stretch;
    -ms-flex-wrap: wrap;
    flex-wrap: wrap;
  }

  .price-settings-block h5 {
    font-weight: var(--font-black);
    margin-bottom: 2rem;
    font-size: 1.4rem;
  }

  .price-settings-block h5.discriptive {
    width: 80%;
    max-width: 450px;
    font-weight: var(--font-regular);
    font-size: 1.4rem;
  }

  .price-total-title {
    font-weight: var(--font-bold);
    margin-bottom: 1.6rem;
    font-size: 2.4rem;
    padding-left: 16px;
  }

  .price-sub-title {
    font-weight: var(--font-bold);
    margin-top: 3rem;
    font-size: 2rem;
  }

  .price-sub-title.has-tooltip {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    padding-left: 32px;
  }

  .price-details-item {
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

  .price-details-item:not(:last-child) {
    margin: 3.2rem 0 4.2rem 0;
  }

  .price-details-item .price-detail-key {
    display: block;
    max-width: 70%;
    font-size: 1.4rem;
  }

  .price-detail-value {
    font-size: 2rem;
    font-weight: var(--font-bold);
    line-height: 1;
  }

  .is-full {
    width: 100% !important;
  }

  .price-detail-value.larger {
    font-size: 3rem;
  }

  .price-detail-value small {
    font-size: 1.8rem;
  }

  .range-custom {
    position: relative;
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    margin-top: 8rem;
    max-width: 350px;
  }

  .range-custom .grey-liner {
    top: 50%;
    left: 0;
    width: 100%;
    position: absolute;
    z-index: 2;
    -webkit-transform: translateY(-50%);
    -ms-transform: translateY(-50%);
    transform: translateY(-50%);
    height: 5px;
    background: #e4e4e4;
    max-width: 350px;
    border-radius: 12px;
  }

  .range-custom .green-liner {
    top: 50%;
    left: 0;
    width: 50%;
    position: absolute;
    overflow: hidden;
    z-index: 3;
    -webkit-transform: translateY(-50%);
    -ms-transform: translateY(-50%);
    transform: translateY(-50%);
    height: 5px;
    background: #6ecf9d;
    border-radius: 12px;
    max-width: 350px;
  }

  .range-custom .green-liner svg {
    width: 100%;
    margin-bottom: 3px;
  }

  .range-control {
    -webkit-appearance: none;
    width: 100%;
    position: relative;
    height: 0px;
  }

  .range-control::-webkit-slider-thumb {
    -webkit-appearance: none;
    width: 28px;
    height: 28px;
    border-radius: 50%;
    background-image: url(/images/fc-arr.svg);
    background-size: contain;
    cursor: pointer;
    z-index: 4;
    position: relative;
  }

  .range-dynamic-val {
    font-size: 2rem;
    font-weight: var(--font-bold);
    display: block;
  }

  .range-foot-note {
    font-weight: var(--font-medium);
    margin-bottom: 0.8rem;
  }

  .range-value {
    position: absolute;
    text-align: center;
    display: none;
    -webkit-box-pack: center;
    -ms-flex-pack: center;
    justify-content: center;
    -webkit-box-orient: vertical;
    -webkit-box-direction: normal;
    -ms-flex-direction: column;
    flex-direction: column;
    right: 0%;
    bottom: 18px;
    background-image: url(/images/value-bubble.svg);
    background-repeat: no-repeat;
    height: 103px;
    width: 109px;
    -webkit-transform: translateX(-50%);
    -ms-transform: translateX(-50%);
    transform: translateX(-50%);
  }

  .range-value.show {
    display: -webkit-inline-box;
    display: -ms-inline-flexbox;
    display: inline-flex;
  }

  .partners-tab-content {
    display: none;
  }

  .partners-tab-content.is-opened {
    display: block;
  }

  .partners-tab {
    margin-bottom: 3.2rem;
    position: sticky;
    top: 0px;
    background-color: #fff;
    z-index: 5;
  }

  /* .partners-tab .tabs ul {
    border-bottom-color: #9caacf70;
  } */

  .partners-tab .tabs a {
    min-width: 320px;
    font-size: 1.6rem;
    color: var(--grey-color);
    border-bottom-width: 0.4rem;
    font-weight: var(--font-medium);
    padding-bottom: 2rem;
    padding-top: 2.6rem;
  }

  .partners-tab .tabs li.is-active a {
    border-bottom-color: var(--black-color);
    color: var(--black-color);
    font-weight: var(--font-bold);
  }

  .implementation-section.spaced {
    padding-top: 9rem;
  }

  .implementation-section-title {
    text-align: center;
    max-width: 670px;
    margin: 0rem auto 3.2rem auto;
    padding-top: 4.8rem;
    font-weight: var(--font-black);
    font-size: 3.2rem;
  }

  .implementation-section-title.smaller {
    padding-top: 0rem;
    font-size: 2.8rem;
  }

  .implementation-sub-title {
    font-size: 2.2rem;
    font-weight: var(--font-bold);
    margin-top: 3.2rem;
    margin-bottom: 4.8rem;
    text-align: center;
  }

  .implementation-text {
    font-size: 1.5rem;
    margin-bottom: 1.6rem;
    line-height: 2.8rem;
    padding-bottom: 1.6rem;
    text-align: center;
    max-width: 800px;
    margin-right: auto;
    margin-left: auto;
  }

  .partnership-table-row {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -ms-flex-wrap: wrap;
    flex-wrap: wrap;
    border: 1px solid var(--border-color-primary);
  }

  .partnership-table-row:nth-child(odd) {
    background-color: #f5f5f5;
  }

  .partnership-table-first-cell,
  .partnership-table-second-cell {
    display: block;
    width: 100%;
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    padding-left: 3.2rem;
    height: 55px;
  }

  .partnership-table-first-cell.header,
  .partnership-table-second-cell.header {
    font-weight: var(--font-black);
    font-size: 1.5rem;
  }

  .partnership-table-first-cell.bold,
  .partnership-table-second-cell.bold {
    font-weight: var(--font-black);
  }

  .partnership-table-second-cell {
    width: 100%;
  }

  .partnership-table-first-cell.contains-checkmark {
    display: none;
  }

  .partnership-table-row:nth-child(1) {
    display: none;
  }

  .partnership-table-first-cell.bold {
    border-bottom: 1px solid var(--border-color-primary);
  }

  .partnership-table-column {
    width: 35%;
    position: relative;
    border-left: 1px solid var(--border-color-primary);
    border-top: 1px solid var(--border-color-primary);
  }

  .partnership-table-column .partnership-table-first-cell {
    width: 100%;
  }

  .partnership-table .grouped-column {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -ms-flex-wrap: wrap;
    flex-wrap: wrap;
    width: 65%;
  }

  .partnership-table .grouped-column.full {
    width: 100%;
  }

  .partnership-table.flexed {
    display: none;
  }

  .partnership-table .grouped-column .partnership-table-column {
    width: 33.333%;
  }

  .partnership-table-column .partnership-table-first-cell:nth-child(odd) {
    background: #f5f5f5;
  }

  .partnership-resp-cell-full {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    font-weight: var(--font-black);
    height: 55px;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    width: 100%;
    -webkit-box-pack: center;
    -ms-flex-pack: center;
    justify-content: center;
  }

  .partnership-resp-cell {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    padding-left: 32px;
    height: 55px;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    font-weight: var(--font-bold);
    width: calc(100% - 60px);
  }

  .partnership-resp-cell.contains-checkmark {
    width: 60px;
    -webkit-box-pack: center;
    -ms-flex-pack: center;
    justify-content: center;
    padding-left: 0;
    border-left: 1px solid var(--border-color-primary);
  }

  .partnership-table.responsive .partnership-table-row {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
  }

  .resources-list-tag {
    color: #999;
    font-size: 14px;
    margin-bottom: 8px;
    display: block;
  }

  a.resources-list-title {
    font-weight: var(--font-bold);
    font-size: 17px;
    margin-bottom: 8px;
    display: block;
  }

  .resources-list-info {
    padding-top: 8px;
  }

  .resources-list {
    display: -ms-grid;
    display: grid;
    -ms-grid-columns: 1fr;
    grid-template-columns: 1fr;
    grid-gap: 6rem 3rem;
    margin-top: 3rem;
  }

  .resources-list-item {
    display: inline-block;
    max-width: 358px;
    margin: 0 auto;
  }

  .resources-list a {
    color: #000515;
  }

  .resources-list a:hover {
    color: var(--link-hover-color);
  }

  .resources-list-section-title {
    font-size: 26px;
    font-weight: var(--font-black);
    margin-bottom: 1.6rem;
  }

  .resources-list-section-title.left {
    text-align: left;
    font-size: 40px;
    letter-spacing: 0;
  }

  .resources-list-section-sub {
    text-align: center;
    font-size: 15px;
    max-width: 400px;
    margin: 1rem auto;
  }

  .resources-category {
    width: 280px;
    padding-right: 40px;
    padding-top: 3rem;
  }

  .resources-category-header {
    font-weight: var(--font-bold);
    font-size: 2rem;
    margin-bottom: 2.8rem;
  }

  .resources-list-cat-wrapper {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: start;
    -ms-flex-align: start;
    align-items: flex-start;
  }

  .resources-cat-list-item {
    margin-bottom: 1.6rem;
  }

  .resources-cat-list-item a {
    color: #4a4a4a;
  }

  .resources-cat-list-item.resources-cat-list-item--title {
    font-weight: var(--font-bold);
  }

  .resources-page-section .content-wrapper {
    padding-top: 6rem;
    padding-bottom: 9rem;
  }

  .resources-page-section .content-fl-wrapper {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-pack: justify;
    -ms-flex-pack: justify;
    justify-content: space-between;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    -ms-flex-wrap: wrap;
    flex-wrap: wrap;
  }

  .resources-page-section .content-fl-wrapper .input-group label {
    font-weight: var(--font-bold);
  }

  .resources-page-section .content-fl-wrapper .input-group {
    margin-bottom: 1.6rem;
  }

  .resources-page-section .content-fl-wrapper .input-group .select-option {
    padding: 9px 8px;
    border-radius: 8px;
    border: 1px solid var(--border-color-primary);
    min-width: 188px;
  }

  .resources-page-section .content-fl-wrapper .input-group .select-option:focus {
    border: 2px solid #000515;
  }

  .resources-text-content {
    max-width: 708px;
    text-align: left;
    margin: 0 auto;
    margin-top: 88px;
  }

  .resources-text-content .headline-resources {
    font-weight: var(--font-black);
    font-size: 42px;
    line-height: 1.2;
    margin-bottom: 16px;
  }

  .resources-text-content .subheading-resources {
    font-weight: var(--font-regular);
    font-size: 16px;
    line-height: 1.5;
    margin-bottom: 16px;
    letter-spacing: 0;
    word-spacing: 1px;
  }

  .resources-list-slider {
    margin: 32px 0 0;
    position: relative;
  }

  .resources-list-slider-faded-bg {
    background: -o-linear-gradient(359.87deg, rgba(255, 255, 255, 0.49) 12.95%, #ffffff 79.93%);
    background: linear-gradient(90.13deg, rgba(255, 255, 255, 0.49) 12.95%, #ffffff 79.93%);
    position: absolute;
    right: 0;
    top: 0;
    bottom: 0;
    width: 88px;
    height: 100%;
    z-index: 2;
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-pack: end;
    -ms-flex-pack: end;
    justify-content: flex-end;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    cursor: pointer;
  }

  .resources-list-slider-faded-bg svg {
    /* margin-bottom: 3rem; */
    -webkit-transform: translateX(0);
    -ms-transform: translateX(0);
    transform: translateX(0);
    -webkit-transition: linear all 0.3s;
    -o-transition: linear all 0.3s;
    transition: linear all 0.3s;
  }

  .resources-list-slider-faded-bg:hover svg {
    -webkit-transform: translateX(8px);
    -ms-transform: translateX(8px);
    transform: translateX(8px);
  }

  .resources-modal-close:hover {
    -webkit-filter: unset;
    filter: unset;
    cursor: pointer;
  }

  .resources-list-slider-card {
    border: 1px solid #e0e0e0;
    padding: 30px 30px 24px;
    border-radius: 12px;
    width: 420px;
    cursor: pointer;
  }

  .resources-list-slider-card:hover {
    border: 1px solid #000515;
  }

  .resources-list-slider-card .card-title {
    font-size: 15px;
    font-weight: var(--font-bold);
    margin-bottom: 1rem;
  }

  .resources-list-slider-card .card-text-link {
    font-weight: var(--font-bold);
    font-size: 15px;
    display: block;
    padding-top: 0.8rem;
  }

  .resources-list-slider-card .card-text {
    margin-bottom: 0.8rem;
  }

  .resources-modal-header {
    position: relative;
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-pack: center;
    -ms-flex-pack: center;
    justify-content: center;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    height: 60px;
  }

  .resources-modal-close {
    margin-left: auto;
    display: inline-block;
    min-width: 2.4rem;
    min-height: 2.4rem;
    width: 2.4rem;
    height: 2.4rem;
    background: url(/images/close.svg) no-repeat center;
    background-size: contain;
    margin-right: -0.8rem;
    -webkit-filter: invert(42%) sepia(7%) saturate(423%) hue-rotate(173deg) brightness(90%) contrast(87%);
    filter: invert(42%) sepia(7%) saturate(423%) hue-rotate(173deg) brightness(90%) contrast(87%);
    -webkit-transition: -webkit-filter 140ms ease-in-out 0s;
    transition: -webkit-filter 140ms ease-in-out 0s;
    -o-transition: filter 140ms ease-in-out 0s;
    transition: filter 140ms ease-in-out 0s;
    transition: filter 140ms ease-in-out 0s, -webkit-filter 140ms ease-in-out 0s;
  }

  .resources-modal-body {
    margin: 0 auto;
  }

  .resources-modal {
    position: fixed;
    top: 0;
    left: 0;
    height: 100vh;
    width: 100%;
    background: rgba(0, 0, 0, 0.5);
    z-index: 55;
    padding: 16px;
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    -webkit-box-pack: center;
    -ms-flex-pack: center;
    justify-content: center;
    overflow: auto;
  }

  .resources-modal-body {
    background: #fff;
    width: 100%;
    padding: 1rem 32px 64px;
    border-radius: 8px;
  }

  label.input-label-as-container {
    width: 100%;
    margin-right: 2%;
  }

  .page-loader {
    position: fixed;
    background: #fff;
    height: 100vh;
    overflow: hidden;
    width: 100%;
    z-index: 100;
    top: 0;
    left: 0;
    bottom: 0;
    right: 0;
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

  .page-loader-content {
    text-align: center;
  }

  .page-loader-content img {
    -webkit-animation-duration: 2s;
    animation-duration: 2s;
    -webkit-animation-iteration-count: infinite;
    animation-iteration-count: infinite;
  }

  .page-loader-content h2 {
    font-weight: var(--font-bold);
    font-size: 1.8rem;
  }

  .bounce-2 {
    -webkit-animation-name: bounce-2;
    animation-name: bounce-2;
    -webkit-animation-timing-function: ease;
    animation-timing-function: ease;
  }

  @-webkit-keyframes bounce-2 {
    0% {
      -webkit-transform: translateY(0);
      transform: translateY(0);
    }

    50% {
      -webkit-transform: translateY(-15px);
      transform: translateY(-15px);
    }

    100% {
      -webkit-transform: translateY(0);
      transform: translateY(0);
    }
  }

  @keyframes bounce-2 {
    0% {
      -webkit-transform: translateY(0);
      transform: translateY(0);
    }

    50% {
      -webkit-transform: translateY(-15px);
      transform: translateY(-15px);
    }

    100% {
      -webkit-transform: translateY(0);
      transform: translateY(0);
    }
  }

  .products-headline {
    text-align: center;
    font-size: 4rem;
    line-height: 4.8rem;
    font-weight: var(--font-black);
    margin: 0 auto 1.6rem auto;
  }

  .products-head-sub {
    text-align: center;
    max-width: 600px;
    margin: 0 auto;
  }

  .products-section {
    margin-bottom: 8rem;
    margin-top: 4rem;
    overflow: hidden;
  }

  .products-card-title {
    text-transform: capitalize;
    font-size: 1.6rem;
    font-weight: var(--font-bold);
    margin-bottom: 1rem;
  }

  .products-icon img {
    height: 100%;
  }

  .products-icon {
    margin-bottom: 32px;
    margin-top: 12px;
    display: flex;
    align-items: center;
    justify-content: flex-start;
    height: 72px;
  }

  .products-card-text-content {
    margin-bottom: 16px;
  }

  .product-slider-control {
    display: flex;
    font-size: 22px;
    margin-top: 8px;
    align-items: center;
    justify-content: flex-end;
  }

  .product-slider-control span {
    cursor: pointer;
  }

  .products-card-link {
    font-weight: var(--font-medium);
    font-size: 15px;
    display: flex;
    align-items: center;
    color: #000515;
    position: absolute;
    padding-top: 12px;
    bottom: 24px;
    left: 32px;
  }

  .products-card-link i {
    font-size: 14px;
  }

  .products-container-inner {
    display: flex;
    padding-top: 16px;
  }

  .products-container {
    overflow: visible;
    width: fit-content;
    margin-top: 3.2rem;
  }

  .products-container .slick-slide {
    width: 490px !important;
    margin: 0 16px;
  }
  /* the parent */
  .products-container .slick-list {
    margin: 0 -26px;
    overflow: visible !important;
  }

  .products-card {
    border-radius: 8px;
    padding: 24px 32px;
    margin-right: 32px;
    width: 490px;
    cursor: pointer;
    border: 0.3rem solid #000515;
    background-color: #fff;
    transform: translateY(0px);
    transition: all 0.6s ease-in-out;
    min-height: 366px;
  }

  .products-card .sms-icon {
    transform: scale(1.25);
  }

  .products-card:hover {
    background-color: #fff;
    transform: translateY(-12px);
    transition: all 0.3s ease-in-out;
  }

  .slick-slide:nth-child(1):hover .products-card {
    border: 0.3rem solid var(--purple);
  }

  .slick-slide:nth-child(1):hover .products-card .products-card-title {
    color: var(--purple);
  }

  .slick-slide:nth-child(2):hover .products-card {
    border: 0.3rem solid var(--light-brown);
  }

  .slick-slide:nth-child(2):hover .products-card-title {
    color: var(--light-brown);
  }

  .slick-slide:nth-child(3):hover .products-card {
    border: 0.3rem solid var(--accent-color);
  }

  .slick-slide:nth-child(3):hover .products-card .products-card-title {
    color: var(--accent-color);
  }

  .slick-slide:nth-child(4):hover .products-card {
    border: 0.3rem solid #000515;
  }

  .slick-slide:nth-child(4):hover .products-card .products-card-title {
    color: #000515;
  }

  .slick-slide:nth-child(5):hover .products-card {
    border: 0.3rem solid var(--yellow-mustard);
  }

  .slick-slide:nth-child(5):hover .products-card .products-card-title {
    color: var(--yellow-mustard);
  }

  .slick-slide:nth-child(6):hover .products-card {
    border: 0.3rem solid var(--bright-blue);
  }

  .slick-slide:nth-child(6):hover .products-card .products-card-title {
    color: var(--bright-blue);
  }

  .usecases-section .section-header-sub-text {
    max-width: 820px;
  }

  body .section-wrapper.usecases-section {
    padding-top: 8rem;
    padding-bottom: 10rem;
  }

  .usecase-header {
    font-size: 4rem;
    font-weight: var(--font-bold);
    margin-bottom: 1.6rem;
  }

  .usecase-list {
    margin-top: 3rem;
    display: grid;
    grid-template-columns: 1fr;
    gap: 16px;
  }

  .section-wrapper.usecases-section .section-header-sub-text {
    margin-bottom: 64px;
  }

  .usecase-list-item {
    /* border: 1px solid #E0E0E0; */
    padding: 20px 16px 20px 24px;
    font-weight: var(--font-medium);
    background-color: #ededed;
    border-radius: 6px;
    font-size: 1.4rem;
    display: flex;
    align-items: center;
    justify-content: space-between;
    cursor: pointer;
  }

  .usecase-list-item:hover .usecase-list-item-icon {
    transform: translateX(4px);
    transition: all 0.3s linear;
  }

  .usecase-list-item-icon {
    font-weight: var(--font-regular);
    /* font-size: 1.6rem; */
  }

  .why-section-header-container {
    width: 100%;
    padding-top: 1.4rem;
  }

  .why-section-list {
    width: 100%;
    display: grid;
    grid-template-columns: 1fr;
    gap: 8px 38px;
    margin-top: 3rem;
  }

  .why-section-wrapper {
    align-items: flex-start;
    justify-content: space-between;
    flex-wrap: wrap;
  }

  .why-section-list-item {
    /* border: 1px solid #E0E0E0; */
    border-radius: 8px;
    padding: 24px 0 24px;
  }

  .why-section-header {
    font-size: 4rem;
    font-weight: var(--font-bold);
    margin-bottom: 8px;
    /* margin-top: 8px; */
  }

  .why-section-list-item-title {
    font-weight: var(--font-bold);
    margin-bottom: 1.2rem;
  }

  .section-wrapper.why-section {
    background-color: #000515;
    padding-top: 7rem;
    padding-bottom: 7rem;
    color: #fff;
  }

  .section-wrapper.stat-new-section {
    padding-bottom: 12rem;
    padding-top: 4rem;
  }

  .new-section-stat {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 3rem 1rem;
    border-radius: 16px;
    flex-wrap: wrap;
  }

  .new-section-stat-item {
    width: 50%;
    border-right: 1px solid #bdbdbd;
    padding: 0 32px;
    min-width: 140px;
  }

  .new-section-stat-item:nth-child(1),
  .new-section-stat-item:nth-child(2) {
    margin-bottom: 3.2rem;
  }

  .new-section-stat-item:last-child {
    border-right: 0px solid #bdbdbd;
  }

  .new-section-stat-item:nth-child(2) {
    border-right: 0px solid #bdbdbd;
  }

  .new-section-stat-item h3 {
    font-size: 1.5rem;
    font-weight: var(--font-bold);
    margin-bottom: 0.4rem;
  }

  .new-section-stat-item span {
    font-size: 3.2rem;
    font-weight: var(--font-medium);
  }

  .new-section-stat-item p {
    font-size: 1.3rem !important;
  }

  .section-wrapper.customer-section {
    padding-bottom: 4rem;
    padding-top: 2rem;
  }

  .section-wrapper.customer-section.added-top-sp {
    padding-top: 7rem;
  }

  .customer-logo {
    display: flex;
    justify-content: center;
    align-items: center;
    flex-wrap: wrap;
  }

  .customer-logo-item {
    margin-bottom: 2rem;
    margin-right: 32px;
    margin-left: 32px;
  }

  .customer-logo .fibernetics-img {
    height: 30px;
  }

  .customer-logo .rmg-img {
    height: 30px;
  }

  .customer-logo .george-img {
    height: 30px;
  }

  .customer-logo .science-img {
    height: 30px;
  }

  .customer-logo .gw-img {
    height: 30px;
  }

  .customer-logo .wa-img {
    height: 40px;
  }

  .customer-section.section-wrapper h3 {
    font-weight: var(--font-bold);
    text-align: center;
    margin-bottom: 4rem;
  }

  @media (min-width: 520px) {
    .featured-products-section .feautured-products-btn,
    .comparison-section .feautured-products-btn {
      margin-right: 2rem;
      margin-bottom: 0;
    }

    .featured-products-section .feautured-products-btn-container,
    .comparison-section .feautured-products-btn-container {
      -webkit-box-orient: horizontal;
      -webkit-box-direction: normal;
      -ms-flex-direction: row;
      flex-direction: row;
    }

    .settings-input-item {
      width: 49%;
      margin-right: 2%;
    }

    .settings-input-item:nth-child(2) {
      margin-right: 0%;
    }

    label.input-label-as-container {
      width: 48%;
      margin-right: 2%;
    }

    .price-settings-block label.input-label-as-container:nth-child(2) {
      width: 48%;
      margin-right: 0%;
    }

    .resources-list {
      -ms-grid-columns: 1fr 5rem 1fr;
      grid-template-columns: 1fr 1fr;
      grid-gap: 6rem 5rem;
    }
  }

  .featured-products-section .features-product-text,
  .features-product-list {
    margin-top: 2.6rem;
    margin-bottom: 1.8rem;
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: start;
    -ms-flex-align: start;
    align-items: flex-start;
  }

  .features-product-list-desc {
    margin-top: 2.6rem;
  }

  .featured-products-section .product-preview .product-preview-item.is-active {
    height: 100%;
    opacity: 1;
  }

  .featured-products-section .product-preview .product-preview-img {
    border-radius: 0.6rem;
  }

  .featured-products-section .product-preview-nav {
    grid-area: product-preview-nav;
  }

  .featured-products-section .product-preview-indicators {
    grid-area: indicators;
  }

  .featured-products-section .product-preview-nav .nav-item {
    padding: 3.2rem 8rem 3.2rem 3.2rem;
    border-bottom: 0.1rem solid var(--border-color-primary);
    border-radius: 0.6rem;
    -webkit-transition: padding 300ms ease-in-out 0s;
    -o-transition: padding 300ms ease-in-out 0s;
    transition: padding 300ms ease-in-out 0s;
  }

  .featured-products-section .product-preview-nav .nav-item:first-child {
    border-top: 0.1rem solid var(--border-color-primary);
  }

  .featured-products-section .product-preview-nav .nav-item:hover {
    cursor: pointer;
    background-color: var(--background-color-primary);
  }

  .featured-products-section .product-preview-nav .nav-item.is-active,
  .featured-products-section .product-preview-nav .nav-item.is-active:hover {
    background-color: var(--background-color-dark);
    color: var(--white-color);
    border-bottom: 0.1rem solid var(--background-color-dark);
  }

  .featured-products-section .product-preview-nav .nav-item.is-active {
    padding: 3.6rem 8rem 3.6rem 3.2rem;
  }

  .featured-products-section .product-preview-nav .nav-heading {
    text-transform: capitalize;
    font-size: 1.6rem;
    font-weight: var(--font-bold);
    margin-bottom: 0.4rem;
  }

  .featured-products-section .product-preview-nav .nav-info {
    line-height: 2.2rem;
    margin-bottom: 1.2rem;
  }

  .featured-products-section .product-preview-nav .product-preview-cta {
    opacity: 0;
    display: block;
    margin-top: -3.4rem;
    -webkit-transition: opacity 300ms ease-in-out 0s, margin-top 300ms ease-in-out 0s;
    -o-transition: opacity 300ms ease-in-out 0s, margin-top 300ms ease-in-out 0s;
    transition: opacity 300ms ease-in-out 0s, margin-top 300ms ease-in-out 0s;
  }

  .featured-products-section .nav-item.is-active .product-preview-cta {
    opacity: 1;
    margin-top: 0;
  }

  .featured-products-section .product-preview-nav .product-preview-cta-text {
    color: var(--white-color);
  }

  .featured-products-section .product-preview-nav .product-preview-cta .product-preview-cta-icon {
    margin-left: 0.8rem;
    -webkit-transition: -webkit-transform 240ms ease-in-out;
    transition: -webkit-transform 240ms ease-in-out;
    -o-transition: transform 240ms ease-in-out;
    transition: transform 240ms ease-in-out;
    transition: transform 240ms ease-in-out, -webkit-transform 240ms ease-in-out;
  }

  .featured-products-section .product-preview-nav .product-preview-cta:hover .product-preview-cta-icon {
    -webkit-transform: translateX(0.4rem);
    -ms-transform: translateX(0.4rem);
    transform: translateX(0.4rem);
  }

  .featured-products-section .product-preview-indicators {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    padding-top: 2.4rem;
    -webkit-box-pack: center;
    -ms-flex-pack: center;
    justify-content: center;
  }

  .featured-products-section .product-preview-indicator {
    margin-right: 1.6rem;
    width: 1rem;
    height: 1rem;
    background: var(--border-color-button);
    border-radius: 50%;
    -webkit-transition: all 140ms ease-in-out;
    -o-transition: all 140ms ease-in-out;
    transition: all 140ms ease-in-out;
  }

  .featured-products-section .product-preview-indicator:last-child {
    margin-right: 0;
  }

  .featured-products-section .product-preview-indicator.is-active {
    background: var(--background-color-dark);
  }

  /* ==== FAQ Section Styles ==== */
  .faq-section .content-wrapper {
    padding-bottom: 9.6rem;
  }

  .faq-section .section-header {
    border-bottom: 0.1rem solid var(--border-color-primary);
    padding-bottom: 4rem;
  }

  .faq-section .questions-wrapper {
    padding: 3.2rem 0 0;
    display: -ms-grid;
    display: grid;
    grid-gap: 4.8rem;
    -ms-grid-columns: 1fr;
    grid-template-columns: 1fr;
  }

  .faq-section .questions-wrapper .hidden {
    display: none;
  }

  .faq-section .questions-wrapper .question {
    font-weight: var(--font-bold);
    line-height: 2.4rem;
    margin-bottom: 0.8rem;
  }

  .faq-section .questions-wrapper .hidden .question {
    font-weight: var(--font-regular);
    font-size: 1.4rem;
  }

  /* ==== Testimonial Section Styles ==== */
  .testimonials-section .content-wrapper {
    padding-bottom: 11.6rem;
    padding-top: 4.4rem;
  }

  .testimonials-section .section-header {
    margin-bottom: 2.4rem;
    text-align: center;
  }

  .testimonials-section .slider-control-wrapper {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
  }

  .testimonials-section .slider-control {
    padding: 1.6rem 2.4rem;
    margin-bottom: 0.8rem;
    cursor: pointer;
  }

  .testimonials-section .slider-control.left {
    padding-right: 1.6rem;
  }

  .testimonials-section .slider-control.right {
    padding-left: 1.6rem;
  }

  .testimonials-section .testimonial-card-wrapper {
    display: -ms-grid;
    display: grid;
    grid-gap: 0.4rem;
    -ms-grid-columns: 1fr;
    grid-template-columns: 1fr;
  }

  .testimonials-section .testimonial-card-wrapper .testimonial-card,
  .testimonials-section .testimonial-card {
    margin-top: 1.6rem;
  }

  .testimonials-section .testimonial-card-wrapper .testimonial-text,
  .testimonials-section .testimonial-text {
    font-size: 1.4rem;
    line-height: 1.6;
    margin-bottom: 2.2rem;
    min-height: 135px;
  }

  .testimonials-section .testimonial-card-wrapper .testimonial-source,
  .testimonials-section .testimonial-source {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    font-style: normal;
  }

  .testimonials-section .testimonial-source .source-avatar {
    width: 4rem;
    height: 4rem;
    border-radius: 5rem;
    background-size: cover;
    background-position: center center;
    background-repeat: no-repeat;
    margin-right: 1.5rem;
  }

  .testimonials-section .testimonial-source .source-name {
    font-size: 1.3rem;
    font-weight: var(--font-medium);
  }

  .testimonials-section .testimonial-source .source-role-company {
    color: var(--grey-color);
    font-size: 1.3rem;
  }

  .testimonials-section .carousel .slide {
    background: var(--white-color);
    text-align: left;
  }

  /* ==== Social Proof Section Styles ==== */
  .social-proof-section .content-wrapper {
    padding-bottom: 6.4rem;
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
  }

  .social-proof-section .section-header {
    margin-bottom: 3.2rem;
    text-align: center;
  }

  .social-proof-section .logo-quilt {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-pack: center;
    -ms-flex-pack: center;
    justify-content: center;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    -ms-flex-wrap: wrap;
    flex-wrap: wrap;
  }

  .social-proof-section .logo-quilt-item {
    margin: 0.8rem 1.6rem;
  }

  .social-proof-section .logo-quilt-item img {
    max-width: 10rem;
    max-height: 3.2rem;
  }

  /* ==== Resources Section Styles ==== */
  .resources-section .content-wrapper {
    padding-bottom: 6.4rem;
    display: -ms-grid;
    display: grid;
    grid-gap: 2.8rem;
    -ms-grid-columns: 1fr;
    grid-template-columns: 1fr;
  }

  .resources-section-title {
    text-align: center;
    font-size: 2rem;
    line-height: 4.8rem;
    font-weight: var(--font-black);
    margin-bottom: 2rem;
    max-width: 1140px;
    margin-top: 1.6rem;
    margin-right: auto;
    margin-left: auto;
    color: #333;
  }

  .resources-section .resource-card .resource-hero-img {
    background-size: cover;
    background-position: center center;
    background-repeat: no-repeat;
    border-radius: 0.6rem;
    height: 22.4rem;
    margin-bottom: 1.6rem;
  }

  .resources-section .resource-card .resource-heading {
    text-transform: capitalize;
    font-size: 1.6rem;
    line-height: 2.4rem;
    font-weight: var(--font-medium);
    margin-bottom: 0.8rem;
    color: var(--black-color);
    -webkit-transition: all 140ms ease-in-out;
    -o-transition: all 140ms ease-in-out;
    transition: all 140ms ease-in-out;
  }

  .resources-section .resource-card .resource-heading:hover {
    color: var(--grey-color);
  }

  .resources-section .resource-card .resource-preview {
    font-size: 1.4rem;
    line-height: 2.4rem;
    color: var(--grey-color);
    margin-top: 0.8rem;
  }

  .resources-section .resource-card .resource-info {
    font-size: 1.3rem;
    color: var(--grey-color);
    margin-top: 1.6rem;
  }

  .resources-section .resource-card .resource-author {
    color: var(--black-color);
    font-weight: var(--font-medium);
  }

  .resources-section .resource-card .resource-author:hover {
    color: var(--link-hover-color);
  }

  /* ==== Sign Up CTA Section Styles ==== */
  body hr.section-divider {
    margin: 0 auto 4.4rem;
  }

  .sign-up-cta-section .content-wrapper {
    margin: 0 auto 7.2rem;
    padding: 4rem 0;
    background-color: #f5f5f5;
    color: #000515;
    border-radius: 0.6rem;
    text-align: left;
    display: -ms-grid;
    display: grid;
    border: 2px solid #000515;
    -ms-grid-columns: 4rem 1fr 4rem;
    grid-template-columns: 4rem 1fr 4rem;
    grid-template-areas:
      ". cta-desc ."
      ". cta-btn-wrapper .";
  }

  .sign-up-cta-section .content-wrapper.brown {
    background-color: var(--dark-brown);
  }

  .sign-up-cta-section .content-wrapper.lite-blue {
    background-color: #b5d0e6;
  }

  .sign-up-cta-section .content-wrapper.dark-blue {
    background-color: var(--dark-custom-blue);
  }

  .sign-up-cta-section .content-wrapper.lite-brown {
    background-color: #feb0a5;
  }

  .sign-up-cta-section .content-wrapper.content-wrapper.dark-blue h6.cta-desc-heading {
    color: var(--yellow-mustard);
  }

  .sign-up-cta-section .content-wrapper.brown h6.cta-desc-heading,
  .sign-up-cta-section .content-wrapper.brown p.cta-desc-text,
  .sign-up-cta-section .content-wrapper.brown p.cta-info {
    color: var(--custom-blue);
  }

  .sign-up-cta-section .content-wrapper.lite-blue h6.cta-desc-heading,
  .sign-up-cta-section .content-wrapper.lite-blue p.cta-desc-text,
  .sign-up-cta-section .content-wrapper.lite-blue p.cta-info {
    color: var(--dark-brown);
  }

  .sign-up-cta-section .content-wrapper.lite-brown h6.cta-desc-heading,
  .sign-up-cta-section .content-wrapper.lite-brown p.cta-desc-text,
  .sign-up-cta-section .content-wrapper.lite-brown p.cta-info {
    color: var(--dark-brown);
  }

  .sign-up-cta-section .cta-desc {
    -ms-grid-row: 1;
    -ms-grid-column: 2;
    grid-area: cta-desc;
  }

  .sign-up-cta-section .cta-desc .cta-desc-heading {
    font-size: 2.4rem;
    font-weight: var(--font-black);
    margin-bottom: 1.6rem;
  }

  .sign-up-cta-section .cta-desc .cta-desc-text {
    font-size: 1.4rem;
    margin-bottom: 0.8rem;
  }

  .sign-up-cta-section .cta-btn-wrapper .cta-desc-text {
    font-size: 1.5rem;
    margin-bottom: 1rem;
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
  }

  .sign-up-cta-section .cta-btn-wrapper .cta-desc-text svg {
    margin-top: 0.5rem;
    margin-right: 1rem;
    min-width: 13px;
  }

  .sign-up-cta-section .cta-inner-wrapper {
    margin-bottom: 2.6rem;
    display: -ms-grid;
    display: grid;
    -ms-grid-columns: 6fr 6fr;
    grid-template-columns: 6fr 6fr;
  }

  .sign-up-cta-section .cta-btn-wrapper {
    -ms-grid-row: 2;
    -ms-grid-column: 2;
    grid-area: cta-btn-wrapper;
    margin-top: 2.4rem;
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-orient: vertical;
    -webkit-box-direction: normal;
    -ms-flex-direction: column;
    flex-direction: column;
  }

  .sign-up-cta-section .cta-info {
    text-align: center;
  }

  .sign-up-cta-section .cta-btn-wrapper .cta-btn {
    height: 4.8rem;
    padding-left: 3.2rem;
    padding-right: 3.2rem;
    margin-bottom: 0.8rem;
    font-size: 1.4rem;
    color: var(--background-color-dark);
    font-weight: 500;
    background-color: #6ece9d;
  }

  .sign-up-cta-section .cta-btn-wrapper .cta-btn:hover {
    border-color: var(--background-color-dark);
  }

  .location-section {
    margin-bottom: 9rem;
    margin-top: 2rem;
  }

  .location-section .content-wrapper {
    padding: 5rem 6rem 3rem 6rem;
    background-color: rgb(26, 38, 50);
    border-radius: 0.6rem;
  }

  .location-section .section-header {
    color: var(--white-color);
    text-align: center;
  }

  .location-section .location-subtitle {
    margin: 1rem 0 2rem 0;
    color: var(--white-color);
    text-align: center;
  }

  .location-section .location-list-wrapper {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-pack: justify;
    -ms-flex-pack: justify;
    justify-content: space-between;
    margin-top: 7rem;
    color: var(--white-color);
    font-size: 1.8rem;
    font-weight: var(--font-medium);
    -ms-flex-wrap: wrap;
    flex-wrap: wrap;
    width: 100%;
  }

  .location-section .location-list-item {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    -webkit-box-pack: center;
    -ms-flex-pack: center;
    justify-content: center;
    width: 100%;
    white-space: nowrap;
    margin-bottom: 4rem;
  }

  .location-section .location-list-item img {
    margin-right: 1rem;
  }

  .hero-section.has-illustration.has-bg {
    background: #f5f5f5;
  }

  /* ==== Footer Section Styles ==== */
  .footer-section {
    background-color: var(--lite-grey);
  }

  .footer-section.section-wrapper {
    padding-top: 4rem;
    color: #fff;
    background: #000515;
  }

  .footer-section .content-wrapper .footer-top {
    display: block;
  }

  .footer-section .footer-top .footer-link-wrapper {
    padding: 0 1.24rem;
    margin-bottom: 2.8rem;
  }

  .footer-section .footer-top .footer-link-group + .footer-link-group {
    margin-top: 1.6rem;
  }

  .footer-section .footer-top .footer-link-item.head {
    font-size: 1.6rem;
    font-weight: var(--font-medium);
    padding-bottom: 1.2rem;
    margin-bottom: 0.6rem;
    border-bottom: 0.1rem solid rgba(255, 255, 255, 0.411);
  }

  .footer-section .footer-top .footer-link-item {
    padding-top: 1.2rem;
  }

  .footer-section .footer-top .footer-link-item a,
  .footer-section .footer-top .footer-link-item:visited {
    color: var(--white-color);
  }

  .footer-section .footer-top .footer-link-item a:hover {
    color: var(--grey-color);
  }

  .footer-section .footer-bottom {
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
    border-top: 0.1rem solid var(--black-color);
    padding: 1.6rem 0;
  }

  .footer-section .footer-bottom .social-icon-wrapper {
    margin-top: 1.6rem;
    margin-bottom: 1.6rem;
  }

  .footer-section .footer-bottom .social-icon svg {
    width: 2.4rem;
    height: 2.4rem;
  }

  .footer-section .footer-bottom .social-icon:not(:first-child) {
    margin-left: 1.6rem;
  }

  .logout-overlay {
    width: 100%;
    right: 0;
    top: 0;
    z-index: 99;
    height: 100vh;
    position: fixed;
    background: transparent;
  }

  /* ==== Media Queries Styles ==== */
  @media screen and (min-width: 768px) {
    body .section-wrapper {
      padding: 0rem 8rem 0 8rem;
    }

    .button.is-small {
      padding: 0.3rem 1.8rem;
      font-size: 1.1rem;
    }

    .button.is-mid {
      height: 4rem;
    }

    .button.is-large {
      height: 4.8rem;
      font-size: 1.4rem;
    }

    .new-section-stat-item {
      width: 25%;
    }

    .new-section-stat-item:nth-child(1),
    .new-section-stat-item:nth-child(2) {
      margin-bottom: 0rem;
    }

    .new-section-stat-item:nth-child(2) {
      border-right: 1px solid #bdbdbd;
    }

    .resources-modal-body {
      width: -webkit-min-content;
      width: -moz-min-content;
      width: min-content;
    }

    .resources-modal {
      padding: 4rem;
    }

    .hero-section .content-wrapper {
      -ms-grid-columns: 6fr;
      grid-template-columns: 6fr;
      -webkit-box-align: center;
      -ms-flex-align: center;
      align-items: center;
      -ms-grid-rows: auto 0.4rem auto;
      grid-template-areas:
        "hero-section-text hero-section-text"
        "hero-section-media hero-section-media";
    }

    .settings-input-item {
      width: 32%;
      margin-right: 2%;
      margin-bottom: 0;
    }

    label.input-label-as-container {
      width: 32%;
      margin-right: 2%;
    }

    .resources-page-section .content-fl-wrapper .input-group {
      margin-left: 3rem;
    }

    .price-settings-block label.input-label-as-container:nth-child(2) {
      width: 32%;
      margin-right: 2%;
    }

    label.input-label-as-container:nth-child(3) {
      margin-right: 0%;
    }

    .settings-input-item:nth-child(2) {
      margin-right: 2%;
    }

    .sign-up-cta-section .cta-info {
      text-align: center;
      font-size: 1.35rem !important;
    }

    .hero-section .hero-section-text {
      -ms-grid-row: 1;
      -ms-grid-column: 1;
      grid-area: hero-section-text;
    }

    @media screen and (min-width: 768px) {
      .hero-section .hero-section-text {
        -ms-grid-row: 1;
        -ms-grid-column: 1;
        -ms-grid-column-span: 3;
      }
    }

    .hero-section .hero-section-text .headline {
      font-size: 5.3rem;
      line-height: 7rem;
      font-weight: var(--font-black);
    }

    .hero-section.is-centered .hero-section-text .headline {
      width: 94%;
    }

    .featured-solutions-section .content-wrapper {
      -ms-grid-columns: 6fr 2.8rem 6fr;
      grid-template-columns: repeat(2, 6fr);
      -webkit-box-pack: center;
      -ms-flex-pack: center;
      justify-content: center;
    }

    .faq-section .questions-wrapper .hidden {
      display: block;
    }

    .faq-section .questions-wrapper {
      -ms-grid-columns: 4fr 3rem 4fr 3rem 4fr;
      grid-template-columns: repeat(3, 4fr);
      grid-gap: 3rem;
    }

    .faq-section .section-header {
      /* padding-left: 4.8rem; */
      padding-top: 32px;
      padding-bottom: 32px;
    }

    .testimonials-section .testimonial-card-wrapper {
      -ms-grid-columns: 6fr 6rem 6fr;
      grid-template-columns: repeat(2, 6fr);
      grid-gap: 6rem;
    }

    /*  
    .testimonials-section
      .testimonial-card-wrapper
      .testimonial-card:not(:first-child) {
      padding: 0 0 4rem 4.8rem;
      margin-top: 1.6rem;
    } */

    .social-proof-section .logo-quilt {
      display: -webkit-box;
      display: -ms-flexbox;
      display: flex;
      -webkit-box-align: center;
      -ms-flex-align: center;
      align-items: center;
    }

    .social-proof-section .logo-quilt-item {
      margin: 1.2rem 2.4rem;
    }

    .social-proof-section .logo-quilt-item img {
      max-width: 14rem;
      max-height: 4.8rem;
    }

    .resources-section .content-wrapper {
      -ms-grid-columns: 6fr 2.8rem 6fr;
      grid-template-columns: repeat(2, 6fr);
    }

    .comparison-list .comparison-link-list-container .link-list {
      width: 49%;
    }

    .location-section .location-list-wrapper {
      display: -webkit-box;
      display: -ms-flexbox;
      display: flex;
      -webkit-box-pack: center;
      -ms-flex-pack: center;
      justify-content: center;
    }

    .location-section .location-list-item {
      width: 33%;
      -webkit-box-pack: center;
      -ms-flex-pack: center;
      justify-content: center;
      margin-bottom: 4rem;
    }

    .numbered-list-section .numbered-list-item {
      width: 47%;
      margin-bottom: 8rem;
    }

    .numbered-list-section .numbered-list-container {
      -webkit-box-pack: justify;
      -ms-flex-pack: justify;
      justify-content: space-between;
    }

    .additional-resources .additional-resources-container ul {
      -ms-grid-columns: 1fr 3rem 1fr;
      grid-template-columns: 1fr 1fr;
    }

    .label-main-container {
      display: -webkit-box;
      display: -ms-flexbox;
      display: flex;
      -webkit-box-align: center;
      -ms-flex-align: center;
      align-items: center;
      -ms-flex-wrap: wrap;
      flex-wrap: wrap;
    }

    label.input-label-as-container {
      margin-bottom: 0rem;
    }

    .partnership-table-first-cell,
    .partnership-table-second-cell {
      width: 35%;
    }

    .partnership-table-first-cell.bold,
    .partnership-table-second-cell.bold {
      font-weight: var(--font-bold);
    }

    .partnership-table-second-cell {
      width: 65%;
    }

    .partnership-table-row {
      height: 55px;
    }

    .partnership-table-first-cell.contains-checkmark {
      display: -webkit-box;
      display: -ms-flexbox;
      display: flex;
    }

    .partnership-table-row:nth-child(odd) {
      background-color: #f5f5f5;
    }

    .partnership-table-row:nth-child(even) {
      background-color: #fff;
    }

    .partnership-table-first-cell {
      border-right: 1px solid var(--border-color-primary);
    }

    .partnership-table-row:nth-child(1) {
      display: -webkit-box;
      display: -ms-flexbox;
      display: flex;
    }

    .partnership-table.responsive {
      display: none;
    }

    .partnership-table.resp {
      display: none;
    }

    .partnership-table.flexed {
      display: -webkit-box;
      display: -ms-flexbox;
      display: flex;
      -ms-flex-wrap: wrap;
      flex-wrap: wrap;
    }

    .footer-section .content-wrapper .footer-top {
      display: -ms-grid;
      display: grid;
      grid-gap: 0.4rem;
      -ms-grid-columns: 6fr 0.4rem 6fr;
      grid-template-columns: repeat(2, 6fr);
      margin: 0 -1.24rem 4.8rem;
    }

    .footer-section .footer-top .footer-link-wrapper {
      margin-bottom: 0;
    }

    .hero-section .hero-section-text {
      -ms-grid-row: 1;
      -ms-grid-column: 1;
      -ms-grid-column-span: 3;
    }

    .why-section-list {
      grid-template-columns: 1fr 1fr;
    }

    .usecase-list {
      grid-template-columns: 1fr 1fr;
      gap: 24px;
    }
  }

  @media screen and (min-width: 1024px) {
    .hero-section-info {
      display: -webkit-box;
      display: -ms-flexbox;
      display: flex;
      -webkit-box-pack: start;
      -ms-flex-pack: start;
      justify-content: flex-start;
    }

    .hero-section-info-centered {
      -webkit-box-pack: center;
      -ms-flex-pack: center;
      justify-content: center;
    }

    .hero-section.mockup .hero-section-media .floating-img {
      left: -37px;
    }

    .hero-section .hero-section-text .subheading {
      max-width: 450px;
    }

    .hero-section .hero-section-media {
      padding-left: 3rem;
    }

    .hero-section.has-illustration .hero-section-media {
      padding-left: 0rem;
    }

    .hero-section.mockup {
      position: relative;
      overflow: hidden;
    }

    .hero-section.mockup .content-wrapper img.voice-mockup {
      -webkit-transform: translate(1.6rem, 0);
      -ms-transform: translate(1.6rem, 0);
      transform: translate(1.6rem, 0);
      width: 100%;
      width: 1010px;
      min-width: 1010px;
      border: 3px solid #000515;
      border-radius: 1.6rem;
      -webkit-filter: drop-shadow(0px 0px 24px rgba(27, 32, 39, 0.1));
      filter: drop-shadow(0px 0px 24px rgba(27, 32, 39, 0.1));
    }

    .header-section {
      position: sticky;
      top: 0;
      background-color: white;
      z-index: 10;
    }

    .price-calc-inner-left {
      padding-bottom: 32px;
    }

    .price-calc-wrapper-left {
      width: 100%;
    }

    .price-calc-wrapper-right .calc-title.smallest.center {
      text-align: center;
    }

    .subscribe-page .subscribe-container .subscribe-content {
      width: 50%;
    }

    .subscribe-page .subscribe-container .subscribe-content.subscribe-content-full {
      width: 100%;
    }

    .subscribe-page .subscribe-container .subscribe-content .subscribe-footer .social-icon-wrapper,
    .subscribe-page .subscribe-container .subscribe-content .subscribe-footer .social-links-wrapper {
      width: unset;
      display: unset;
    }

    .subscribe-page .subscribe-container .subscribe-content {
      width: 50%;
      display: -webkit-box;
      display: -ms-flexbox;
      display: flex;
      -webkit-box-orient: vertical;
      -webkit-box-direction: normal;
      -ms-flex-direction: column;
      flex-direction: column;
      padding: 0 6rem;
    }

    .subscribe-page .subscribe-container .subscribe-content .subscribe-text-title {
      font-size: 5rem;
      line-height: 1.9;
    }

    .subscribe-page .subscribe-container .subscribe-content .subscribe-text-content .illustration {
      display: none;
    }

    .subscribe-page .subscribe-container .subscribe-illustration-wrapper {
      width: 50%;
      background: #f5f5f5;
      height: 100vh;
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

    .partners-tab {
      top: 63px;
    }

    .partners-section .partners-left-content {
      width: 40%;
    }

    .partners-section .partners-right-content {
      width: 50%;
      margin-top: 0;
    }

    .partners-section .partners-right-content .partners-inner-left,
    .partners-section .partners-right-content .partners-inner-right {
      width: 50%;
      font-size: 1.5rem;
    }

    .default-navbar .navbar-top {
      margin: 0 8rem;
      -webkit-transition: all 164ms ease-in-out 0s;
      -o-transition: all 164ms ease-in-out 0s;
      transition: all 164ms ease-in-out 0s;
    }

    .default-navbar .navbar-top .content-wrapper {
      height: 8rem;
      display: -webkit-box;
      display: -ms-flexbox;
      display: flex;
      -webkit-box-align: center;
      -ms-flex-align: center;
      align-items: center;
      -webkit-box-pack: center;
      -ms-flex-pack: center;
      justify-content: center;
      border-bottom: 0.1rem solid var(--border-color-primary);
    }

    .default-navbar .navbar-top .company-logo {
      height: 3.5rem;
    }

    .default-navbar .navbar-bottom {
      padding: 0 8rem;
      position: sticky;
      top: 0;
      z-index: 100;
      background-color: var(--white-color);
      -webkit-transition: padding 0.3s ease-in-out;
      -o-transition: padding 0.3s ease-in-out;
      transition: padding 0.3s ease-in-out;

      padding: 0 6rem;
      padding-top: 0 !important;
      border-bottom: 0.1rem solid var(--border-color-primary);
    }

    .default-navbar .navbar-bottom.resize {
      padding-top: 0rem;
      border-bottom: 0.1rem solid var(--border-color-primary);
    }

    .default-navbar .navbar-bottom .navlist {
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

    .default-navbar .navbar-bottom .navlist .navlist-item {
      padding: 2.4rem 0rem 2.4rem 0;
      margin-right: 3.4rem;
      cursor: pointer;
    }

    .default-navbar .navbar-bottom .navlist .navlist-item {
      padding: 2.4rem 0rem 2.4rem 0;
      margin-right: 4rem;
      cursor: pointer;
      font-weight: var(--font-medium);
    }

    .default-navbar .navbar-bottom .navlist .navlist-item a.button {
      font-weight: var(--font-medium);
    }

    .default-navbar .navbar-bottom .navlist .navlist-group .navlist .navlist-item-btn-link-container {
      margin-right: 0rem;
    }

    .default-navbar .navbar-bottom .navlist .nav-list-items-right {
      display: -webkit-box;
      display: -ms-flexbox;
      display: flex;
      -webkit-box-align: center;
      -ms-flex-align: center;
      align-items: center;
    }

    .default-navbar .navbar-bottom .navlist .nav-list-items-center {
      display: inherit;
    }

    .default-navbar .navbar-bottom .navlist .navlist-item .logo-link,
    .mobile-navbar .navbar-top .logo-link {
      display: -webkit-box;
      display: -ms-flexbox;
      display: flex;
      -webkit-box-align: center;
      -ms-flex-align: center;
      align-items: center;
    }

    .default-navbar .navbar-bottom .navlist .navlist-item .logo-link span,
    .mobile-navbar .navbar-top .logo-link span {
      margin-left: 0.8rem;
    }

    .default-navbar .navbar-bottom .navlist .navlist-item .logo-link span img,
    .mobile-navbar .navbar-top .logo-link span img {
      width: auto;
      min-width: 90px;
    }

    .default-navbar .navbar-bottom .navlist .navlist-link,
    .default-navbar .navbar-bottom .navlist .navlist-link:visited {
      color: var(--black-color);
      white-space: nowrap;
    }

    .default-navbar .navbar-bottom .navlist .navlist-link:hover,
    .default-navbar .navbar-bottom .navlist .navlist-link:active {
      color: var(--link-hover-color);
    }

    .default-navbar .navbar-bottom .navlist .navlist-group {
      margin-left: auto;
    }

    .default-navbar .navbar-bottom .navlist-group .navlist-item {
      padding-right: 0;
    }

    .default-navbar .navbar-bottom .navlist-group .navlist-item:last-child {
      padding: 1.6rem 0 1.6rem 1rem;
    }

    /* .default-navbar .navlist-group .navlist-item:last-child .button,
    .text-uppercase {
      text-transform: uppercase;
    } */

    .default-navbar .navbar-bottom .navlist-item .dropdown-trigger::after {
      display: inline-block;
      font-style: normal;
      font-variant: normal;
      text-rendering: auto;
      -webkit-font-smoothing: antialiased;
      font-family: "Font Awesome 5 Free";
      font-weight: 900;
      -webkit-transition: all 164ms ease-in-out 0s;
      -o-transition: all 164ms ease-in-out 0s;
      transition: all 164ms ease-in-out 0s;
      content: "\f078";
    }

    .default-navbar .navbar-bottom .navlist-item:hover .dropdown-trigger::after {
      -webkit-transform: rotate(180deg);
      -ms-transform: rotate(180deg);
      transform: rotate(180deg);
      margin-top: 0.3rem;
    }

    .default-navbar .navbar-bottom .navlist-item .dropdown-menu {
      visibility: hidden;
      opacity: 0;
      -webkit-transform: translate3d(0px, -3px, 0px) scale3d(1, 1, 1) rotateX(0deg) rotateY(0deg) rotateZ(0deg)
        skew(0deg, 0deg);
      transform: translate3d(0px, -3px, 0px) scale3d(1, 1, 1) rotateX(0deg) rotateY(0deg) rotateZ(0deg) skew(0deg, 0deg);
      display: block;
      cursor: default;
      padding: 0 8rem;
      margin-top: 0.1rem;
      width: 100%;
      background-color: var(--white-color);
      -webkit-transition: all 240ms ease-in-out 0.1s;
      -o-transition: all 240ms ease-in-out 0.1s;
      transition: all 240ms ease-in-out 0.1s;
      -webkit-box-shadow: 0px 16px 32px rgba(27, 32, 39, 0.08);
      box-shadow: 0px 16px 32px rgba(27, 32, 39, 0.08);
    }

    .default-navbar .navbar-bottom .navlist-item:hover .dropdown-menu {
      z-index: 100;
      visibility: visible;
      opacity: 1;
      -webkit-transform: translate3d(0px, 0px, 0px) scale3d(1, 1, 1) rotateX(0deg) rotateY(0deg) rotateZ(0deg)
        skew(0deg, 0deg);
      transform: translate3d(0px, 0px, 0px) scale3d(1, 1, 1) rotateX(0deg) rotateY(0deg) rotateZ(0deg) skew(0deg, 0deg);
    }

    .default-navbar .navbar-bottom .dropdown-menu .menu-details-backdrop {
      position: absolute;
      top: 0;
      left: 0;
      width: 34%;
      height: calc(100% - 8.8rem);
      z-index: -2;
      background: var(--background-color-grey);
    }

    .default-navbar .navbar-bottom .navlist-item .dropdown-menu-content {
      display: -webkit-box;
      display: -ms-flexbox;
      display: flex;
      -webkit-box-align: start;
      -ms-flex-align: start;
      align-items: flex-start;
      -ms-flex-wrap: wrap;
      flex-wrap: wrap;
      z-index: 2;
      width: 100%;
      max-width: 1140px;
      margin: 3.2rem auto 0;
      position: relative;
    }

    .default-navbar .navlist-item .dropdown-menu-content .menu-details {
      grid-area: menu-details;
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

    .default-navbar .navbar-bottom .navlist-item .dropdown-menu-content .dropdown-menu-link-tabs-container {
      width: 35%;
      padding-right: 56px;
    }

    .default-navbar .navbar-bottom .navlist-item .dropdown-menu-content .dropdown-menu-link-tabs-container.extended {
      width: 65%;
      padding-left: 56px;
      padding-right: 0;
      position: relative;
    }

    .default-navbar .navbar-bottom .navlist-item .dropdown-menu-content .dropdown-menu-link-tabs-container-inner {
      display: -ms-grid;
      display: grid;
      -ms-grid-columns: 6fr 5.6rem 6fr;
      grid-template-columns: 6fr 6fr;
      grid-gap: 5.6rem;
    }

    .default-navbar
      .navbar-bottom
      .navlist-item
      .dropdown-menu-content
      .dropdown-menu-link-tabs-container-inner::before {
      display: block;
      position: absolute;
      content: "";
      left: 0;
      width: 2px;
      height: 90%;
      background-color: #e67e22;
    }

    .default-navbar .navbar-bottom .navlist-item .dropdown-menu-link-title {
      text-transform: capitalize;
      font-size: 1.5rem;
      font-weight: var(--font-bold);
      margin-bottom: 0.8rem;
      color: #000515;
    }

    .default-navbar .navbar-bottom .navlist-item .dropdown-menu-link-box.dark .dropdown-menu-link-title {
      color: #fff;
    }

    .default-navbar .navbar-bottom .navlist-item .dropdown-menu-link-box span {
      font-size: 1.3rem;
      font-weight: var(--font-regular);
      color: #000515;
    }

    .default-navbar .navbar-bottom .navlist-item .dropdown-menu-link-box.dark span {
      color: #fff;
    }

    .default-navbar .navlist-dropdown .dropdown-menu-link-box {
      padding: 2.4rem 3.2rem;
      display: block;
      margin: 1.6rem 0;
      border-radius: 6px;
      background-color: #f5f5f5;
      -webkit-transform: translateY(0);
      -ms-transform: translateY(0);
      transform: translateY(0);
      -webkit-transition: -webkit-transform 0.3s linear;
      transition: -webkit-transform 0.3s linear;
      -o-transition: transform 0.3s linear;
      transition: transform 0.3s linear;
      transition: transform 0.3s linear, -webkit-transform 0.3s linear;
    }

    .default-navbar .navlist-dropdown .dropdown-menu-link-box:hover {
      -webkit-transform: translateX(0.6rem);
      -ms-transform: translateX(0.6rem);
      transform: translateX(0.6rem);
    }

    .default-navbar .navlist-dropdown .dropdown-menu-link-box {
      padding: 2.4rem 3.2rem;
      display: block;
      margin: 1.6rem 0;
      border-radius: 6px;
      background-color: #f5f5f5;
      -webkit-transform: translateX(0);
      -ms-transform: translateX(0);
      transform: translateX(0);
      -webkit-transition: -webkit-transform 0.3s linear;
      transition: -webkit-transform 0.3s linear;
      -o-transition: transform 0.3s linear;
      transition: transform 0.3s linear;
      transition: transform 0.3s linear, -webkit-transform 0.3s linear;
    }

    .default-navbar .navlist-dropdown .dropdown-menu-link-content {
      display: block;
      margin-bottom: -2.6rem;
    }

    .default-navbar .navlist-dropdown .dropdown-menu-link-box.dark {
      background-color: #000515;
      margin-top: 0;
    }

    .default-navbar .navbar-bottom .navlist-item .dropdown-menu-link-content-title {
      text-transform: capitalize;
      font-size: 1.4rem;
      font-weight: var(--font-bold);
      margin-bottom: 0.3rem;
      color: #000515;
    }

    .default-navbar .navbar-bottom .navlist-item .dropdown-close {
      position: absolute;
      right: 0;
      cursor: pointer;
      z-index: 22;
    }

    .default-navbar .navbar-bottom .navlist-item .dropdown-close img {
      width: 24px;
      cursor: pointer;
    }

    .default-navbar .navbar-bottom .navlist-item .dropdown-menu-link-content p {
      font-size: 1.3rem;
      font-weight: var(--font-regular);
      color: #000515;
    }

    .default-navbar .navlist-dropdown .dropdown-menu-content-heading {
      text-transform: uppercase;
      font-size: 1.3rem;
      font-weight: var(--font-bold);
      margin-bottom: 2.8rem;
      color: #000515;
      display: inline-block;
    }

    .default-navbar .navlist-dropdown .dropdown-close {
      text-transform: uppercase;
      font-size: 1.4rem;
      font-weight: var(--font-bold);
      margin-bottom: 3.2rem;
    }

    .default-navbar .navlist-item .dropdown-menu-content .menu-desc {
      font-size: 1.8rem;
      color: var(--grey-color);
    }

    .default-navbar .navlist-item .menu-desc a {
      font-size: 1.4rem;
      margin-top: 0.8rem;
    }

    .default-navbar .navlist-item .dropdown-menu-content .menu-links {
      grid-area: menu-links;
      display: -webkit-box;
      display: -ms-flexbox;
      display: flex;
    }

    .default-navbar .navlist-item .dropdown-menu-content .menu-link-list {
      margin-right: 8.2rem;
    }

    .default-navbar .navlist-item .dropdown-menu-content .menu-link-item {
      padding: 1.2rem 0;
      font-weight: var(--font-regular);
    }

    .default-navbar .navlist-item .dropdown-menu-content .menu-link-item.head {
      padding: 0 0 1.2rem;
      font-weight: var(--font-bold);
    }

    .default-navbar .navlist-item .dropdown-menu-content .menu-link,
    .default-navbar .navlist-item .dropdown-menu-content .menu-link:visited {
      color: var(--black-color);
    }

    .default-navbar .navlist-item .dropdown-menu-content .menu-link:hover,
    .default-navbar .navlist-item .dropdown-menu-content .menu-link:active {
      color: var(--grey-color);
    }

    .default-navbar .dropdown-menu-content .customer-story-wrapper {
      margin-left: auto;
    }

    .default-navbar .dropdown-menu-content .customer-story-video {
      height: 15.6rem;
      width: 25.2rem;
      margin-top: 1.6rem;
    }

    .default-navbar .navlist-item .dropdown-menu-content .menu-cta-wrapper {
      height: 8.8rem;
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

    /* styling for scroll effect */
    .header-section.is-slim .default-navbar .navbar-top {
      visibility: hidden;
      opacity: 0;
      margin-top: -8rem;
      z-index: -1;
    }

    .header-section .navbar-bottom .navlist-item.is-slim-logo {
      visibility: hidden;
      -webkit-transition: all 140ms ease-in-out 0s;
      -o-transition: all 140ms ease-in-out 0s;
      transition: all 140ms ease-in-out 0s;
      padding: 2rem 0 2rem 0;
    }

    .header-section.is-slim .navbar-bottom .navlist-item.is-slim-logo {
      visibility: visible;
      padding: 1.4rem 3.2rem 1.4rem 0;
      margin-bottom: 0;
    }

    .header-section .navlist-item.is-slim-logo .company-logo {
      height: 0;
      width: 0;
      -webkit-transition: all 140ms ease-in-out 0s;
      -o-transition: all 140ms ease-in-out 0s;
      transition: all 140ms ease-in-out 0s;
    }

    .header-section.is-slim .navlist-item.is-slim-logo .company-logo {
      height: 100%;
      width: 5.6rem;
    }

    .hero-section .content-wrapper {
      -ms-grid-columns: 6fr 0.4rem 6fr;
      grid-template-columns: 6fr 6fr;
      -webkit-box-align: center;
      -ms-flex-align: center;
      align-items: center;
      grid-template-areas: "hero-section-text . hero-section-media";
    }

    .hero-section .hero-section-text {
      text-align: left;
    }

    .featured-solutions-section .content-wrapper {
      -ms-grid-columns: 4fr 2.8rem 4fr 2.8rem 4fr;
      grid-template-columns: repeat(3, 4fr);
    }

    .featured-products-section .content-wrapper {
      -ms-grid-columns: 6fr 8rem 6fr;
      grid-template-columns: 6fr 6fr;
      grid-gap: 8rem;
      grid-template-areas: "product-preview product-preview-content";
      -webkit-box-align: center;
      -ms-flex-align: center;
      align-items: center;
    }

    .featured-products-section .product-preview {
      margin-bottom: 0;
    }

    .featured-products-section .product-preview-nav ul {
      margin-left: 6.4rem;
    }

    .featured-products-section .product-preview-indicators {
      -webkit-box-pack: unset;
      -ms-flex-pack: unset;
      justify-content: unset;
      -webkit-box-orient: vertical;
      -webkit-box-direction: normal;
      -ms-flex-direction: column;
      flex-direction: column;
      padding-top: 13.6rem;
      margin-left: auto;
    }

    .featured-products-section .product-preview-indicator {
      margin-right: 0;
      margin-bottom: 1.6rem;
    }

    .testimonials-section .testimonial-card-wrapper .testimonial-card {
      margin-top: 1.6rem;
    }

    .testimonials-section .testimonial-source .source-avatar {
      width: 4rem;
      height: 4rem;
    }

    .resources-section .content-wrapper {
      padding-bottom: 5.6rem;
      -ms-grid-columns: 4fr 2.8rem 4fr 2.8rem 4fr;
      grid-template-columns: repeat(3, 4fr);
    }

    .sign-up-cta-section .content-wrapper {
      margin: 0 auto 12.6rem;
      padding: 8rem 0;
      display: -ms-grid;
      display: grid;
      text-align: left;
      grid-gap: 0.4rem;
      -ms-grid-columns: 1fr 0.4rem 1fr 0.4rem 1fr 0.4rem 1fr 0.4rem 1fr 0.4rem 1fr 0.4rem 1fr 0.4rem 1fr 0.4rem 1fr
        0.4rem 1fr 0.4rem 1fr 0.4rem 1fr 0.4rem 1fr 0.4rem 1fr 0.4rem 1fr 0.4rem 1fr;
      grid-template-columns: repeat(16, 1fr);
      grid-template-areas: ". cta-desc cta-desc cta-desc cta-desc cta-desc cta-desc cta-desc . . . cta-btn-wrapper cta-btn-wrapper cta-btn-wrapper cta-btn-wrapper .";
    }

    .sign-up-cta-section .content-wrapper.has-img {
      margin: 0 auto 12.6rem;
      padding: 6rem 0;
      display: -ms-grid;
      display: grid;
      text-align: left;
      grid-gap: 0.4rem;
      -ms-grid-columns: 1fr 0.4rem 1fr 0.4rem 1fr 0.4rem 1fr 0.4rem 1fr 0.4rem 1fr 0.4rem 1fr 0.4rem 1fr 0.4rem 1fr
        0.4rem 1fr 0.4rem 1fr 0.4rem 1fr;
      grid-template-columns: repeat(12, 1fr);
      grid-template-areas: ". cta-desc cta-desc cta-desc cta-desc .  cta-btn-wrapper cta-btn-wrapper cta-btn-wrapper cta-btn-wrapper cta-btn-wrapper  .";
    }

    .sign-up-cta-section .cta-desc .cta-desc-text {
      margin-right: 2.4rem;
    }

    .footer-section .content-wrapper .footer-top {
      -ms-grid-columns: 3fr 0.4rem 3fr 0.4rem 3fr 0.4rem 3fr;
      grid-template-columns: repeat(4, 3fr);
    }

    .footer-section .footer-bottom {
      display: -webkit-box;
      display: -ms-flexbox;
      display: flex;
      -webkit-box-orient: horizontal;
      -webkit-box-direction: normal;
      -ms-flex-direction: row;
      flex-direction: row;
      -webkit-box-pack: justify;
      -ms-flex-pack: justify;
      justify-content: space-between;
      border-top: 0.1rem solid var(--black-color);
      padding: 1.6rem 0;
    }

    .footer-section .footer-bottom .social-icon-wrapper {
      margin-top: 0;
      margin-bottom: 0;
    }

    .footer-section .footer-bottom .social-icon path {
      -webkit-transition: all 140ms ease-in-out 0s;
      -o-transition: all 140ms ease-in-out 0s;
      transition: all 140ms ease-in-out 0s;
      fill: var(--grey-color);
    }

    .footer-section .footer-bottom .social-icon:hover path {
      fill: #1b2027;
    }

    .footer-section.section-wrapper {
      padding-top: 6.8rem;
    }

    .testimonials-section .testimonial-card-wrapper {
      -ms-grid-columns: 6fr 3rem 6fr 3rem 6fr;
      grid-template-columns: repeat(3, 6fr);
      grid-gap: 3rem;
    }

    .comparison-list .comparison-link-list-container .link-list {
      width: 32%;
    }

    .comparison-list .comparison-link-list-container .link-list:last-child {
      margin-left: auto;
      margin-right: auto;
    }

    .location-section .location-list-wrapper {
      display: -webkit-box;
      display: -ms-flexbox;
      display: flex;
      -webkit-box-pack: justify;
      -ms-flex-pack: justify;
      justify-content: space-between;
    }

    .location-section .location-list-item {
      width: 25%;
      margin-bottom: 4rem;
    }

    .additional-resources .additional-resources-container ul {
      -ms-grid-columns: 1fr 3rem 1fr 3rem 1fr;
      grid-template-columns: 1fr 1fr 1fr;
    }

    .resources-list {
      -ms-grid-columns: 1fr 5rem 1fr 5rem 1fr;
      grid-template-columns: 1fr 1fr 1fr;
      grid-gap: 6rem 5rem;
    }

    .sign-up-cta-section .cta-btn-wrapper {
      font-weight: var(--font-medium);
    }

    .hero-section .hero-section-text {
      -ms-grid-row: 1;
      -ms-grid-column: 1;
      -ms-grid-column-span: 1;
    }

    .featured-products-section .product-preview {
      -ms-grid-row: 1;
      -ms-grid-column: 1;
    }

    .sign-up-cta-section .cta-desc {
      -ms-grid-row: 1;
      -ms-grid-column: 3;
      -ms-grid-column-span: 13;
    }

    .sign-up-cta-section .content-wrapper.has-img > .cta-desc {
      -ms-grid-row: 1;
      -ms-grid-column: 3;
      -ms-grid-column-span: 7;
    }

    .sign-up-cta-section .cta-btn-wrapper {
      -ms-grid-row: 1;
      -ms-grid-column: 23;
      -ms-grid-column-span: 7;
    }

    .sign-up-cta-section .content-wrapper.has-img > .cta-btn-wrapper {
      -ms-grid-row: 1;
      -ms-grid-column: 13;
      -ms-grid-column-span: 9;
    }

    .hero-section .hero-section-text {
      -ms-grid-row: 1;
      -ms-grid-column: 1;
      -ms-grid-column-span: 1;
    }

    .why-section-list {
      width: 100%;
      display: grid;
      grid-template-columns: 1fr 1fr 1fr;
      gap: 8px 38px;
      margin-top: 3rem;
    }
  }

  @media only screen and (min-width: 1164px) {
    .header-section .default-navbar {
      display: -webkit-box;
      display: -ms-flexbox;
      display: flex;
      -webkit-box-orient: vertical;
      -webkit-box-direction: normal;
      -ms-flex-direction: column;
      flex-direction: column;
      z-index: 200;
    }

    .header-section .mobile-navbar {
      display: none;
    }

    .testimonials-section .testimonial-card-wrapper {
      -ms-grid-columns: 4fr 7rem 4fr 7rem 4fr;
      grid-template-columns: repeat(3, 4fr);
      grid-gap: 7rem;
    }

    .price-calc-inner-left {
      width: 65%;
      border-right: 2px solid #000515;
    }

    .price-calc-inner-right {
      width: 35%;
      display: -webkit-box;
      display: -ms-flexbox;
      display: flex;
      -webkit-box-orient: vertical;
      -webkit-box-direction: normal;
      -ms-flex-direction: column;
      flex-direction: column;
      -webkit-box-pack: justify;
      -ms-flex-pack: justify;
      justify-content: space-between;
      border-top: 0px solid #000515;
    }

    .partners-tab {
      top: 80px;
    }

    .why-section-header-container {
      width: 28%;
    }

    .why-section-list {
      width: 66%;
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 8px 38px;
      margin-top: 0;
    }

    .why-section-wrapper {
      display: flex;
      align-items: flex-start;
      justify-content: space-between;
      flex-wrap: wrap;
    }

    .usecase-list {
      grid-template-columns: 1fr 1fr 1fr;
      gap: 16px;
    }
  }

  /* added css styles from steve */

  .rounded-0 {
    border-radius: 0;
  }

  .text-grey {
    color: var(--grey-lite);
  }

  .full-width {
    width: 100%;
  }

  .d-block {
    display: block;
  }

  .text-black {
    color: var(--grey-black) !important;
  }

  .integrations-item {
    height: 76px;
    width: 167px;
    border: 0.1rem solid #ddd;
    border-radius: 4px;
    margin-right: 20px;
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

  .integrations-heading {
    font-size: 4rem;
    line-height: 4.8rem;
    font-weight: var(--font-black);
    margin-bottom: 1.8rem;
  }

  .integrations-content {
    position: relative;
  }

  .integrations-text-content {
    max-width: 726px;
    font-size: 1.5rem;
    line-height: 2.4rem;
  }

  .integrations-carousel {
    margin-top: 5rem;
  }

  .integrations-section .content-wrapper {
    padding-bottom: 2.6rem;
    padding-top: 1rem;
  }

  .integrations-section .integrations-carousel .integrations-item img {
    display: block;
    -webkit-transform: scale(0.7);
    -ms-transform: scale(0.7);
    transform: scale(0.7);
  }

  .integrations-section .integrations-carousel .integrations-item img.exchange {
    display: block;
    width: 53px;
  }

  .integrations-section .integrations-carousel .integrations-item img.zapier {
    display: block;
    width: 110px;
  }

  .integrations-section .integrations-carousel .integrations-item img.stripe {
    display: block;
    width: 110px;
  }

  .integrations-section .integrations-carousel .integrations-item img.google {
    display: block;
    width: 45px;
  }

  .integrations-section .integrations-carousel .integrations-item img.clearbit {
    display: block;
    width: 45px;
  }

  .integrations-section .integrations-carousel .integrations-item img.monkeylearn {
    display: block;
    width: 45px;
  }

  .integrations-section .integrations-carousel .integrations-item img.nexmo {
    display: block;
    width: 50px;
  }

  .integrations-section .integrations-carousel .integrations-item img.zoho {
    display: block;
    width: 120px;
  }

  .integrations-section .integrations-carousel .integrations-item img.twilio {
    display: block;
    width: 50px;
  }

  .integrations-section .integrations-carousel .integrations-item img.shopify {
    display: block;
    width: 50px;
  }

  .integrations-section .integrations-carousel .integrations-item img.salesforce {
    display: block;
    width: 70px;
  }

  .integrations-section .integrations-carousel .integrations-item img.outlook {
    display: block;
    width: 50px;
  }

  .integrations-section .integrations-carousel .owl-stage-outer {
    margin-bottom: 1rem;
  }

  .integrations-control {
    display: none;
  }

  @media (min-width: 1020px) {
    .integrations-control {
      display: -webkit-box;
      display: -ms-flexbox;
      display: flex;
      -webkit-box-align: center;
      -ms-flex-align: center;
      align-items: center;
      position: absolute;
      right: 0;
      top: 20%;
    }
  }

  .integrations-control a {
    display: block;
  }

  .integrations-control a:first-child {
    margin-right: 2rem;
  }

  .navlist .button.is-rounded {
    padding-left: 2.2rem;
    padding-right: 2.2rem;
  }

  .calc-block-item-wrapper {
    margin: 1.6rem 0;
  }

  .calc-block-item-wrapper:last-child {
    padding-top: 2rem;
  }

  .calc-block-item-flex {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-pack: justify;
    -ms-flex-pack: justify;
    justify-content: space-between;
    -webkit-box-align: end;
    -ms-flex-align: end;
    align-items: flex-end;
    margin-bottom: 40px;
  }

  .price-calc-wrapper-right .calc-result-container {
    padding: 0 2rem 3rem 2rem;
  }

  .calc-block-item-flex:last-child {
    margin-bottom: 32px;
  }

  .calc-block-item-title {
    font-size: 13px;
    color: #666;
    margin-bottom: 2rem;
    display: block;
  }

  .calc-block-item-flex h3 {
    font-size: 1.4rem;
    margin-bottom: 0.8rem;
  }

  .calc-block-item-price {
    font-size: 1.5rem;
    font-weight: var(--font-bold);
    line-height: 1;
  }

  .calc-block-item-wrapper {
    margin: 24px 0 42px 0;
  }

  .price-calc-wrapper-right .calc-title.smallest.center {
    margin-bottom: 4rem;
    font-weight: var(--font-black);
  }

  .calc-block-info {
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
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    text-align: center;
    margin-bottom: 32px;
    padding-top: 8px;
  }

  .calc-block-info p {
    font-weight: var(--font-bold);
    color: #00c48c;
  }

  .calc-block-info span {
    font-size: 1.6rem;
    font-weight: var(--font-bold);
    display: inline-block;
    padding-top: 0.8rem;
  }

  .price-calc-section .calc-slider::after {
    background-color: #000515;
  }

  .price-calc-wrapper-item {
    margin-bottom: 4rem;
  }

  @media only screen and (min-width: 1164px) {
    .price-calc-wrapper {
      display: -webkit-box;
      display: -ms-flexbox;
      display: flex;
    }

    .price-calc-wrapper-left {
      width: 55%;
    }

    .price-calc-wrapper-right {
      width: 39%;
    }
  }

  .sized-img {
    max-width: 210px;
  }

  .testimonials-section .slick-slide {
    padding-right: 40px;
  }
  .testimonials-section .slick-list {
    margin-right: -40px;
  }
`;
