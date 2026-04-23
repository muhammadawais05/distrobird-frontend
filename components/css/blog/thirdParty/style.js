import css from "styled-jsx/css";

export default css.global`
  /***
Theme Name:   EmBe
Theme URI:    http://demos.alithemes.com/html/embe
Description:  News Portal HTML Template
Author:       alithemes.com
Author URI:   http://alithemes.com
Version:      1.0
License:      GNU General Public License v2 or later
License URI:  http://www.gnu.org/licenses/gpl-2.0.html
==============================
TABLE CONTENT
  1. GENERAL
  2. FONTS & TYPOGRAPHY
  3. BEGIN STYLE
      Top Search
      Progress bar
      Meta
      Back to top
      Image zoom
      Transition
      Pagination
  4. HEADER
      Main menu
      Mobile menu
  5. FOOTER
  6. ELEMENTS
      Pagination
      Form
  7. ARCHIVE
  8. SINGLE POST
  9. PAGEs
  10. OTHER
***/
  /* ==== Font Declaration ==== */
  @font-face {
    font-family: "Atlas-Bold";
    src: url("/fonts/Atlas-Grotesk-Web-Bold.eot");
    src: url("/fonts/Atlas-Grotesk-Web-Bold.eot?#iefix") format("embedded-opentype"),
      url("/fonts/Atlas-Grotesk-Web-Bold.woff") format("woff"),
      url("/fonts/Atlas-Grotesk-Web-Bold.ttf") format("truetype");
    font-style: normal;
    font-display: swap;
  }

  @font-face {
    font-family: "Atlas-Regular";
    src: url("/fonts/Atlas-Grotesk-Web-Regular.eot");
    src: url("/fonts/Atlas-Grotesk-Web-Regular.eot?#iefix") format("embedded-opentype"),
      url("/fonts/Atlas-Grotesk-Web-Regular.woff") format("woff"),
      url("/fonts/Atlas-Grotesk-Web-Regular.ttf") format("truetype");
    font-style: normal;
    font-display: swap;
  }

  /* ==== Variable Declarations ==== */
  :root {
    --font-regular: 400;
    --font-medium: 500;
    --font-bold: 700;
    --font-black: 900;
    --primary-color: #0f55eb;
    --primary-yellow: #fbe87e;
    --accent-color: #27ae60;
    --accent-blue: #d8ebe5;
    --accent-color-two: #db0202;
    --white-color: #ffffff;
    --black-color: #1b2027;
    --grey-color: #62676d;
    --background-color-primary: #f8fafb;
    --background-color-secondary: #e8e9e9;
    --background-color-dark: #1a2632;
    --link-color-hover: #5a6b90;
    --border-color-primary: #d9e0e7;
    --border-color-button: #c2ced9;
    --border-color-hover: #2684ff;
    --hover-transition: all 140ms ease-in-out 0s;
  }

  /* GENERAL */
  *,
  *::before,
  *::after {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
  }

  html,
  body {
    height: 100%;
    font-family: "Inter", sans-serif;
  }

  a:hover {
    text-decoration: none;
  }

  .container {
    position: relative;
  }

  entry-title a:hover {
    color: var(--link-color-hover) !important;
    fill: var(--link-color-hover) !important;
  }

  .entry-title {
    overflow: hidden !important;
    text-overflow: ellipsis !important;
    display: -webkit-box !important;
    -webkit-line-clamp: 2 !important;
    -webkit-box-orient: vertical;
    --x-height-multiplier: 0.342 !important;
    --baseline-multiplier: 0.22 !important;
    transform: translateY(0.96px);
    letter-spacing: -0.17px !important;
  }

  .single h1.entry-title {
    font-weight: var(--font-bold);
  }

  h2.entry-title {
    font-size: 1.8em;
    font-weight: var(--font-bold);
  }

  h3.entry-title {
    font-size: 1.4em;
    font-weight: var(--font-bold);
    width: 100%;
    white-space: nowrap;
    overflow: hidden !important;
    text-overflow: ellipsis !important;
  }

  h4.entry-title {
    font-size: 1.2em;
    font-weight: var(--font-bold);
  }

  h5.entry-title {
    font-size: 1.1em;
    font-weight: var(--font-bold);
  }

  .entry-excerpt {
    color: var(--grey-color) !important;
    fill: var(--grey-color) !important;
    font-size: 0.9em;
    letter-spacing: 0.5px;
  }

  b,
  strong {
    font-weight: var(--font-bold);
  }

  h1,
  h2,
  h3,
  h4,
  h5,
  h6 {
    clear: both;
    font-weight: 700;
    margin: 0;
    text-rendering: optimizeLegibility;
  }

  .entry-main-content h1,
  .entry-main-content h2,
  .entry-main-content h3,
  .entry-main-content h4,
  .entry-main-content h5,
  .entry-main-content h6 {
    margin: 1.25rem 0 1.875rem 0;
  }

  h1 {
    font-size: 1.871em;
    font-weight: var(--font-bold);
    line-height: 1.2em;
    letter-spacing: 0px;
  }

  h2 {
    font-size: 1.694em;
    font-weight: var(--font-bold);
    line-height: 1.2em;
    letter-spacing: -0.75px;
  }

  h3 {
    font-size: 1.482em;
    font-weight: var(--font-bold);
    line-height: 1.2em;
    letter-spacing: -0.67px;
  }

  h4 {
    font-size: 1.229em;
    font-weight: var(--font-bold);
    line-height: 1.2em;
    letter-spacing: 0px;
  }

  h5 {
    font-size: 1.118em;
    font-weight: var(--font-black);
    line-height: 1.35em;
    letter-spacing: 0px;
  }

  h6 {
    font-size: 1em;
    font-weight: var(--font-black);
    line-height: 1.4em;
    letter-spacing: -0.34px;
  }

  h2.entry-title {
    margin-top: 0;
  }

  ::-moz-placeholder {
    opacity: 1;
  }

  .text-light .entry-title a {
    transition: all 0.2s linear;
    background: linear-gradient(to right, #fff 0%, #fff 98%);
    background-size: 0px 1px;
    background-repeat: no-repeat;
    background-position: left 85%;
  }

  .text-light .entry-title a:hover {
    text-decoration: none;
    background-size: 100% 1px;
  }

  img {
    max-width: 100%;
  }

  .divider {
    position: relative;
    border-bottom: 1px solid rgba(0, 0, 0, 0.15);
    margin-top: 1.5rem;
    margin-bottom: 2.25rem;
  }

  .divider-2 {
    position: relative;
    margin-bottom: 2.25rem;
  }

  hr.section-divider {
    margin-top: 52px;
    margin-bottom: 42px;
    display: block;
    border: 0;
    text-align: center;
    overflow: visible;
  }

  hr.section-divider::before {
    --x-height-multiplier: 0.342;
    --baseline-multiplier: 0.22;
    font-family: var(--font-regular), serif;
    font-weight: 400;
    font-style: italic;
    font-size: 30px;
    letter-spacing: 0.6em;
    content: "...";
    display: inline-block;
    margin-left: 0.6em;
    color: rgba(0, 0, 0, 0.68);
    position: relative;
    top: -30px;
  }

  .bgcover {
    background-size: cover;
    background-repeat: no-repeat;
    background-position: center;
    border-radius: 6px !important;
  }

  .rounded {
    border-radius: 6px !important;
  }

  .clearfix {
    clear: both;
    height: 0;
    line-height: 0;
  }

  .row-flex {
    display: -ms-flexbox;
    display: flex;
    -ms-flex-align: start;
    align-items: flex-start;
  }

  .no-gutter {
    margin-right: 0 !important;
    margin-left: 0 !important;
  }

  .no-gutter .entry-content {
    padding: 0 5%;
  }

  .no-gutter > [class*="col-"] {
    padding-right: 0;
    padding-left: 0;
  }

  .bg-lightblue {
    fill: var(--accent-blue) !important;
    background: var(--accent-blue) !important;
    border-radius: 3px;
  }

  .bg-dark {
    fill: var(--background-color-dark) !important;
    background: var(--background-color-dark) !important;
    color: var(--white-color);
    border-radius: 3px;
  }

  .btn {
    font-size: 14px;
  }

  button.btn,
  input[type="submit"].btn {
    height: 32px !important;
    padding: 0.375rem 1.2rem;
    font-size: 12.25px;
    border-radius: 0.375rem;
  }

  button.btn-lrg,
  input[type="submit"].btn-lrg {
    height: 46px !important;
    padding: 0.375rem 1.5rem;
    font-size: 14px;
  }

  button .fa-chevron-right,
  a.button .fa-chevron-right {
    font-size: 0.775rem;
    margin-left: 0.4rem;
    margin-top: 0.3rem;
    transition: transform 240ms ease-in-out;
  }

  button:hover .fa-chevron-right {
    -webkit-transform: translateX(0.4rem);
    -ms-transform: translateX(0.4rem);
    transform: translateX(0.4rem);
  }

  .btn-success {
    color: #fff;
    background-color: var(--black-color) !important;
    border-color: var(--black-color) !important;
    border-radius: 6px;
  }
  .btn-success:not(:disabled):not(.disabled):active:focus,
  .btn-success:not(:disabled):not(.disabled).active:focus,
  .show > .btn-success.dropdown-toggle:focus,
  .btn-success:focus:not(:active) {
    box-shadow: 0 0 0 0.125em rgba(10, 10, 10, 0.25);
  }

  .btn-white {
    color: var(--black-color);
    background-color: var(--white-color) !important;
    border-color: var(--white-color) !important;
    border-radius: 6px;
  }

  .btn-white:focus:not(:active) {
    box-shadow: 0 0 0 0.125em rgba(255, 255, 255, 0.25);
  }

  .btn-white:hover {
    background-color: #f9f9f9 !important;
    border-color: transparent !important;
  }

  .small-text {
    font-size: 0.875em;
  }

  .font-weight-bold {
    font-weight: var(--font-bold);
    font-weight: unset !important;
  }

  .padding_20 {
    padding: 20px !important;
  }

  .padding_30 {
    padding: 30px !important;
  }

  .padding_40 {
    padding: 40px !important;
  }

  a.read-more:hover {
    text-decoration: none;
    border: 1px solid rgba(255, 255, 255, 0);
  }

  .text-light a.read-more {
    background: none;
  }

  .m_b_1rem {
    margin-bottom: 1rem;
  }

  .m_b_2rem {
    margin-bottom: 2rem;
  }

  .m_b_3rem {
    margin-bottom: 3rem;
  }

  .m_b_4rem {
    margin-bottom: 3rem;
  }

  .m-l--15 {
    margin-left: -15px;
  }

  .btn-green {
    border-width: 1px;
    border-style: solid;
    padding: 0.4rem 0.8rem;
    border-radius: 6px;
    font-size: 0.775rem;
    font-weight: 300;
  }

  .link-green {
    text-transform: uppercase;
    font-size: 0.775rem;
    font-weight: var(--font-bold);
    display: flex;
  }

  .spanborder {
    border-bottom: 1px solid var(--border-color-primary);
    margin-bottom: 1.8rem;
  }

  .spanborder span {
    border-bottom: 1px solid var(--black-color);
    display: inline-block;
    padding-bottom: 0.5rem;
    margin-bottom: -1px;
  }

  .capsSubtle {
    font-style: normal !important;
    font-size: 1.2em;
    color: var(--grey-color) !important;
    fill: var(--grey-color) !important;
    letter-spacing: -1px;
    font-variant-caps: small-caps;
    text-transform: lowercase;
  }

  /* FONTS & TYPOGRAPHY */
  body {
    font-size: 16px;
    text-rendering: optimizeLegibility;
    color: var(--black-color);
  }

  body,
  .entry-meta,
  .heading-font {
    font-family: var(--font-regular), sans-serif;
  }

  .menu-primary,
  .capsSubtle,
  .mobi-menu nav {
    font-weight: var(--font-regular);
  }

  .entry-header,
  .entry-wraper .excerpt,
  .entry-wraper .entry-main-content {
    font-family: var(--font-regular), sans-serif;
  }

  /*BEGIN STYLE*/
  #content {
    max-width: 100%;
    padding-top: 2rem;
  }

  /*Top Search*/
  .search-popup {
    display: none;
    text-align: center;
    position: relative;
    margin-top: 50px;
    padding: 2rem 0;
    box-shadow: 0 2px 2px -2px rgba(0, 0, 0, 0.15);
  }

  a.searh-toggle:hover,
  a.searh-toggle:focus,
  a.searh-toggle:active {
    text-decoration: none;
  }

  .search-form {
    border-radius: 50px;
  }

  .search-form.open-search {
    border: 1px solid rgba(0, 0, 0, 0.34);
  }

  input.search_field {
    background: none;
    height: 40px;
    border: 0;
    transition-duration: 0.2s;
    max-width: 300px;
    color: rgba(0, 0, 0, 0.54) !important;
  }

  .header-right .search-form input.search_field {
    width: 0;
    display: none;
    height: 30px;
  }

  .search-form.open-search .search_field:focus {
    background: none;
    border: 0;
  }

  .header-right .search-form {
    padding: 0;
  }

  .header-right .search-form.open-search input.search_field {
    width: 250px;
    transition-duration: 0.2s;
    display: inline-block;
  }

  .popup-close {
    position: absolute;
    top: 0;
    right: 0;
    width: 30px;
    height: 30px;
    background-image: url(/images/close.svg);
    background-repeat: no-repeat;
    background-position: center center;
    background-size: 13px;
    background-color: rgba(0, 0, 0, 0.54);
  }

  .menu-search-form {
    max-width: 300px;
    margin: 0 auto;
    margin-bottom: 3rem;
  }

  .menu-search-form input {
    height: 40px;
    border-radius: 50px;
    color: rgba(0, 0, 0, 0.54) !important;
    border: 1px solid rgba(0, 0, 0, 0.34);
  }

  /*Progress bar*/
  .top-scroll-bar {
    height: 4px;
    width: 0px;
    z-index: 9999999;
    position: fixed;
    top: 0;
  }

  .fixed {
    width: 100%;
    position: fixed;
    top: 0;
    left: 0;
    z-index: 9999;
  }

  .sticky-header {
    padding: 10px 0;
    height: 50px;
    box-shadow: 0 2px 2px -2px rgba(0, 0, 0, 0.15);
    background: #fff;
  }

  .sticky-header .logo-small {
    display: block;
    float: left;
  }

  .sticky-header .author-avatar {
    float: right;
    margin-right: 12px;
  }

  .sticky-header .social-network {
    margin-top: 3px;
    float: right;
  }

  #wrapper {
    min-height: 100%;
    position: relative;
    padding-top: 0;
  }

  .boxed #wrapper {
    width: 80%;
    margin: 40px auto;
    background: #fff;
    box-shadow: 0 0 46px #a1c3ff;
  }

  /*Meta*/
  .entry-meta {
    color: var(--grey-color) !important;
    fill: var(--grey-color) !important;
    font-size: 0.8rem;
    line-height: 1.2;
  }

  .entry-meta .author-avatar {
    float: left;
    margin: -3px 15px 0 0;
  }

  .entry-meta .author-avatar img {
    height: 40px;
    width: 40px;
  }

  .middotDivider {
    padding-right: 1em;
    margin-left: -0.2em;
    font-size: 16px;
    position: relative;
  }

  .middotDivider::after {
    content: "";
    width: 2px;
    height: 2px;
    background: rgba(0, 0, 0, 0.54) !important;
    position: absolute;
    top: 50%;
    left: 45%;
  }

  .svgIcon {
    color: rgba(0, 0, 0, 0.54) !important;
    fill: rgba(0, 0, 0, 0.54) !important;
    font-size: 15px !important;
  }

  /* Back to top */
  .back-to-top {
    position: fixed;
    bottom: 10%;
    right: 16px;
    display: none;
    cursor: pointer;
    z-index: 99;
    transform: rotate(90deg);
    font-weight: var(--font-bold);
    text-transform: uppercase;
    letter-spacing: 2px;
    align-items: center;
    font-size: 12px;
    line-height: 1;
    background: rgb(255 255 255 / 80%);
    color: var(--black-color);
    padding: 0.8rem 0.6rem;
    border-radius: 0.6rem;
  }

  .back-to-top i {
    font-size: 12px;
  }

  .back-to-top span {
    padding-left: 8px;
  }

  /* Image zoom */
  .zoom {
    overflow: hidden;
  }

  .zoom div {
    -webkit-transition: all 2s ease;
    -moz-transition: all 2s ease;
    -o-transition: all 2s ease;
    -ms-transition: all 2s ease;
    transition: all 2s ease;
    max-width: 100%;
  }

  .zoom:hover div {
    opacity: 0.9;
    -webkit-transform: scale(1.08);
    -moz-transform: scale(1.08);
    -ms-transform: scale(1.08);
    -o-transform: scale(1.08);
    transform: scale(1.08);
  }

  /*Transition*/
  .read-more,
  .popup-close {
    transition: color 0.2s ease, background 0.6s ease, border-color 0.2s ease;
  }

  /* HEADER */
  .navbar-brand {
    font-family: Georgia, Times, "Times New Roman", serif;
    font-size: 1.85rem;
    font-weight: 700;
    letter-spacing: 0px;
    color: #222222;
    padding: 0;
    margin: 0;
    line-height: 1;
  }

  header .logo-wrapper {
    margin-bottom: 0px;
    padding: 15px 0;
    width: 100%;
    z-index: 1;
    position: relative;
  }

  .searh-toggle {
    float: left;
  }

  .top-menu a,
  .searh-toggle,
  .search-form {
    color: rgba(0, 0, 0, 0.5);
    font-size: 0.875rem;
    padding-left: 0.5rem;
    padding-right: 0.5rem;
    letter-spacing: 0.1px;
    line-height: 30px;
  }

  .top-menu a.btn {
    border: 1px solid rgba(0, 0, 0, 0.5);
    padding: 0 0.8rem;
    border-radius: 3px;
    margin-left: 1rem;
    color: rgba(0, 0, 0, 0.84);
  }

  .social-network a:hover,
  .top-menu a:hover,
  .searh-toggle:hover {
    color: rgba(0, 0, 0, 0.7);
  }

  .social-network a {
    color: rgba(0, 0, 0, 0.54);
    border-radius: 50%;
    font-size: 13px;
    margin-left: 0.2rem;
    border: 1px solid rgba(0, 0, 0, 0.34);
    width: 26px;
    height: 26px;
    display: block;
    line-height: 23px;
    text-align: center;
    padding: 0;
  }

  .author-avatar {
    margin-left: 1rem;
  }

  .author-avatar img {
    border-radius: 50%;
    height: 32px;
    width: 32px;
    max-width: unset;
  }

  header {
    background: white;
    position: sticky;
    top: 0;
    padding: 1rem 0 0 0;
    width: 100%;
    color: #fff;
    text-align: center;
    z-index: 9999;
    -webkit-box-shadow: 0 2px 2px -2px rgba(0, 0, 0, 0.15);
    box-shadow: 0 2px 2px -2px rgba(0, 0, 0, 0.15);
  }

  /* MAIN-MENU */
  #main-menu {
    width: 100%;
    text-align: justify;
  }

  #main-menu.stick {
    padding: 1.2rem 0;
  }

  .archive #main-menu.stick {
    padding-top: 20px;
    padding-bottom: 20px;
  }

  .scroll-to-fixed-fixed {
    background: #fff;
  }

  #main-menu.scroll-to-fixed-fixed .menu-top .logo-wrapper {
    margin: 0;
  }

  #main-menu .menu-top {
    height: 0;
    overflow: hidden;
  }

  #main-menu .menu-top .logo-wrapper {
    margin-bottom: 10px;
    padding-bottom: 15px;
    width: 100%;
    z-index: 1;
    position: relative;
    border-bottom: 1px solid #000000;
  }

  #main-menu .menu-top .logo-wrapper .logo {
    display: block;
    float: left;
    text-align: left;
  }

  #main-menu .menu-top .logo-wrapper .logo img {
    margin: 0;
  }

  #main-menu .menu-top .logo-wrapper .social-search {
    list-style: none;
    float: right;
    text-align: right;
    margin: 10px 0 0 0;
  }

  #main-menu .menu-top .logo-wrapper .social-search > li {
    display: inline-block;
    position: relative;
    padding-right: 15px;
    border-right: 1px solid #fff;
    margin-right: 0;
  }

  #main-menu .menu-top .logo-wrapper .social-search > li:last-child {
    padding-right: 0;
    border-right: 0;
    padding-left: 15px;
  }

  #main-menu .menu-top .logo-wrapper .social-search > li:hover > ul {
    display: block;
  }

  #main-menu .menu-top .logo-wrapper .social-search > li > ul {
    display: none;
    position: absolute;
    padding-top: 10px;
    list-style: none;
  }

  #main-menu .menu-top .logo-wrapper .social-search > li > ul > li {
    padding: 5px 10px;
    background: #fff;
  }

  #main-menu .menu-top .logo-wrapper .social-search > li > ul > li:first-child {
    padding-top: 12px;
  }

  #main-menu .menu-top .logo-wrapper .social-search > li > ul > li:last-child {
    padding-bottom: 12px;
  }

  #main-menu .menu-top .logo-wrapper .social-search > li > ul > li a {
    color: #000000;
    letter-spacing: 2px;
    text-decoration: none;
    text-transform: uppercase;
  }

  #main-menu .menu-top .logo-wrapper .social-search > li > ul > li a:hover {
    color: #341fff;
  }

  #main-menu .menu-top .logo-wrapper .social-search > li > a {
    letter-spacing: 2px;
    text-decoration: none;
    text-transform: uppercase;
  }

  #main-menu .menu-top .logo-wrapper .social-search > li > a:hover {
    text-decoration: none;
  }

  #main-menu .menu-top .logo-wrapper .social-search > li:first-child {
    border-right: 1px solid #000000;
  }

  #main-menu .menu-top .logo-wrapper .social-search > li > a {
    color: #000000;
  }

  #main-menu .menu-primary {
    height: 20px;
  }

  #main-menu .menu-primary ul {
    display: inline;
    margin: 0;
    padding: 0;
  }

  #main-menu .menu-primary ul > li {
    display: inline-block;
    position: relative;
    padding: 0 0 16px 0;
  }

  #main-menu .menu-primary ul > li > a {
    color: rgba(0, 0, 0, 0.5);
    text-transform: uppercase;
    display: inline-block;
    text-decoration: none;
    font-size: 0.8rem;
    text-transform: uppercase;
  }

  #main-menu .menu-primary ul > li > a:hover {
    color: rgba(0, 0, 0, 0.7);
  }

  #main-menu .menu-primary > span {
    display: inline-block;
    width: 100%;
    height: 0;
    font-size: 0;
  }

  #main-menu .menu-primary ul.sub-menu {
    display: none;
  }

  #main-menu .menu-primary li:hover ul.sub-menu {
    display: block;
  }

  #main-menu .menu-primary ul.sub-menu {
    border: medium none;
    border-top: 0 none;
    display: none;
    position: absolute;
    text-align: left;
    top: 100%;
    z-index: 100;
    left: 0;
    padding: 0;
    background: #fff;
    padding: 10px 20px;
    min-width: 220px;
    margin-left: -20px;
    box-shadow: 0px 0px 5px 0px rgba(0, 0, 0, 0.12);
  }

  #main-menu .menu-primary li ul.sub-menu li {
    display: block;
    line-height: 1.2;
    padding: 10px 0 !important;
  }

  #main-menu .menu-primary li ul.sub-menu a {
    display: inherit;
    line-height: 1;
  }

  #main-menu.scroll-to-fixed-fixed {
    -webkit-box-shadow: 0 2px 2px -2px rgba(0, 0, 0, 0.15);
    box-shadow: 0 2px 2px -2px rgba(0, 0, 0, 0.15);
  }

  /* MOBILE MENU*/
  .menu-toggle-icon {
    height: 30px;
    width: 30px;
    z-index: 99999;
    position: absolute;
    right: 15px;
  }

  .menu-toggle-icon > span {
    background-color: rgba(0, 0, 0, 0.84);
    border-radius: 1px;
    height: 2px;
    width: 100%;
    position: absolute;
    left: 50%;
    top: 50%;
    margin: -1px 0 0 -15px;
    transition: height 100ms;
  }

  .menu-toggle-icon > span:after,
  .menu-toggle-icon > span:before {
    content: "";
    background-color: rgba(0, 0, 0, 0.84);
    border-radius: 1px;
    height: 2px;
    width: 100%;
    position: absolute;
    left: 50%;
    margin-left: -15px;
    transition: all 200ms;
  }

  .menu-toggle-icon > span:after {
    top: -7px;
  }

  .menu-toggle-icon > span:before {
    bottom: -7px;
  }

  .menu-toggle-icon.act > span {
    height: 0;
  }

  .menu-toggle-icon.act > span:after,
  .menu-toggle-icon.act > span:before {
    top: 1px;
  }

  .menu-toggle-icon.act > span:after {
    -webkit-transform: rotate(45deg);
    transform: rotate(45deg);
  }

  .menu-toggle-icon.act > span:before {
    -webkit-transform: rotate(-45deg);
    transform: rotate(-45deg);
  }

  /* Main menu block */
  .mobi-menu {
    background-color: #fff;
    position: absolute;
    left: 0;
    top: 0;
    z-index: 100;
    height: 100vh;
    width: 100%;
    text-align: center;
    opacity: 0;
    transition: all 500ms cubic-bezier(0.68, -0.55, 0.265, 1.55);
    -webkit-transform: scale(0);
    transform: scale(0);
  }

  .menu-toggle-icon.act > span::after,
  .menu-toggle-icon.act > span::before {
    background: #000;
  }

  .mobi-menu.act {
    opacity: 1;
    -webkit-transform: scale(1);
    transform: scale(1);
  }

  .mobi-menu.act ul li {
    opacity: 1;
    -webkit-transform: translateX(0);
    transform: translateX(0);
  }

  .mobi-menu {
    text-align: center;
  }

  .mobi-menu ul {
    list-style: none;
    width: 65%;
    margin: 0 auto;
  }

  /*show the second levele menu of the selected voice*/
  .mobi-menu .open-submenu ul.sub-menu {
    max-height: 800px;
    transition: max-height 0.5s ease-in;
    margin-top: 1rem;
  }

  /*style for the second level menu*/
  .mobi-menu ul.sub-menu {
    max-height: 0;
    padding: 0;
    overflow: hidden;
    list-style-type: none;
    transition: max-height 0.5s ease-out;
    position: relative;
    min-width: 100%;
  }

  .mobi-menu .open-submenu ul.sub-menu {
    width: 100%;
  }

  .mobi-menu .open-submenu ul.sub-menu li {
    padding: 0.8rem 0;
    border: 0;
  }

  .mobi-menu .open-submenu ul.sub-menu li a {
    font-size: 0.875rem;
  }

  .mobi-menu li {
    padding: 0.5rem 0;
    line-height: 1;
    position: relative;
  }

  .mobi-menu li:first-child {
    border: 0;
  }

  .mobi-menu li a {
    text-transform: uppercase;
    color: rgba(0, 0, 0, 0.5);
    font-size: 0.875rem;
  }

  .mobi-menu li.menu-item-has-children .sub-menu-toggle {
    position: absolute;
    top: 20px;
    right: 20px;
  }

  .mobi-menu .sub-menu-toggle::after {
    content: "\e801";
    font-family: "fontello";
    display: inline-block;
    margin-left: 10px;
  }

  .mobi-menu .open-submenu .sub-menu-toggle::after {
    -webkit-transform: rotate(180deg);
    -ms-transform: rotate(180deg);
    transform: rotate(180deg);
  }

  .mobi-menu .mobi-menu__logo {
    margin: 5.3rem 0 3rem 0;
    font-size: 3rem !important;
    line-height: 1;
  }

  /* .mobi-menu__logo img {
    display:
} */

  .mobi-menu .mobi-menu__socials {
    position: absolute;
    z-index: 1;
    left: 0;
    display: block;
    width: 100%;
    bottom: 3rem;
  }

  /*FOOTER*/
  footer .social-network li {
    margin: 0 !important;
  }

  .copyright {
    font-size: 0.875rem;
  }

  /*ELEMENTS*/
  /*Pagination*/
  ul.page-numbers {
    margin-top: 1.5rem;
    margin-bottom: 1.5rem;
    padding-top: 1.5rem;
    border-top: 1px solid rgba(0, 0, 0, 0.15);
    width: 100%;
  }

  ul.page-numbers i {
    font-size: 0.875em;
  }

  ul.page-numbers li {
    display: inline-block;
    padding: 0 10px 0 0;
  }

  ul.page-numbers li a {
    color: var(--grey-color) !important;
  }

  ul.page-numbers li a {
    color: var(--black-color) !important;
  }

  ul.page-numbers li a:hover {
    color: var(--link-color-hover) !important;
  }

  ul.page-numbers li span.current {
    color: var(--black-color) !important;
    display: block;
    text-align: center;
    font-weight: bold;
  }

  /*Form*/
  .form-control {
    height: 40px;
    line-height: 40px;
    padding: 16px;
    background: none;
    border-top: 0;
    border-left: 0;
    border-radius: 6px;
    border-right: 0;
    font-size: 0.875rem;
    background: #fff;
    border: 1px solid var(--border-color-button) !important;
  }

  .bg-dark .form-control {
    background-color: #111b23;
    border-color: #3e4a57 !important;
    color: var(--white-color) !important;
  }

  .bg-dark .form-control:focus {
    border-color: #515e6d !important;
  }

  textarea.form-control {
    min-height: 160px;
    resize: none;
    padding: 10px 20px;
  }

  .submit-btn {
    font-weight: 600;
    text-transform: uppercase;
    letter-spacing: 2px;
    border: 0;
    border-radius: 50px;
    font-size: 0.875rem;
    padding: 0.8em 1.8em 0.7em;
    font-size: 0.785em;
  }

  .submit-btn:hover {
    color: #fff;
  }

  .form-control:focus {
    color: var(--black-color);
    background: var(--white-color);
    outline: 0;
    box-shadow: none !important;
    border-color: var(--border-color-hover) !important;
  }

  #comments input.submit {
    max-width: 250px;
    height: 44px;
  }

  /*ARCHIVE*/

  .archive-intro {
    max-width: 500px;
    margin: 0 auto;
    color: rgba(0, 0, 0, 0.54) !important;
  }

  /*SINGLE POST*/
  .single-header {
    padding: 2rem 0 4rem 0;
  }

  .row-flex figure {
    width: 45%;
  }

  .row-flex .entry-content {
    justify-content: center;
    align-self: center;
    padding-left: 30px;
    flex: 1;
    text-align: left;
  }

  .sing-header .meta span {
    margin-right: 10px;
  }

  .meta .author img {
    height: 30px;
    width: 30px;
    border-radius: 50%;
    display: inline;
    margin: -5px 5px 0 0;
  }

  .entry-wraper {
    position: relative;
  }

  .entry-wraper .excerpt {
    color: var(--black-color);
    font-weight: var(--font-bold);
    font-size: 1.345rem;
  }

  .entry-main-content {
    line-height: 1.7;
    font-size: 1.15rem;
    letter-spacing: -0.3px;
    margin-bottom: 4rem;
  }

  .entry-main-content p {
    margin-bottom: 1.5rem;
  }

  blockquote {
    position: relative;
    border-left: 0;
    padding: 0px 30px;
    font-weight: 400;
    margin-bottom: 1.5rem;
    font-style: italic;
  }

  blockquote::before {
    content: "";
    top: 0px;
    height: 100%;
    left: 0;
    width: 4px;
    position: absolute;
    background: var(--black-color);
  }

  blockquote p:last-child,
  blockquote ul:last-child,
  blockquote ol:last-child {
    margin-bottom: 0;
  }

  /*Social share icons*/
  .entry-left-col {
    position: absolute;
    left: -20%;
    height: 200vh;
    z-index: 2;
    top: 3rem;
    bottom: 0;
  }

  .social-sticky {
    position: -webkit-sticky;
    position: sticky;
    top: 70px;
  }

  .social-sticky a {
    color: var(--grey-color);
    border-radius: 50%;
    border: 1px solid var(--border-color-primary);
    width: 30px;
    height: 30px;
    text-align: center;
    line-height: 30px;
    margin-bottom: 0.5rem;
    font-size: 13px;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  .social-sticky a:hover {
    color: var(--black-color) !important;
    border-color: var(--black-color);
  }

  .dropcap p:first-child:first-letter {
    font-size: 4em;
    float: left;
    margin-top: 0.15em;
    margin-right: 0.15em;
    line-height: 1;
  }

  .dropcap blockquote p:first-child:first-letter {
    font-size: inherit;
    margin: 0;
    line-height: inherit;
    float: none;
  }

  /*single tags*/
  .entry-bottom {
    margin: 0 0 2rem 0;
    font-size: 1.125em;
  }

  .tags-wrap {
    margin: 1.5rem 0;
  }

  .tags-wrap a {
    background: var(--background-color-secondary);
    /* border: 1px solid var(--border-color-primary); */
    border-radius: 6px;
    font-size: 0.875rem;
    padding: 6px 14px;
    margin-right: 3px;
  }

  /*Author box*/
  .entry-main-content .box.box-author a {
    color: rgba(0, 0, 0, 0.84) !important;
  }

  .post-author {
    overflow: hidden;
    padding: 50px;
  }

  .author-img {
    margin-right: 30px;
    position: relative;
  }

  .author-img > img {
    max-width: 120px;
    border: 3px solid #fff;
    border-radius: 100%;
  }

  .author-content {
    vertical-align: middle;
  }

  .post-author .top-author {
    -webkit-order: 0;
    -ms-flex-order: 0;
    order: 0;
    -webkit-flex: 1 1 auto;
    -ms-flex: 1 1 auto;
    flex: 1 1 auto;
    -webkit-align-self: stretch;
    -ms-flex-item-align: stretch;
    align-self: stretch;
  }

  .author-content h5 {
    font-size: 1.1rem;
    font-weight: var(--font-black);
    padding: 0px 0 10px;
    display: block;
    margin: 0;
  }

  .author-content p {
    margin: auto;
    color: #555;
  }

  .post-author .content-social-author {
    padding-top: 15px;
  }

  .author-content .author-social {
    padding-right: 15px;
    font-size: 16px;
  }

  /*Related posts*/
  .related-posts h3 {
    text-align: center;
  }

  /*PAGEs*/
  /*contact*/
  .input-group {
    margin-bottom: 1rem;
  }

  input:focus,
  textarea:focus,
  select:focus {
    border-color: var(--border-color-hover);
    outline: none;
  }

  input {
    -webkit-appearance: none;
    appearance: none;
    border-radius: 0px;
    height: 46px;
    font-size: 14px;
    padding: 7px 15px;
    background: white;
    border: 1px solid var(--border-color-button);
    border-radius: 6px;
    -webkit-transition: 140ms;
    -o-transition: 140ms;
    transition: 140ms;
    width: 100%;
  }

  textarea,
  button,
  select {
    -webkit-appearance: none;
    appearance: none;
    border-radius: 0px;
    font-size: 14px;
    padding: 7px 15px;
    background: white;
    border: 1px solid #ebebeb;
    -webkit-transition: 140ms;
    -o-transition: 140ms;
    transition: 140ms;
    width: 100%;
  }

  textarea {
    border: 1px solid var(--border-color-button);
    border-radius: 6px;
  }

  button,
  html input[type="button"],
  input[type="reset"],
  input[type="submit"] {
    color: #fff;
    border-style: solid;
    padding: 0 20px;
    border-radius: 6px;
    cursor: pointer;
    width: unset;
  }

  button:hover,
  input[type="button"]:hover,
  input[type="reset"]:hover,
  input[type="submit"]:hover {
    border-color: #323435 !important;
    background-color: #323435 !important;
  }

  button.is-black:hover {
    border-color: #323435 !important;
    background-color: whitesmoke !important;
  }

  /*404*/
  .page-404 .entry-wraper {
    min-height: 500px;
  }

  .page-404 .entry-wraper h1 {
    font-size: 8em;
  }

  .page-404 .search-form {
    max-width: 400px;
    margin: 0 auto;
    line-height: 40px;
    padding-left: 15px;
  }

  /*Gallery*/
  .gallery figcaption {
    display: none;
  }

  .gallery-item {
    position: relative;
  }

  .gallery-item::after {
    content: "\e80e";
    position: absolute;
    z-index: 1;
    top: 0.5rem;
    right: 1rem;
    font-family: "fontello";
    color: #fff;
    font-size: 1.5rem;
    opacity: 0;
  }

  .gallery-item:hover::after {
    opacity: 1;
    transition-duration: 0.4s;
  }

  /*Elements*/
  ol,
  ul,
  dl {
    margin-top: 0;
    margin-bottom: 1.5rem;
  }

  .entry-main-content dd,
  .single-comment dd {
    margin: 0 0 1.65em;
  }

  .entry-main-content ul {
    list-style: disc;
    padding-left: 1rem;
  }

  .entry-main-content ul li {
    list-style: disc;
  }

  ul ul,
  ol ol {
    margin-left: 0.5rem;
  }

  ol {
    float: none;
    list-style: decimal inside;
    margin-left: 1.5rem;
  }

  ol li {
    list-style: decimal;
    width: 100%;
  }

  table {
    width: 100%;
    margin-bottom: 1.5rem;
    color: #212529;
    border-collapse: collapse;
  }

  table thead th {
    vertical-align: bottom;
    border-bottom: 2px solid #dee2e6;
    border-color: rgba(0, 0, 0, 0.06);
  }

  table td,
  .table th {
    padding: 0.75rem;
    vertical-align: top;
    border-top: 1px solid #dee2e6;
    border-color: rgba(0, 0, 0, 0.06);
  }

  pre {
    border: 1px solid #d1d1d1;
    font-size: 1em;
    line-height: 1.8;
    margin: 0 0 1.75em;
    max-width: 100%;
    overflow: auto;
    padding: 1.75em;
    white-space: pre;
    white-space: pre-wrap;
    word-wrap: break-word;
  }

  /*OTHER*/
  button.owl-prev:hover,
  button.owl-next:hover {
    background: none !important;
  }

  /*CONTENT IMAGE SIZING*/
  .ih-512 {
    height: 4.75rem;
  }

  .ih-512-md,
  .ih-512-lg {
    height: 18.1rem;
  }

  .ih-700 {
    height: 7.6rem;
  }

  .ih-700-lg,
  .ih-700-xl {
    height: 10.25rem;
  }

  @media (min-width: 360px) {
    .ih-512 {
      height: 6.7rem;
    }

    .ih-512-md {
      height: 21.6rem;
    }

    .ih-512-lg {
      height: 23.8rem;
    }

    .ih-700 {
      height: 8.6rem;
    }

    .ih-700-lg,
    .ih-700-xl {
      height: 13.4rem;
    }
  }

  @media (min-width: 768px) {
    .ih-512 {
      height: 3.75rem;
    }

    .ih-512-md {
      height: 4.3rem;
    }

    .ih-512-lg {
      height: 7.5rem;
    }

    .ih-700 {
      height: 5.1rem;
    }

    .ih-700-lg {
      height: 8.4rem;
    }

    .ih-700-xl {
      height: 24.3rem;
    }
  }

  @media (min-width: 992px) {
    .ih-512 {
      height: 5.6rem;
    }

    .ih-512-md {
      height: 6.4rem;
    }

    .ih-512-lg {
      height: 10.6rem;
    }

    .ih-700 {
      height: 7.6rem;
    }

    .ih-700-lg {
      height: 11.6rem;
    }

    .ih-700-xl {
      height: 32.8rem;
    }
  }

  @media (min-width: 1200px) {
    .ih-512 {
      height: 7rem;
    }

    .ih-512-md {
      height: 8rem;
    }

    .ih-512-lg {
      height: 12.9rem;
    }

    .ih-700 {
      height: 9.5rem;
    }

    .ih-700-lg {
      height: 14rem;
    }

    .ih-700-xl {
      height: 39rem;
    }
  }
`;
