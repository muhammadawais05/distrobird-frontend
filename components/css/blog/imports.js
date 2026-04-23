import css from "styled-jsx/css";

export default css.global`
  body .section-wrapper {
    padding: 0 1rem;
  }

  body .content-wrapper {
    width: 100%;
    max-width: 1140px;
    margin: 0 auto;
    padding-left: 1rem;
    padding-right: 1rem;
  }

  .page-loader-wrapper {
    height: calc(100vh - 2rem);
  }

  .page-loader {
    width: 2rem;
    height: 2rem;
  }

  .input-group div {
    width: 100%;
  }

  .has-spinner {
    position: relative;
    width: 100%;
  }

  .has-spinner .input-text {
    padding-right: 2.2rem !important;
  }

  .has-spinner .lds-ring {
    position: absolute;
    right: 1rem;
    top: 0.75rem;
    width: 16px;
    height: 16px;
    margin-left: 4px;
  }

  .has-spinner .lds-ring div {
    width: 16px;
    height: 16px;
    margin: 3px;
  }

  /* ==== Input Error State Styles ==== */
  .input-text.has-error,
  .input-text.has-error:focus,
  .input-text.has-error:active {
    border-color: var(--accent-color-two);
  }

  .error-text {
    color: var(--accent-color-two);
    background: #ffeded;
    padding: 0.5rem 0.625rem;
    font-size: 0.8rem;
    margin-bottom: 0 !important;
    margin-top: 0.4rem;
    width: 100%;
  }

  .warning-text {
    color: #985804;
    background: #ffedd1;
    padding: 0.5rem 0.625rem;
    font-size: 0.7rem;
    margin-bottom: 0 !important;
  }

  .error-toast {
    color: var(--accent-color-two);
    background: #ffeded;
    padding: 0.75rem;
    border-radius: 0.25rem;
    margin-bottom: 0.5rem;
    width: 100%;
  }

  /* ==== Navigation Styles ==== */
  .header-section {
    padding: 0;
    box-shadow: none;
  }

  .header-section .mobile-navbar {
    display: flex;
    flex-direction: column;
  }

  .header-section .default-navbar {
    display: none;
  }

  .mobile-navbar .navbar-top {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 0 1rem;
    height: 4rem;
    border-bottom: 0.1rem solid var(--border-color-primary);
  }

  .mobile-navbar .navbar-top .company-logo {
    height: 1.2rem;
  }

  .mobile-navbar .navbar-top .navbar-hamburger {
    margin-right: -1.2rem;
  }

  .mobile-navbar .navbar-top .navbar-menu-toggle {
    display: none;
  }

  .mobile-navbar .navbar-top .navbar-menu-toggle-label {
    display: flex;
    align-items: center;
    justify-content: center;
    margin-bottom: 0 !important;
  }

  .mobile-navbar .navbar-top .navbar-hamburger-icon {
    -webkit-transform: rotate(0) scale(0.4);
    -ms-transform: rotate(0) scale(0.4);
    transform: rotate(0) scale(0.4);
    transition-duration: 0.2s;
    transition-property: -webkit-transform;
    transition-property: transform;
    transition-property: transform, -webkit-transform;
    transition-timing-function: ease-out;
  }

  .mobile-navbar #navbar-menu-toggle:checked ~ .navbar-menu-toggle-label .navbar-hamburger-icon {
    -webkit-transform: rotate(45deg) scale(0.4);
    -ms-transform: rotate(45deg) scale(0.4);
    transform: rotate(45deg) scale(0.4);
  }

  .mobile-navbar .navbar-top .navbar-hamburger-icon-line {
    background-color: var(--black-color);
    display: block;
    height: 0.3rem;
    margin-bottom: 0.8rem;
    margin-left: auto;
    margin-right: auto;
    transition-duration: 0.2s, 0.2s;
    transition-property: width, -webkit-transform;
    transition-property: width, transform;
    transition-property: width, transform, -webkit-transform;
    transition-timing-function: ease-out, ease-out;
    width: 3.4rem;
  }

  .mobile-navbar #navbar-menu-toggle:checked ~ .navbar-menu-toggle-label .navbar-hamburger-icon-line:nth-child(1),
  .mobile-navbar #navbar-menu-toggle:checked ~ .navbar-hamburger-icon .navbar-hamburger-icon-line:nth-child(3) {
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
    transform: translateY(-22px) rotate(90deg);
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
    top: 4rem;
    left: 0;
    transition: all 200ms;
    opacity: 0;
    visibility: hidden;
    width: 100%;
    z-index: 11;
  }

  .mobile-navbar #navbar-menu-toggle:checked ~ .navbar-bottom {
    height: calc(100vh - 4rem);
    max-height: calc(100vh - 4rem);
    pointer-events: all;
    opacity: 1;
    visibility: visible;
  }

  .mobile-navbar .navbar-bottom .navlist {
    display: flex;
    flex-direction: column;
    padding-top: 0.2rem;
    margin: 0;
  }

  .mobile-navbar .navlist .navlist-item {
    display: flex;
    flex-direction: column;
    text-align: left;
  }

  .mobile-navbar .navlist .navlist-submenu-trigger,
  .mobile-navbar .navlist .navlist-link {
    padding: 1rem;
  }

  .mobile-navbar .navlist .navlist-item.cta-group {
    border-top: 0.1rem solid var(--border-color-primary);
    flex-direction: row;
    align-items: center;
    justify-content: space-between;
    padding: 1.6rem 0;
    margin: 0 1rem;
  }

  .mobile-navbar .navlist .navlist-item.cta-group .navlist-link {
    padding: 0;
  }

  .mobile-navbar .navlist .navlist-submenu-trigger,
  .mobile-navbar .navlist .navlist-link,
  .mobile-navbar .navlist .navlist-link:visited {
    color: var(--black-color);
    font-size: 1.1rem;
  }

  .mobile-navbar .navbar-bottom .navlist .navlist-submenu-trigger {
    display: flex;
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
    font-size: 1rem;
    margin-top: 0.12rem;
    transition: all 164ms ease-in-out 0s;
    content: "\f078";
  }

  .mobile-navbar .navlist .navlist-submenu-trigger.is-opened::after {
    -moz-transform: rotate(180deg);
    -webkit-transform: rotate(180deg);
    -o-transform: rotate(180deg);
    -ms-transform: rotate(180deg);
    transform: rotate(180deg);
  }

  .mobile-navbar .navlist .navlist-submenu {
    background-color: var(--background-color-primary);
    margin: 0;
  }

  .mobile-navbar .navlist .navlist-submenu-item {
    padding: 1rem 1rem 1rem 0;
    text-align: left;
  }

  /* ==== Sign Up CTA Section Styles ==== */
  .sign-up-cta-section .content-wrapper {
    margin: 2.4rem auto 4.5rem;
    padding: 2.5rem 0;
    background-color: var(--background-color-dark);
    color: var(--white-color);
    border-radius: 0.375rem;
    text-align: left;
    display: grid;
    grid-template-columns: 2.5rem 1fr 2.5rem;
    grid-template-areas:
      ". cta-desc ."
      ". cta-btn-wrapper .";
  }

  .content-widget .sign-up-cta-section .content-wrapper {
    margin-bottom: 2.25rem;
  }

  .sign-up-cta-section .cta-desc {
    grid-area: cta-desc;
  }

  .sign-up-cta-section .cta-desc .cta-desc-heading {
    font-size: 1.5rem;
    font-weight: var(--font-bold);
    margin-bottom: 1.6rem;
  }

  .content-widget .sign-up-cta-section .cta-desc .cta-desc-heading {
    font-size: 1.8rem;
    margin-bottom: 1rem;
    color: var(--black-color);
  }

  .sign-up-cta-section .cta-desc .cta-desc-text {
    font-size: 1rem;
    margin-bottom: 0.5rem;
  }

  .content-widget .sign-up-cta-section .cta-desc .cta-desc-text,
  .content-widget .sign-up-cta-section .cta-info {
    color: var(--grey-color);
  }

  .sign-up-cta-section .cta-btn-wrapper {
    grid-area: cta-btn-wrapper;
    margin-top: 1.6rem;
    display: flex;
    flex-direction: column;
  }

  .sign-up-cta-section .cta-btn-wrapper .cta-btn {
    margin-bottom: 0.5rem;
    padding-top: 10px;
    padding: 10px;
  }

  .sign-up-cta-section .cta-btn-wrapper .cta-btn i {
    transform: translateX(0);
    transition: all 0.3s linear;
  }

  .sign-up-cta-section .cta-btn-wrapper:hover .cta-btn i {
    transform: translateX(6px);
  }

  .sign-up-cta-section .cta-btn-wrapper .cta-btn {
    margin-bottom: 0.5rem;
    padding-top: 10px;
    padding: 10px;
  }

  /* ==== Footer Section Styles ==== */
  .footer-section .content-wrapper .footer-top {
    display: grid;
    grid-gap: 0.25rem;
    grid-template-columns: repeat(2, 6fr);
    margin: 0 -0.775rem 3rem;
  }

  .footer-section .footer-top .footer-link-wrapper {
    padding: 0 0.775rem;
  }

  .footer-section .footer-top .footer-link-group {
    list-style: none;
    margin-bottom: 0;
  }

  .footer-section .footer-top .footer-link-group + .footer-link-group {
    margin-top: 1rem;
  }

  .footer-section .footer-top .footer-link-item.head {
    font-size: 1rem;
    font-weight: var(--font-bold);
    padding-bottom: 0.75rem;
    margin-bottom: 0.375rem;
    border-bottom: 0.1rem solid var(--black-color);
  }

  .footer-section .footer-top .footer-link-item {
    padding-top: 0.75rem;
    font-size: 0.875rem;
  }

  .footer-section .footer-top .footer-link-item a,
  .footer-section .footer-top .footer-link-item:visited {
    color: var(--black-color);
  }

  .footer-section .footer-top .footer-link-item a:hover {
    color: var(--grey-color);
  }

  .footer-section .footer-bottom {
    display: flex;
    flex-direction: column;
    align-items: center;
    border-top: 1px solid var(--black-color);
    padding: 1rem 0;
  }

  .footer-section .footer-bottom .copyright-clause {
    margin-bottom: 0;
    font-size: 0.875rem;
  }

  .footer-section .footer-bottom .social-icon-wrapper {
    margin-top: 1rem;
    margin-bottom: 1rem;
  }

  .footer-section .footer-bottom .social-icon svg {
    width: 1.5rem;
    height: 1.5rem;
  }

  .footer-section .footer-bottom .social-icon:not(:first-child) {
    margin-left: 1rem;
  }

  .footer-section.section-wrapper {
    padding-top: 3rem;
    background: #f5f5f5;
  }

  @media screen and (min-width: 768px) {
    body .section-wrapper {
      padding: 0 2.4rem;
    }
  }

  @media screen and (min-width: 1024px) {
    body .section-wrapper {
      padding: 0 5rem;
    }

    .header-section {
      position: sticky;
      top: 0;
      background-color: var(--white-color);
      z-index: 10;
      padding: 0;
      box-shadow: unset;
      color: var(--black-color);
    }

    .header-section .default-navbar {
      display: flex;
      flex-direction: column;
    }

    .default-navbar .navbar-top {
      margin: 0 5rem;
      transition: all 164ms ease-in-out 0s;
    }

    .default-navbar .navbar-bottom {
      display: none;
    }

    .default-navbar .navbar-top .content-wrapper {
      height: 5.5rem;
      padding-top: 0.2rem;
      display: flex;
      align-items: center;
      justify-content: center;
      border-bottom: 0.1rem solid var(--border-color-primary);
    }

    .default-navbar .navbar-bottom {
      padding: 0 5rem;
      position: sticky;
      top: 0;
      z-index: 100;
      background-color: var(--white-color);
    }

    .default-navbar .navbar-bottom .navlist {
      display: flex;
      align-items: center;
      margin-bottom: 0;
      list-style: none;
      height: 4.3rem;
      color: var(--black-color);
      letter-spacing: 0.3px;
    }

    .default-navbar .navbar-bottom .navlist .navlist-item {
      padding: 1.6rem 4rem 1.6rem 0;
      cursor: pointer;
      font-size: 0.875rem;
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

    .default-navbar .navbar-bottom .navlist-item .dropdown-trigger::after {
      display: inline-block;
      font-style: normal;
      font-variant: normal;
      text-rendering: auto;
      -webkit-font-smoothing: antialiased;
      font-family: "Font Awesome 5 Free";
      font-weight: 900;
      font-size: 0.7rem;
      transition: all 164ms ease-in-out 0s;
      content: "\f078";
    }

    .default-navbar .navbar-bottom .dropdown-trigger i,
    .dropdown-trigger::after {
      margin-left: 0.4rem;
      font-size: 1rem;
    }

    .default-navbar .navbar-bottom .navlist-item:hover .dropdown-trigger::after {
      -moz-transform: rotate(180deg);
      -webkit-transform: rotate(180deg);
      -o-transform: rotate(180deg);
      -ms-transform: rotate(180deg);
      transform: rotate(180deg);
    }

    .default-navbar .navbar-bottom .navlist-item .dropdown-menu {
      visibility: hidden;
      opacity: 0;
      transform: translate3d(0px, -3px, 0px) scale3d(1, 1, 1) rotateX(0deg) rotateY(0deg) rotateZ(0deg) skew(0deg, 0deg);
      display: block;
      cursor: default;
      padding: 0 5rem;
      margin-top: 0.1rem;
      width: 100%;
      background-color: var(--white-color);
      color: var(--black-color);
      transition: all 240ms ease-in-out 0.1s;
      border: none;
      border-radius: unset;
      box-shadow: 0px 16px 32px rgba(27, 32, 39, 0.08);
    }

    .default-navbar .navbar-bottom .navlist-item:hover .dropdown-menu {
      z-index: 100;
      visibility: visible;
      opacity: 1;
      transform: translate3d(0px, 0px, 0px) scale3d(1, 1, 1) rotateX(0deg) rotateY(0deg) rotateZ(0deg) skew(0deg, 0deg);
    }

    .default-navbar .navbar-bottom .navlist .nav-list-items-right {
      display: flex;
      align-items: center;
    }

    .default-navbar .navbar-bottom {
      padding: 0 3rem;
      position: sticky;
      top: 0;
      z-index: 100;
      background-color: var(--white-color);
    }

    .default-navbar .navbar-bottom .navlist {
      display: flex;
      align-items: center;
      justify-content: space-between;
    }

    .default-navbar .navbar-bottom .navlist .navlist-item {
      padding: 2.4rem 0rem 2.4rem 0;
      margin-right: 3.4rem;
      cursor: pointer;
    }

    .default-navbar .navbar-bottom .navlist .navlist-item {
      padding: 2.4rem 0rem 2.4rem 0;
      margin-right: 3rem;
      cursor: pointer;
      font-size: 15px;
      font-weight: 600;
    }

    .default-navbar .navbar-bottom .navlist .navlist-group .navlist .navlist-item-btn-link-container {
      margin-right: 0rem;
    }

    .default-navbar .navbar-bottom .navlist .nav-list-items-right {
      display: flex;
      align-items: center;
    }

    .default-navbar section.is-outlined.dropdown-trigger {
      display: flex;
      align-items: center;
    }

    .default-navbar .navbar-bottom .navlist .navlist-item .logo-link,
    .mobile-navbar .navbar-top .logo-link {
      display: flex;
      align-items: center;
    }

    .default-navbar .navbar-bottom .navlist .navlist-item .logo-link span,
    .mobile-navbar .navbar-top .logo-link span {
      margin-left: 0.8rem;
      display: flex;
      align-items: center;
    }

    .default-navbar .navbar-bottom .navlist .navlist-item .logo-link span img,
    .mobile-navbar .navbar-top .logo-link span img {
      width: 90px;
      min-width: 90px;
    }

    .default-navbar .navbar-bottom .dropdown-menu .menu-details-backdrop {
      position: absolute;
      top: 0;
      left: 0;
      width: 33.5%;
      height: calc(100% - 5.5rem);
      z-index: -2;
      background: var(--background-color-grey);
    }

    .default-navbar .navbar-bottom .navlist-item .dropdown-menu-content {
      display: flex;
      align-items: flex-start;
      flex-wrap: wrap;
      z-index: 2;
      width: 100%;
      max-width: 1140px;
      margin: 3.2rem auto 0;
      position: relative;
    }

    .default-navbar .navlist-item .dropdown-menu-content .menu-details {
      grid-area: menu-details;
      display: flex;
      flex-direction: column;
      justify-content: center;
    }

    .default-navbar .navlist-item .dropdown-menu-content .menu-heading {
      font-size: 1.5rem;
      margin-bottom: 0.2rem;
      font-weight: var(--font-regular);
      font-weight: normal;
    }

    .default-navbar .navlist-item .dropdown-menu-content .menu-desc {
      font-size: 1.15rem;
      color: var(--grey-color);
      letter-spacing: 0;
    }

    .default-navbar .navlist-item .menu-desc a {
      font-size: 0.9rem;
      margin-top: 0.8rem;
      color: var(--primary-color);
    }

    .default-navbar .navlist-item .dropdown-menu-content .menu-links {
      grid-area: menu-links;
      display: flex;
    }

    .default-navbar .navlist-item .dropdown-menu-content .menu-link-list {
      margin-right: 4.4rem;
      list-style: none;
      font-size: 0.875rem;
      margin-left: 0;
    }

    .default-navbar .navlist-item .dropdown-menu-content .menu-link-item {
      padding: 0.4rem 0 0.6rem;
    }

    .default-navbar .navlist-item .dropdown-menu-content .menu-link-item.head {
      padding: 0 0 0.8rem;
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

    .default-navbar .dropdown-menu-content .customer-story-heading {
      font-size: 0.875rem;
      margin-bottom: 0;
    }

    .default-navbar .dropdown-menu-content .customer-story-video {
      height: 8.6rem;
      width: 15.2rem;
      margin-top: 0.8rem;
    }

    .default-navbar .navlist-item .dropdown-menu-content .menu-cta-wrapper {
      grid-area: menu-cta-wrapper;
      height: 5.5rem;
      display: flex;
      justify-content: space-between;
      align-items: center;
    }

    .default-navbar .navlist-item .dropdown-menu-content .cta-info {
      margin-bottom: 0;
      font-size: 0.875rem;
      font-weight: var(--font-bold);
    }

    .default-navbar .button.is-dark {
      background-color: #363636;
      border: 1px solid transparent;
      color: whitesmoke;
    }

    .default-navbar .button.is-outlined {
      background-color: transparent;
      border: 1px solid #c2ced9;
      color: #363636;
    }

    .default-navbar .button {
      font-weight: var(--font-regular);
      color: var(--black-color);
      font-size: 13px;
      padding: 8px 1.2rem;
      border-radius: 5px;
      text-transform: uppercase;
      white-space: nowrap;
    }

    .default-navbar .button.is-dark:hover,
    .button.is-dark.is-hovered {
      background-color: #2f2f2f;
      border-color: transparent;
      color: whitesmoke !important;
    }

    .default-navbar .button.is-outlined:hover,
    .button.is-outlined:focus {
      border: 1px solid #1b2027;
      color: #1b2027 !important;
    }

    .default-navbar .content-wrapper {
      padding-left: 0;
      padding-right: 0;
    }

    .default-navbar .navbar-bottom .navlist .navlist-item .logo-link,
    .mobile-navbar .navbar-top .logo-link {
      display: flex;
      align-items: center;
    }

    .default-navbar .nav-list-items-center {
      display: flex;
    }

    .default-navbar .navbar-bottom .navlist-item .dropdown-menu-content .dropdown-menu-link-tabs-container {
      width: 38%;
      padding-right: 56px;
    }

    .default-navbar .navbar-bottom .navlist-item .dropdown-menu-content .dropdown-menu-link-tabs-container.extended {
      width: 62%;
      padding-left: 56px;
      padding-right: 0;
      position: relative;
    }
    .default-navbar .navbar-bottom .navlist-item .dropdown-menu-content .dropdown-menu-link-tabs-container-inner {
      display: grid;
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
      height: 100%;
      background-color: #e67e22;
    }

    .default-navbar .navbar-bottom .navlist-item .dropdown-menu-link-title {
      text-transform: capitalize;
      font-size: 15px;
      font-weight: var(--font-bold);
      margin-bottom: 8px;
      color: #000515;
    }

    .default-navbar .navbar-bottom .navlist-item .dropdown-menu-link-box.dark .dropdown-menu-link-title {
      color: #fff;
      font-size: 15px;
    }

    .default-navbar .navbar-bottom .navlist-item .dropdown-menu-link-box span {
      font-size: 13px;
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
      transform: translateY(0);
      transition: transform 0.3s linear;
    }

    .default-navbar .navlist-dropdown .dropdown-menu-link-box:hover {
      transform: translateY(-0.6rem);
    }

    .default-navbar .navlist-dropdown .dropdown-menu-link-box {
      padding: 24px 32px;
      display: block;
      margin: 1.6rem 0;
      border-radius: 6px;
      background-color: #f5f5f5;
      transform: translateY(0);
      transition: transform 0.3s linear;
    }

    .default-navbar .navlist-dropdown .dropdown-menu-link-content {
      display: block;
      margin-bottom: -72px;
    }

    .default-navbar .navlist-dropdown .dropdown-menu-link-box.dark {
      background-color: #000515;
      margin-top: 0;
    }

    .default-navbar .navbar-bottom .navlist-item .dropdown-menu-link-content-title {
      text-transform: capitalize;
      font-size: 15px;
      font-weight: var(--font-bold);
      margin-bottom: 8px;
      color: #000515;
    }

    .default-navbar .navbar-bottom .navlist-item .dropdown-close {
      position: absolute;
      right: 0;
      cursor: pointer;
      z-index: 22;
      transform: translate(-9px, -29px);
    }

    .default-navbar .navbar-bottom .navlist-item .dropdown-close img {
      width: 24px;
      cursor: pointer;
    }

    .default-navbar .navbar-bottom .navlist-item .dropdown-menu-link-content p {
      font-size: 13px;
      font-weight: var(--font-regular);
      color: #000515;
    }

    .default-navbar .navlist-dropdown .dropdown-menu-content-heading {
      text-transform: uppercase;
      font-size: 15px;
      font-weight: var(--font-bold);
      margin-bottom: 2rem;
      color: #000515;
      display: inline-block;
    }

    .default-navbar .navlist-dropdown .dropdown-close {
      text-transform: uppercase;
      font-size: 1.4rem;
      font-weight: var(--font-bold);
      margin-bottom: 3.2rem;
    }

    /* styling for scroll effect */

    .sign-up-cta-section .content-wrapper {
      margin: 4rem auto 7.87rem;
      padding: 5rem 0;
      display: grid;
      text-align: left;
      grid-gap: 0.25rem;
      grid-template-columns: 1fr 6fr 1fr 3fr 1fr;
      grid-template-areas: ". cta-desc . cta-btn-wrapper .";
    }

    .content-widget .sign-up-cta-section .content-wrapper {
      margin-top: 2.25rem;
    }

    .sign-up-cta-section .cta-desc .cta-desc-text {
      margin-right: 2.4rem;
    }

    .sign-up-cta-section .cta-btn-wrapper .cta-info {
      font-size: 0.875rem;
    }

    .footer-section .content-wrapper .footer-top {
      grid-template-columns: repeat(4, 3fr);
    }

    .footer-section .footer-bottom {
      display: flex;
      flex-direction: row;
      justify-content: space-between;
      border-top: 0.1rem solid var(--black-color);
      padding: 1rem 0;
    }

    .footer-section .footer-bottom .social-icon-wrapper {
      margin-top: 0;
      margin-bottom: 0;
    }

    .footer-section .footer-bottom .social-icon path {
      transition: all 140ms ease-in-out 0s;
    }

    .footer-section .footer-bottom .social-icon:hover path {
      fill: var(--grey-color);
    }
    .footer-section.section-wrapper {
      padding-top: 5rem;
    }
  }

  @media only screen and (min-width: 1164px) {
    .header-section .default-navbar {
      display: flex;
      flex-direction: column;
      padding-top: 2rem;
      transition: padding 0.3s ease-in-out;
      /* border-bottom: 0.1rem solid var(--border-color-primary); */
    }

    .header-section .default-navbar.resize {
      padding-top: 0rem;
      border-bottom: 0.1rem solid var(--border-color-primary);
    }

    .header-section .mobile-navbar {
      display: none;
    }

    .default-navbar .navbar-bottom {
      display: flex;
    }
  }

  @media screen and (min-width: 1360px) {
    .default-navbar .navbar-bottom {
      padding: 0 8rem;
    }

    .default-navbar .content-wrapper {
      width: 100%;
      max-width: 1140px;
      margin: 0 auto;
      padding-left: 1rem;
      padding-right: 1rem;
    }
  }
`;
