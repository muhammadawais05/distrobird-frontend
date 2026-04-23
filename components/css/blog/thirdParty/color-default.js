import css from "styled-jsx/css";

export default css.global`
  /* ==== Variable Declarations ==== */
  :root {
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

  a {
    color: var(--black-color);
    transition: var(--hover-transition);
  }

  a:hover,
  a:active,
  a:focus {
    color: rgba(0, 0, 0, 0.84);
    cursor: pointer;
  }

  .text-copyright,
  .read-more:hover,
  .text-light,
  .text-light .meta,
  .text-light a {
    color: #fff !important;
  }

  .archive .white .social-search a,
  .archive .white .social-search a:hover {
    color: #000 !important;
  }

  .excerpt,
  .search-popup input.search_field {
    color: #777;
  }

  .meta,
  .meta a {
    color: #535353;
  }

  /*MAIN COLOR #03a87c, #1a1a1a*/

  /*Color*/
  a:hover,
  a:active,
  a:focus {
    color: var(--link-color-hover) !important;
    fill: var(--link-color-hover) !important;
  }

  .link-green,
  .btn-green {
    color: var(--black-color) !important;
    fill: var(--black-color) !important;
  }

  .entry-main-content a {
    color: var(--primary-color) !important;
    fill: var(--primary-color) !important;
    transition: var(--hover-transition);
  }

  .entry-main-content a:hover {
    color: var(--link-color-hover) !important;
    fill: var(--link-color-hover) !important;
  }

  .mobi-menu .current-menu-item a,
  .mobi-menu.act ul li.open-submenu > a,
  .widget-about i,
  .page-404 h1,
  button.owl-prev:hover i,
  button.owl-next:hover i,
  .copyright a {
    color: #03a87c !important;
    fill: #03a87c !important;
  }

  /*Background*/
  .top-scroll-bar {
    background-color: var(--primary-color) !important;
  }

  .read-more:hover,
  .submit-btn:hover,
  .menu-toggle-icon.act:hover > span::after,
  .menu-toggle-icon.act:hover > span::before,
  button:hover,
  input[type="button"]:hover,
  input[type="reset"]:hover,
  .blue {
    background-color: #323435 !important;
  }

  input[type="submit"] {
    background-color: var(--black-color) !important;
    border-color: var(--black-color) !important;
  }

  .popup-close:hover {
    background-color: #1a1a1a;
  }

  .has-color-bg::after {
    background: #ff97fe;
  }

  .has-color-bg.color-1::after {
    background: #ff97fe;
  }

  .has-color-bg.color-2::after {
    background: #97f4ff;
  }

  .has-color-bg.color-3::after {
    background: #afff97;
  }

  .has-color-bg.color-4::after {
    background: #ffca97;
  }

  /*Border*/
  .btn-green {
    border-color: var(--border-color-button);
    transition: all 140ms ease-in-out 0s;
  }

  .btn-green:hover {
    border-color: var(--black-color);
    color: var(--black-color) !important;
    fill: var(--black-color) !important;
  }

  .btn:focus,
  .btn.focus {
    outline: 0;
    border-color: var(--black-color);
    box-shadow: 0 0 0 0.1rem rgba(66, 72, 82, 0.25);
  }

  .content-widget .readme:hover,
  .form-control:focus {
    border-color: var(--black-color);
  }

  .btn-outline-dark {
    border-color: var(--border-color-button);
    background: var(--white-color);
    text-transform: uppercase;
    transition: all 140ms ease-in-out 0s;
  }

  .btn-outline-dark:hover {
    border-color: var(--black-color);
    background: var(--white-color) !important;
    color: var(--black-color);
  }

  .btn-outline-dark:not(:disabled):not(.disabled):active,
  .btn-outline-dark:not(:disabled):not(.disabled).active,
  .show > .btn-outline-dark.dropdown-toggle {
    background-color: var(--white-color);
    color: var(--black-color);
    box-shadow: 0 0 0 0.1rem rgba(66, 72, 82, 0.25) !important;
  }

  /*footer*/
  .dark {
    background: #000;
  }

  .dark button {
    border: 1px solid rgba(255, 255, 255, 0.5);
  }

  .entry-main-content a.btn.white {
    color: var(--white-color) !important;
  }
`;
