import css from "styled-jsx/css";

export default css.global`
  /*
* Prefixed by https://autoprefixer.github.io
* PostCSS: v8.3.6,
* Autoprefixer: v10.3.1
* Browsers: last 4 version
*/

  /* ==== Global Menu Styles ==== */
  .dropdown {
    position: relative;
  }

  .dropdown.full-width {
    width: 100%;
  }

  .dark-mode .dropdown-menu {
    background-color: #1b2127;
    border-color: #1b2127;
  }

  .dropdown-menu {
    display: none;
    top: 112%;
    background-color: var(--neutral-color);
    padding-bottom: 0;
    padding-top: 0;
    border: 0.1rem solid var(--border-color-primary);
    border-radius: 0.4rem;
    -webkit-box-shadow: 1px 1px 6px 1px rgba(98, 103, 109, 0.1);
    box-shadow: 1px 1px 6px 1px rgba(98, 103, 109, 0.1);
  }

  .dropdown-item-link {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    height: 4rem;
    padding-right: 0.8rem;
    padding-left: 0.8rem;
    color: #000515;
  }

  .dropdown-item-link:hover {
    background: #f5f5f5;
  }

  .dropdown.is-up .dropdown-menu {
    bottom: 4rem;
    padding-bottom: 0;
  }

  .dropdown-menu.is-opened {
    display: block;
    z-index: 333;
  }

  .dropdown-menu .dropdown-menu-body {
    overflow-y: auto;
    max-height: 31rem;
    overflow-x: hidden;
    margin: 0;
    position: relative;
  }

  .dropdown-menu .dropdown-menu-body .dropdown-item.btns {
    position: sticky;
    bottom: 0;
    padding-bottom: 0.8rem;
  }

  .dropdown-menu .dropdown-menu-body .dropdown-item.spaced {
    padding: 4px 6px;
  }

  .dropdown-menu .dropdown-menu-body.dispositon {
    max-height: 200px;
  }

  .dropdown-menu.disposition .dropdown-menu-body {
    height: 19.5rem;
    overflow: auto;
  }

  .dropdown-menu.is-dark {
    border: 0.1rem solid #3e4a57;
    background-color: #293645;
  }

  .dropdown a.disposition-link {
    font-weight: var(--font-bold);
    color: #000515;
  }

  .dropdown-menu.is-dark .dropdown-menu-body::-webkit-scrollbar-track {
    background: transparent;
  }

  .dropdown-menu.is-dark .dropdown-menu-body::-webkit-scrollbar-thumb {
    background: #3e4a57;
  }

  .dropdown .dropdown-menu .dropdown-content.wide {
    min-width: 250px;
    max-height: 300px;
    overflow: auto;
  }

  .dropdown .dropdown-menu .dropdown-content.wide .dropdown-item.centered {
    justify-content: center;
    font-weight: var(--font-bold);
  }

  .dropdown .dropdown-menu .dropdown-content.wide .dropdown-item.sticky {
    position: sticky;
    top: 0;
    background-color: #fff;
    z-index: 33;
  }

  .dropdown .dropdown-menu .dropdown-content.wide .dropdown-header {
    color: rgb(141, 141, 141);
    padding: 0.8rem 1.4rem;
    font-size: 12px;
  }

  .dropdown-trigger {
    cursor: pointer;
  }

  a.dropdown-trigger.inbox {
    height: 40px;
    line-height: 40px;
    color: #000515;
    font-weight: var(--font-bold);
  }

  .button.dropdown-trigger {
    -webkit-box-pack: justify;
    -ms-flex-pack: justify;
    justify-content: space-between;
    padding-right: 2rem;
    padding-left: 2.1rem;
    border-radius: 66px;
  }

  .button.dropdown-trigger.inbox {
    height: 45px;
    /* display: flex; */
    line-height: 42px;
    color: #000515;
    font-weight: var(--font-bold);
  }

  .button.dropdown-trigger .button-icon {
    margin-left: auto;
  }

  .dropdown-trigger .user-avatar {
    margin-right: 0.8rem;
    width: 2rem;
    border-radius: 50%;
  }

  .dropdown-trigger .user-name {
    max-width: 8rem;
    white-space: nowrap;
    overflow: hidden;
    -o-text-overflow: ellipsis;
    text-overflow: ellipsis;
  }

  .dropdown-toggle {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
  }

  .dropdown-content {
    cursor: default;
    -webkit-box-shadow: none;
    box-shadow: none;
  }

  .dropdown-menu.is-dark .dropdown-content {
    background-color: #293645;
    color: var(--neutral-color);
  }

  .dropdown-content-wrapper {
    display: none;
  }

  .dropdown-content-wrapper.is-active {
    display: block;
  }

  .dropdown-item {
    font-size: 1.15rem;
    padding: 0rem 0rem;
    color: var(--text-color-primary);
    position: relative;
    border-bottom: 1px solid #eeeeee52;
  }

  .dropdown-item.has-button {
    padding-top: 0.2rem;
    padding-left: 1rem;
    padding-right: 1rem;
    position: sticky;
    bottom: 0;
    background: #fff;
    border-top: 1px solid var(--border-color-primary);
  }

  .dropdown-item.has-button .button {
    margin-top: 0.8rem;
    height: 3.2rem !important;
  }

  .dropdown-item .dropdown-txt-sub {
    font-size: 1rem;
    font-weight: var(--font-regular);
    padding: 0rem 0.8rem 0.4rem 0.8rem;
    color: #1b2127;
    width: 100%;
  }

  .dropdown-item .dropdown-txt-title {
    font-size: 1.2rem;
    font-weight: var(--font-bold);
    padding: 0.4rem 0.8rem 0 0.8rem;
    width: 100%;
    line-height: 1.2;
  }

  .dropdown .toggle-el {
    display: none;
  }

  .dropdown .toggle-el.active {
    display: block;
  }

  .dial-pad .dropdown-item:not(:last-child),
  .floating-dialer .dropdown-item:not(:last-child) {
    border-bottom: none !important;
    margin-bottom: 2rem;
  }

  .dial-pad .dropdown-menu .dropdown-content .dropdown-item {
    border-bottom: none !important;
    margin-bottom: 0rem;
  }

  .dial-pad .dropdown-item,
  .floating-dialer .dropdown-item {
    border-bottom: none !important;
  }

  .dial-pad .dropdown-item .header-action .dropdown-trigger {
    border-radius: 0 4px 4px 0;
  }

  .dark-mode .dialer-inner-dropdown {
    border: 1px solid #4a4a4a;
  }

  .dropdown-menu.dial-pad.dark-mode .dropdown-item .header-action .dropdown-trigger {
    background: transparent;
    border-color: #32363c;
    border-left: 1px solid #000;
    color: #fff;
  }

  .dropdown-menu.is-dark .dropdown-item {
    color: var(--neutral-color);
    border-bottom: none;
  }

  .dropdown-item.head {
    padding: 1.2rem 1.4rem 1rem;
  }

  .dropdown-item.head .header-text {
    font-size: 1.35rem;
    font-weight: var(--font-bold);
  }

  .dropdown-menu.is-dark .dropdown-item.head {
    color: var(--neutral-color);
    opacity: 0.6;
    font-size: 1rem;
    margin-bottom: 0;
  }

  .dropdown-item.head i {
    margin-right: 0.3rem;
  }

  .dropdown-item.tail {
    margin-top: 0.4rem;
  }

  .dropdown-item.tail {
    padding: 0.8rem;
    border-top: 1px solid #e0e0e0;
  }

  .dropdown-item.tail .button {
    width: 100%;
  }

  .dropdown-item.inline {
    margin-left: 1.4rem;
    width: calc(100% - 1.4rem);
  }

  .dropdown-menu.merge-variables.is-opened .dropdown-item.inline {
    margin-left: 0rem !important;
    width: 100% !important;
  }

  .dropdown-item.input-group {
    padding: 0.8rem;
  }

  .dropdown-item .checkbox-wrapper,
  .dropdown-item .radio {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
  }

  .dropdown-item .checkbox-wrapper {
    height: 4rem;
    padding: 0 0.8rem;
    cursor: pointer;
    cursor: pointer;
  }

  .dropdown-item .checkbox-wrapper:hover {
    background: #f5f5f5;
  }

  .dropdown-item .checkbox-label,
  .dropdown-item .radio-label {
    position: absolute;
    height: 100%;
    display: FLEX;
    -webkit-box-align: CENTER;
    -ms-flex-align: CENTER;
    align-items: CENTER;
    width: 100%;
    padding-left: 1.4rem;
    left: 0;
    top: 0;
  }

  .dropdown-item .radio-label {
    margin-top: -0.2rem;
  }

  .dropdown-item .status-indicator {
    min-width: 1rem;
    min-height: 1rem;
    width: 1rem;
    height: 1rem;
    border-radius: 50%;
    background-color: var(--accent-color);
  }

  .dropdown-item .status-indicator.offline {
    background-color: #afb3b7;
  }

  .dropdown-item .status-indicator.on-call {
    background-color: var(--accent-color-two);
  }

  .dropdown-item .status-indicator.other-status {
    background-color: #e67e22;
  }

  a.dropdown-item {
    padding-right: 1.4rem;
    padding-left: 1.4rem;
    height: 4rem;
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -ms-flex-wrap: wrap;
    flex-wrap: wrap;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    -webkit-transition: background-color 140ms ease-in-out 0s, color 140ms ease-in-out 0s;
    -o-transition: background-color 140ms ease-in-out 0s, color 140ms ease-in-out 0s;
    transition: background-color 140ms ease-in-out 0s, color 140ms ease-in-out 0s;
    -webkit-box-pack: justify;
    -ms-flex-pack: justify;
    justify-content: space-between;
  }

  a.dropdown-item.taller {
    height: 4.7rem;
  }

  a.dropdown-item.active {
    background: #f2f2f2;
  }

  a.dropdown-item .level {
    width: 100%;
  }

  a.dropdown-item:hover {
    background-color: var(--background-color-primary);
    color: var(--text-color-primary);
  }

  .dropdown-menu.is-dark a.dropdown-item:hover {
    background-color: #4d5864;
    color: var(--neutral-color);
  }

  .dropdown-menu.is-dark a.dropdown-item.is-active {
    background-color: #4d5864;
    color: var(--neutral-color);
  }

  a.team-member-link-block.is-active:hover,
  a.customer-link-block.is-active,
  a.customer-link-block.is-active:hover,
  a.notification-link-block.is-active,
  a.notification-link-block.is-active:hover {
    background-color: var(--background-color-primary);
    color: var(--text-color-primary);
  }

  .dark-mode .dropdown-menu.dialer-inner-dropdown .dropdown-content .button.is-dark {
    width: calc(100% - 2.8rem);
    margin: 0 1.4rem 1.4rem 1.4rem;
    color: #fff;
    font-weight: var(--font-bold);
  }

  .dark-mode a.team-member-link-block.is-active,
  .dark-mode a.team-member-link-block.is-active:hover,
  .dark-mode .dropdown-menu .dropdown-content a.team-member-link-block {
    color: #fff;
    background: transparent;
    margin-bottom: 0;
  }

  .dark-mode .dropdown-content a.team-member-link-block:hover,
  .dark-mode .dropdown-content a.team-member-link-block.is-active {
    background-color: #32363c;
  }

  .dark-mode .dropdown-menu .dropdown-content hr.dropdown-divider {
    margin-top: 1rem;
    margin-bottom: 1rem;
  }

  a.team-member-link-block:hover,
  a.customer-link-block:hover,
  a.notification-link-block:hover {
    background-color: var(--background-color-primary);
    color: var(--text-color-primary);
  }

  .dark-mode a.team-member-link-block:hover,
  .dark-mode a.customer-link-block:hover,
  .dark-mode a.notification-link-block:hover {
    background-color: #252b31;
    color: #fff;
  }

  a.team-member-link-block.offline,
  a.customer-link-block.offline,
  a.notification-link-block.offline,
  a.team-member-link-block.offline:hover,
  a.customer-link-block.offline:hover,
  a.notification-link-block.offline:hover {
    color: var(--text-color-secondary);
    -webkit-filter: grayscale(1);
    filter: grayscale(1);
  }

  .team-member-link-block .avatar {
    width: 2.4rem;
    height: 2.4rem;
  }

  a.customer-link-block .avatar {
    width: 2.4rem;
    height: 2.4rem;
    border-radius: 0.2rem;
  }

  a.team-member-link-block .team-member-name-wrapper,
  a.customer-link-block .customer-name-wrapper {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
  }

  a.team-member-link-block .team-member-name,
  a.customer-link-block .customer-name {
    display: inline-block;
    max-width: 18rem;
    margin-right: 0.4rem;
    white-space: nowrap;
    overflow: hidden;
    -o-text-overflow: ellipsis;
    text-overflow: ellipsis;
  }

  a.dropdown-item.disabled {
    color: var(--text-color-secondary);
    cursor: default;
  }

  a.dropdown-item.disabled:hover {
    background-color: var(--neutral-color);
    color: var(--text-color-secondary);
  }

  .dropdown-item .input {
    -webkit-box-shadow: none;
    box-shadow: none;
    background-color: var(--neutral-color);
    border-color: var(--border-color-button);
    border-radius: 0.2rem;
    font-size: 1.2rem;
    padding: 0.3rem 1rem;
    height: 3rem;
    margin-top: 0.5rem;
    width: 100%;
  }

  .dropdown-menu.is-dark .dropdown-item .input {
    background-color: #32363c;
    border-color: #3e4a57;
    color: var(--neutral-color);
  }

  .dropdown-menu.is-dark .dropdown-item .input:focus {
    background-color: var(--background-color-dark) !important;
    border-color: #515e6d;
  }

  .dropdown-menu.is-dark .dropdown-item.spaced {
    padding-left: 1.4rem;
    padding-right: 1.4rem;
  }

  .dropdown-item.has-search-field {
    padding: 1.2rem 1.4rem 1.6rem;
  }

  .dropdown-item .input.search-field {
    height: 4rem;
    border-radius: 5rem;
    padding: 0.4rem 1rem 0.4rem 3rem !important;
    width: 100%;
    margin: 0rem 0rem;
    font-family: "Atlas";
  }

  .dropdown-menu.merge-variables.is-opened .dropdown-item .input.search-field {
    width: calc(100% - 0rem);
    margin: 0rem 1.4rem 0rem 0;
  }

  .dropdown-menu.merge-variables.is-opened .dropdown-item .control.has-icons-left .icon.is-left {
    left: -4px;
  }

  .dropdown-item .input.search-field::-webkit-input-placeholder {
    color: #999;
  }

  .dropdown-item .input.search-field::-moz-placeholder {
    color: #999;
  }

  .dropdown-item .input.search-field:-ms-input-placeholder {
    color: #999;
  }

  .dropdown-item .input.search-field::-ms-input-placeholder {
    color: #999;
  }

  .dropdown-item .input.search-field::placeholder {
    color: #999;
  }

  .dropdown-item .search-icon {
    top: 0.4rem !important;
    margin-left: 0.5em;
    color: #62676dd4 !important;
    font-size: 1.2rem !important;
  }

  .dropdown-item .input {
    -webkit-transition: background-color 140ms ease-in-out 0s, border-color 140ms ease-in-out 0s;
    -o-transition: background-color 140ms ease-in-out 0s, border-color 140ms ease-in-out 0s;
    transition: background-color 140ms ease-in-out 0s, border-color 140ms ease-in-out 0s;
  }

  .dropdown-item .input:hover {
    border-color: var(--border-color-hover);
  }

  .dark-mode .dropdown-item .input:hover {
    border-color: #000515;
    background: #000515;
  }

  .dark-mode .dropdown-item .input,
  .dark-mode .dropdown-item .input:focus {
    border-color: #3f3f3f;
    background: #1b2127;
  }

  .dropdown-item .input:focus,
  .dropdown-item .input:active {
    border-color: var(--border-color-hover);
    -webkit-box-shadow: none;
    box-shadow: none;
    background-color: var(--background-color-primary);
  }

  .dark-mode .dropdown-item .input:focus,
  .dark-mode .dropdown-item .input:active {
    -webkit-box-shadow: none;
    box-shadow: none;
    border-color: #000515;
    background-color: #000515 !important;
    color: #fff;
  }

  .dropdown-item .filter-details {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    margin-left: 1.6rem;
  }

  .dropdown-item .input.filter-day {
    width: 65%;
  }

  .dropdown-item .days-count {
    margin-left: 0.5rem;
    margin-top: 0.5rem;
  }

  .dropdown-item .control.has-icons-left .icon.is-left {
    left: 4px;
  }

  input[type="number"]::-webkit-inner-spin-button,
  input[type="number"]::-webkit-outer-spin-button {
    -webkit-appearance: none;
    margin: 0;
  }

  hr.dropdown-divider {
    background-color: var(--border-color-primary);
    margin: 0.4rem 0px;
  }

  .dial-pad .dropdown-divider.ext {
    background-color: var(--border-color-primary);
    margin: 1.4rem -16px;
  }

  .dark-mode hr.dropdown-divider {
    background-color: #e0e0e01a;
    margin: 2rem -6.4rem;
  }

  .dropdown-menu.is-dark hr.dropdown-divider {
    background-color: #3e4a57;
  }

  .dropdown-menu .tabs {
    font-size: 1.15rem;
  }

  .dropdown-menu.is-dark .tabs {
    border-bottom-color: transparent;
  }

  .dropdown-menu.is-dark .dropdown-item.has-tabs {
    padding-left: 0;
    padding-right: 0;
    padding-top: 0.2rem;
  }

  .dropdown-menu .dropdown-item-inner-flex {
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

  .dropdown-menu .tabs ul {
    border-bottom-color: transparent;
  }

  .dropdown-menu.is-dark .tabs ul {
    border-bottom-color: #3e4a57;
  }

  .dropdown-menu .tabs li {
    padding: 0 0.8rem;
  }

  .dropdown-menu .tabs a {
    color: var(--text-color-primary);
    border-bottom-color: transparent;
    padding: 0.8rem 0.2rem;
  }

  .dropdown-menu.is-dark .tabs a {
    margin-right: 0;
    color: #959596;
  }

  .dropdown-menu .tabs a:hover {
    color: var(--primary-color);
    border-bottom-color: transparent;
  }

  .dropdown-menu.is-dark .tabs a:hover {
    border-bottom-color: transparent;
    color: var(--neutral-color);
  }

  .dropdown-menu .tabs .is-active a,
  .dropdown-menu .tabs .is-active a:hover {
    border-bottom-color: #0f55eb;
    color: #0f55eb;
  }

  .dropdown-menu.is-dark .tabs .is-active {
    background-color: transparent;
  }

  .dropdown-menu.is-dark .tabs .is-active a {
    border-bottom-color: var(--neutral-color);
    color: var(--neutral-color);
  }

  .dropdown.is-dark .button.is-link:hover,
  .dropdown-menu.is-dark .button.is-link:hover {
    background: #515e6d;
  }

  .dropdown.is-dark .button.is-link,
  .dropdown-menu.is-dark .button.is-link {
    color: #f3f3f5;
    background: #495461;
    border-color: transparent;
  }

  .dropdown-menu.is-dark .button.is-outlined:hover {
    color: #f3f3f5;
    border-color: #515e6d;
  }

  .dropdown-menu.is-dark .button.is-outlined {
    color: #f3f3f5;
    background: transparent;
    border: 0.2rem solid #495461;
  }

  /* ==== User Options Menu Styles ==== */
  .dropdown.is-up .dropdown-menu.user-options {
    right: auto;
    left: 6rem;
    bottom: 0;
    min-width: 27rem;
  }

  .dropdown.is-up .button {
    height: 3.2rem;
  }

  .dropdown.is-up .button.edit-btn {
    height: 2.2rem;
    border-radius: 66px;
  }

  .dropdown.is-up .dropdown-menu.user-options {
    right: auto;
    left: 6rem;
    bottom: 0;
    min-width: 27rem;
  }

  .dropdown-menu.user-options .username {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
  }

  .dropdown-menu.user-options .username .status-indicator {
    margin-right: 0.5rem;
  }

  /* ==== Sub Sidebar Options Menu Styles ==== */
  .dropdown-menu.sub-sidebar-options {
    top: 8rem;
    left: 2rem;
    right: auto;
    min-width: 26rem;
    width: auto;
  }

  .dropdown-menu.main-menu {
    top: 8rem;
    left: 2rem;
    right: auto;
    width: 50.8rem;
  }

  .dropdown-menu.main-menu .main-menu-header {
    background: var(--neutral-color);
    color: var(--text-color-primary);
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    -webkit-box-pack: justify;
    -ms-flex-pack: justify;
    justify-content: space-between;
    padding: 1.6rem 2.2rem;
    cursor: default;
    border-top-right-radius: 0.4rem;
    border-top-left-radius: 0.4rem;
    border-bottom: 0.1rem solid var(--border-color-primary);
  }

  .dropdown-menu.main-menu .main-menu-header .header-text {
    font-size: 1.15rem;
    font-weight: var(--font-bold);
    padding: 0.2rem 1.2rem;
    background: var(--background-color-primary);
    border: 0.1rem solid var(--border-color-button);
    border-radius: 5rem;
  }

  .dropdown-menu.main-menu.is-dark .main-menu-header {
    background: #3b4552;
    color: var(--neutral-color);
    border-bottom: 0.1rem solid #3b4552;
  }

  .dropdown-menu.main-menu.is-dark .main-menu-header .header-text {
    background: #293645;
    border: 0.1rem solid #676b73;
  }

  .dropdown-menu.main-menu .header-text i {
    margin-right: 0.4rem;
  }

  .dropdown-menu.main-menu .main-menu-body {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    padding-bottom: 0.8rem;
    padding-top: 0.8rem;
  }

  .dropdown-menu.main-menu .main-menu-body.has-results {
    -webkit-box-orient: vertical;
    -webkit-box-direction: normal;
    -ms-flex-direction: column;
    flex-direction: column;
    max-height: 20rem;
    margin-bottom: -0.8rem;
  }

  .dropdown-menu.main-menu .main-menu-body .main-menu-block {
    padding-right: 0.8rem;
    margin-right: 0.8rem;
    min-width: 14rem;
  }

  .dropdown-menu.main-menu .main-menu-body .main-menu-block:last-child {
    margin-right: 0;
    padding-right: 0;
  }

  .dropdown-menu.main-menu .main-menu-block .dropdown-item {
    margin-top: -0.8rem;
    margin-bottom: 0.8rem;
  }

  .dropdown-menu.main-menu .dropdown-item {
    color: var(--text-color-primary);
  }

  .dropdown-menu.main-menu.is-dark .dropdown-item {
    color: var(--neutral-color);
  }

  .dropdown-menu.main-menu .main-menu-block .dropdown-item:last-child {
    margin-bottom: 0;
  }

  .dropdown-menu.main-menu .main-menu-body.has-results .results-item {
    width: 72%;
    display: inline-block;
    overflow: hidden;
    -o-text-overflow: ellipsis;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .dropdown-menu.main-menu .main-menu-body.has-results .attr-action {
    font-variant: all-small-caps;
    font-weight: var(--font-bold);
  }

  .dropdown-menu.main-menu .main-menu-body .main-menu-block.menu-media-wrapper {
    padding: 0 1.4rem;
    margin-right: 0;
    border-right: none;
  }

  .dropdown-menu.main-menu .main-menu-body .menu-media {
    height: 11.6rem;
    width: 21.2rem;
    margin-top: 1rem;
    border-radius: 0.4rem;
  }

  .dropdown-menu.main-menu .main-menu-footer {
    border-top: 0.1rem solid var(--border-color-primary);
    color: var(--text-color-primary);
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    -webkit-box-pack: justify;
    -ms-flex-pack: justify;
    justify-content: space-between;
    padding: 1.6rem 2.2rem;
    cursor: default;
  }

  .dropdown-menu.main-menu.is-dark .main-menu-footer {
    border-top: 0.1rem solid #3e4a57;
    color: var(--neutral-color);
  }

  .dropdown-menu.main-menu .main-menu-footer .button,
  .dropdown-menu.main-menu .main-menu-footer .button:active {
    background-color: var(--accent-color);
    border-color: var(--accent-color);
    border-radius: 0.4rem;
    color: var(--neutral-color);
    -ms-flex-negative: 0;
    flex-shrink: 0;
  }

  .dropdown-menu.main-menu .main-menu-footer .button:hover {
    background-color: #3db971;
  }

  /* ==== Team Status Menu Styles ==== */
  .dropdown.is-up .dropdown-menu.team-status {
    bottom: 8rem;
    left: 2rem;
    right: auto;
    min-width: 26rem;
    width: auto;
  }

  /* ==== Notifications Menu Styles ==== */
  .dropdown.is-up .dropdown-menu.notifications-menu {
    right: auto;
    left: 4.4rem;
    bottom: 0.6rem;
    width: 38rem;
  }

  .dropdown-menu.notifications-menu .dropdown-item {
    font-size: 1.25rem;
  }

  .dropdown-menu.notifications-menu .button {
    height: 3rem;
  }

  .dropdown-menu.notifications-menu div.dropdown-item:first-child:not(.head) {
    margin-top: 0;
    margin-bottom: 0;
    padding-top: 0.2rem;
    padding-bottom: 0;
  }

  .dropdown-menu.notifications-menu hr.dropdown-divider {
    margin-top: -1px;
  }

  .dropdown-menu.notifications-menu .dropdown-menu-body {
    overflow-y: auto;
    height: 24rem;
  }

  .dropdown-menu.notifications-menu .notification-link-block .level {
    -webkit-box-align: start;
    -ms-flex-align: start;
    align-items: flex-start;
  }

  .dropdown-menu.notifications-menu .notification-link-block .level-left {
    max-width: 25rem;
    display: -webkit-inline-box;
    display: -ms-inline-flexbox;
    display: inline-flex;
    white-space: normal;
  }

  .dropdown-menu.notifications-menu .notification-link-block .level-item:first-child {
    -ms-flex-item-align: start;
    align-self: flex-start;
  }

  .dropdown-menu.notifications-menu .notification-link-block .level-item:last-child {
    -ms-flex-negative: 1;
    flex-shrink: 1;
  }

  .dropdown-menu.notifications-menu .notification-link-block:last-child {
    margin-bottom: 1.6rem;
  }

  .dropdown-menu.notifications-menu .amount-paid-notification {
    color: var(--text-color-secondary);
  }

  .dropdown-menu.notifications-menu .amount-paid-number,
  .dropdown-menu.notifications-menu .time-stamp {
    color: var(--primary-color);
  }

  .dropdown-menu.notifications-menu .due-date {
    color: var(--accent-color-two);
  }

  .dropdown-menu.notifications-menu .customer-name-wrapper,
  .dropdown-menu.notifications-menu .team-member-name-wrapper {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-orient: vertical;
    -webkit-box-direction: normal;
    -ms-flex-direction: column;
    flex-direction: column;
    -webkit-box-align: start;
    -ms-flex-align: start;
    align-items: flex-start;
  }

  .dropdown-menu.notifications-menu .customer-name,
  .dropdown-menu.notifications-menu .team-member-name {
    font-weight: var(--font-bold);
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    margin-right: 0;
    max-width: unset;
    white-space: unset;
    overflow: unset;
    -o-text-overflow: unset;
    text-overflow: unset;
  }

  .dropdown-menu.notifications-menu .name-text {
    display: inline-block;
    max-width: 18rem;
    margin-right: 0.4rem;
    white-space: nowrap;
    overflow: hidden;
    -o-text-overflow: ellipsis;
    text-overflow: ellipsis;
  }

  .dropdown-menu.notifications-menu .message-subject {
    color: var(--text-color-secondary);
    font-size: 1.15rem;
    display: inline-block;
    max-width: 22rem;
    margin-right: 0.4rem;
    white-space: nowrap;
    overflow: hidden;
    -o-text-overflow: ellipsis;
    text-overflow: ellipsis;
  }

  /* ==== Dial-Pad Menu Styles ==== */
  .dropdown-menu.dial-pad {
    top: 4rem;
    right: 0;
    left: auto;
    min-width: 28rem;
    width: auto;
    padding: 1.6rem;
  }

  .dropdown-menu.dark-mode {
    background: #1b2127;
    border-color: #1b2127;
  }

  .work-space-btn {
    width: 100%;
    font-weight: var(--font-bold);
  }

  .dropdown-menu.workspace .workspace-result-empty {
    min-height: 67px;
    display: flex;
    justify-content: center;
    align-items: center;
    padding-bottom: 1rem;
    color: #000;
  }

  .dropdown-menu.workspace .input-group {
    position: relative;
    padding: 1.6rem 1.6rem 1.6rem;
  }

  .dropdown-menu.workspace {
    top: 5rem;
    left: 2rem;
    min-width: 36rem;
    display: none;
  }

  .dropdown-menu.workspace.is-opened {
    display: block;
  }

  .dropdown-menu.workspace h3 {
    text-align: left;
    font-weight: var(--font-bold);
    font-size: 16px;
    padding: 1rem 1.6rem;
    color: #000515;
  }

  .w-search-icon {
    position: absolute;
    right: 2.4rem;
    top: 50%;
    -webkit-transform: translateY(-50%);
    -ms-transform: translateY(-50%);
    transform: translateY(-50%);
    width: 24px;
  }

  a.work-space-search-result-item {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    -webkit-box-pack: justify;
    -ms-flex-pack: justify;
    justify-content: space-between;
    background: #f5f5f5;
    border: 2px solid #e0e0e0;
    border-radius: 5px;
    padding: 0.8rem 0 0.8rem 0.8rem;
    cursor: pointer;
    margin-bottom: 1rem;
  }

  .workspace-search-footer {
    position: absolute;
    bottom: 0;
    left: 0;
    background: #fff;
    width: 100%;
    padding: 1rem 1.6rem;
    border-radius: 0 0 6px 6px;
    border-top: 1px solid #bdbdbd;
  }

  a.work-space-search-result-item:hover {
    border: 2px solid #000515;
  }

  .work-space-search-result-item:nth-child(8n + 1) .workspace-avatar {
    background: #6fcf978f;
    color: #219653;
  }

  .work-space-search-result-item:nth-child(8n + 2) .workspace-avatar {
    background: #eedaf5;
    color: #9b51e0;
  }

  a.work-space-search-result-item:nth-child(8n + 3) .workspace-avatar {
    background: #c9defa;
    color: #2f80ed;
  }

  a.work-space-search-result-item:nth-child(8n + 4) .workspace-avatar {
    background: #faebbc;
    color: #f2994a;
  }

  a.work-space-search-result-item:nth-child(8n + 5) .workspace-avatar {
    background: #fad3d3;
    color: #eb5757;
  }

  a.work-space-search-result-item:nth-child(8n + 6) .workspace-avatar {
    background: #e3f4fa;
    color: #1195b9;
  }

  a.work-space-search-result-item:nth-child(8n + 7) .workspace-avatar {
    background: #ebf8ca;
    color: #6f9a00;
  }

  a.work-space-search-result-item:nth-child(8n + 7) .workspace-avatar {
    background: #fde4fe;
    color: #f260ff;
  }

  .dropdown-menu.is-opened.workspace .close-button {
    margin-left: auto;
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
    position: absolute;
    right: 18px;
    top: 11px;
  }

  .dropdown-menu.is-opened.workspace .close-button:hover {
    -webkit-filter: unset;
    filter: unset;
    cursor: pointer;
  }

  .workspace-result-divider {
    height: 1px;
    width: 100%;
    background: #e0e0e0 !important;
    position: relative !important;
  }

  .work-space-search-result-item span {
    color: #828282;
    font-size: 1.2rem;
    display: inline-block;
    padding-right: 1rem;
  }

  .workspace-search-result {
    padding: 2rem 1.6rem 7rem 1.6rem;
    max-height: 255px;
    overflow: auto;
  }

  .work-space-search-result-item img {
    margin-top: 1px;
  }

  .work-space-search-result-item div.workspace-avatar {
    height: 36px;
    width: 36px;
    background: #fff;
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
    font-weight: var(--font-bold);
    font-size: 16px;
    color: #000515;
  }

  .workspace-inner-search-item {
    display: flex;
    align-items: center;
    padding-right: 1.6rem;
  }

  .workspace-inner-search-item:nth-child(2) {
    justify-content: flex-end;
  }

  .work-space-search-result-item .workspace-avatar ~ h6 {
    font-weight: var(--font-bold);
    font-size: 13px;
    color: #000515;
    padding-left: 1rem;
    width: 130px;
    white-space: nowrap;
    -o-text-overflow: ellipsis;
    text-overflow: ellipsis;
    overflow: hidden;
  }

  .dropdown-menu.more-list {
    top: 7rem;
    right: 3rem;
    left: auto;
    min-width: 18rem;
    width: auto;
  }

  .dropdown-menu.dial-pad .header-text {
    padding: 0.4rem 1rem;
    font-weight: var(--font-bold);
  }

  .dropdown-menu.dial-pad .label-right {
    margin-left: auto;
  }

  .dropdown-menu.dial-pad .receiver-group {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
  }

  .dropdown-menu.dial-pad .receiver-group .input-text {
    border-top-right-radius: 0;
    border-bottom-right-radius: 0;
    background: #fff;
  }

  .dropdown-menu.dial-pad.dark-mode .receiver-group .input-text {
    background: #fff;
    border-color: #32363c;
    color: #fff;
  }

  .dropdown-menu.dial-pad .receiver-group .button.dropdown-trigger {
    border-top-left-radius: 0;
    border-bottom-left-radius: 0;
    height: 4rem;
    border-left-color: transparent;
    padding-right: 1.1rem;
    padding-left: 1.1rem;
    -ms-flex-negative: 0;
    flex-shrink: 0;
  }

  .dropdown-menu.dial-pad .receiver-group .button.dropdown-trigger:hover,
  .dropdown-menu.dial-pad .receiver-group .button.dropdown-trigger:active,
  .dropdown-menu.dial-pad .receiver-group .button.dropdown-trigger:focus {
    border: 1px solid #32365c;
    -webkit-box-shadow: none;
    box-shadow: none;
  }

  .dropdown-menu.dial-pad .input-text.for-auto-id {
    background-color: var(--background-color-primary);
    color: var(--text-color-secondary);
  }

  .dropdown-menu.dial-pad .mic-vis-bar {
    fill: var(--text-color-secondary);
    -webkit-transition: fill 0.3s cubic-bezier(0.645, 0.045, 0.355, 1);
    -o-transition: fill 0.3s cubic-bezier(0.645, 0.045, 0.355, 1);
    transition: fill 0.3s cubic-bezier(0.645, 0.045, 0.355, 1);
  }

  .dropdown-menu.dial-pad .mic-vis-bar.mic-detected {
    fill: var(--primary-color);
  }

  .dropdown-menu.dial-pad.dark-mode .mic-vis-bar.mic-detected {
    fill: #fff;
  }

  .dropdown-menu.dial-pad .toggle-block {
    margin-right: 2.5rem;
  }

  .dropdown-menu.dial-pad .call-button,
  .dropdown-menu.dial-pad .call-button:active,
  .dropdown-menu.dial-pad.is-disabled .call-button:hover {
    background-color: var(--accent-color);
    border-radius: 0.4rem;
    width: 100%;
    -ms-flex-negative: 0;
    flex-shrink: 0;
  }

  .dropdown-menu.dial-pad .call-button:hover {
    background-color: #3db971;
  }

  /* ==== Conversation Filters Menu Styles ==== */
  .dropdown-trigger.conversation-filters {
    height: 2rem;
    border-color: transparent;
    padding: 0;
    margin-top: 0.4rem;
  }

  .dropdown-trigger.conversation-filters:hover,
  .dropdown-trigger.conversation-filters:focus,
  .dropdown-trigger.conversation-filters:active {
    border-color: transparent;
    outline: none;
    -webkit-box-shadow: none;
    box-shadow: none;
  }

  .dropdown-menu.conversation-filters {
    top: 3.6rem;
    left: 0;
    right: auto;
    width: 18.2rem;
  }

  .dropdown-menu.conversation-filters .is-active {
    background-color: var(--primary-color);
    color: var(--neutral-color);
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
  }

  .dropdown-menu.conversation-filters i {
    margin-left: auto;
    color: var(--neutral-color);
  }

  /* ==== Task Menu Styles ==== */
  .dropdown-menu.task-owner {
    top: 3.5rem;
    left: auto;
    right: 0;
    width: 16rem;
  }

  .dropdown-menu.task-owner .dropdown-item {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
  }

  .dropdown-menu.task-owner .dropdown-item.is-active {
    background-color: var(--background-color-primary);
    color: var(--text-color-primary);
  }

  .dropdown-menu.task-owner i {
    margin-left: auto;
    color: var(--text-color-primary);
    display: none;
  }

  .dropdown-menu.task-owner .dropdown-item.is-active i {
    display: block;
  }

  .dropdown-menu.task-card-options {
    top: 2.4rem;
    left: auto;
    right: 0;
    width: 12rem;
  }

  .dropdown-trigger.task-card-options {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    height: 1.4rem;
    max-width: 24px;
    padding: 0 0.6rem;
    border: 0.1rem solid #8da2b7;
    background: var(--neutral-color);
    -webkit-transition: border-color 140ms ease-in-out 0s;
    -o-transition: border-color 140ms ease-in-out 0s;
    transition: border-color 140ms ease-in-out 0s;
  }

  .dropdown-trigger.task-card-options:hover {
    border-color: var(--primary-color);
  }

  .dropdown-trigger.task-card-options img {
    -webkit-transition: -webkit-filter 140ms ease-in-out 0s;
    transition: -webkit-filter 140ms ease-in-out 0s;
    -o-transition: filter 140ms ease-in-out 0s;
    transition: filter 140ms ease-in-out 0s;
    transition: filter 140ms ease-in-out 0s, -webkit-filter 140ms ease-in-out 0s;
  }

  .dropdown-avatar {
    margin-right: 8px;
    border-radius: 50%;
    width: 24px;
    height: 24px;
    background: var(--accent-color);
    color: #fff;
    font-weight: var(--font-bold);
    border-radius: 50%;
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

  .dropdown-flex-item {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
  }

  .dropdown-trigger.task-card-options:hover img {
    -webkit-filter: invert(0.5) sepia(1) saturate(97) hue-rotate(208deg);
    filter: invert(0.5) sepia(1) saturate(97) hue-rotate(208deg);
  }

  /* ==== Snooze Options X Profile Actions Menu Styles ==== */
  .dropdown-menu.snooze-options,
  .dropdown-menu.campaign-step-action {
    top: 3.5rem;
    right: 0;
    left: auto;
    width: 20rem;
  }

  .dropdown-menu.profile-actions {
    top: 42px;
    right: 24px;
    left: unset;
    min-width: 16rem;
  }

  /* ==== Campaign Step Actions Menu Styles ==== */
  .dropdown-menu.campaign-step-action {
    top: 3.5rem;
    left: 0;
    right: auto;
    width: 20rem;
  }

  /* ==== Compose Msg Menu Styles ==== */
  .dropdown-menu.compose-msg {
    top: 3.5rem;
    left: 0;
    right: auto;
    width: 15rem;
  }

  /* ==== Seen Indicator Details Menu Styles ==== */
  .dropdown-menu.seen-indicator-details {
    top: 2.6rem;
    right: 0;
    left: auto;
    width: 30rem;
  }

  .dropdown-menu.seen-indicator-details .dropdown-item:hover {
    background-color: var(--background-color-primary);
  }

  .dropdown-menu.seen-indicator-details .date-seen::after {
    content: ",";
  }

  /* ==== Input Attachment Menu Styles ==== */
  .dropdown-menu.input-attachment {
    left: -4rem;
    right: auto;
    width: 40rem;
    width: 54.2rem;
  }

  .dropdown-menu.input-attachment.right {
    left: auto;
    right: -24rem;
    width: 40rem;
    width: 54.2rem;
  }

  .dropdown-menu.input-attachment .dropdown-menu-body {
    padding: 0;
    margin: 0;
  }

  .dropdown-menu.input-attachment .dropdown-content {
    padding: 0;
  }

  .dropdown.is-up .input-attachment .import-item-block {
    border: none;
    font-size: 1.25rem;
    text-align: center;
  }

  .dropdown.is-up .input-attachment.is-dark .import-item-block {
    color: var(--neutral-color);
  }

  .dropdown.is-up .input-attachment .import-preview-block {
    border-radius: 0.4rem;
  }

  .dropdown.is-up .input-attachment.is-dark .import-preview-block {
    border-color: #495461;
  }

  .dropdown.is-up .input-attachment.is-dark .import-preview-block.is-existing {
    background: #4d5864;
  }

  .dropdown.is-up .input-attachment.is-dark .import-item-block .error-item {
    background-color: #4d5864;
    color: var(--neutral-color);
  }

  /* ==== Email Inboxes X Sending Numbers X Assign Conversation Menu Styles ==== */
  .dropdown.is-up .dropdown-menu.email-inboxes {
    bottom: 8rem;
    right: 15.8rem;
    left: auto;
    width: 24rem;
  }

  .dropdown.is-up .dropdown-menu.sending-numbers {
    bottom: 4rem;
    right: 15.8rem;
    left: auto;
    width: 22rem;
  }

  .dropdown-menu.message-options {
    top: 2.4rem;
    right: 0;
    left: auto;
    width: 20rem;
  }

  .dropdown-menu.assign-conversation {
    top: 3.5rem;
    right: 0;
    left: auto;
    width: 30rem;
    z-index: 111;
  }

  .dropdown-menu.assign-conversation.move-message {
    top: 2.4rem;
  }

  .dropdown.is-up .dropdown-menu.for-user-status {
    bottom: 8.5rem;
    padding-bottom: 0;
    right: auto;
    left: 1.2rem;
    width: 28rem;
  }

  .call-time-script-wrapper.for-status .dropdown.is-up .dropdown-menu.for-user-status {
    bottom: 2.4rem;
    left: 0;
  }

  .dropdown.is-up .dropdown-menu.for-user-status.for-sidebar {
    bottom: 3rem;
    left: 32.4rem;
  }

  .dropdown-menu.assign-conversation.for-transfer {
    top: 4.8rem;
    right: 1.6rem;
    width: 48rem;
  }

  .dropdown-menu.assign-conversation.for-call-participants,
  .dropdown-menu.assign-conversation.left {
    right: auto;
    left: 0;
  }

  .dropdown-menu.assign-conversation .is-active,
  .dropdown-menu.assign-conversation .is-active:hover {
    background-color: var(--background-color-primary);
    color: var(--text-color-primary);
  }

  .dark-mode .dropdown-menu.assign-conversation .is-active,
  .dark-mode .dropdown-menu.assign-conversation .is-active:hover {
    background-color: #252b31;
    color: #fff;
  }

  .dropdown-menu.assign-conversation .inbox-label {
    width: 2.4rem;
    height: 2.4rem;
    border-radius: 50%;
    color: #fff;
  }

  .dropdown-menu.email-inboxes .level-left,
  .dropdown-menu.assign-conversation .team-member-link-block .level-left {
    width: 76%;
  }

  .dropdown-menu.assign-conversation .team-member-link-block.has-btn .level-left {
    width: 60%;
  }

  .dropdown-menu.email-inboxes .level-right,
  .dropdown-menu.sending-numbers .level-right,
  .dropdown-menu.assign-conversation .team-member-link-block .level-right {
    width: 10%;
  }

  .dropdown-menu.assign-conversation.for-transfer .team-member-link-block .level-left {
    width: 40%;
  }

  .dropdown-menu.assign-conversation.for-transfer .team-member-link-block .level-right {
    width: 56%;
  }

  .dropdown-menu.email-inboxes .email-address,
  .dropdown-menu.assign-conversation .team-member-link-block .agent-name,
  .dropdown-menu.assign-conversation .team-member-link-block .team-name {
    display: inline-block;
    max-width: 100%;
    white-space: nowrap;
    overflow: hidden;
    -o-text-overflow: ellipsis;
    text-overflow: ellipsis;
  }

  .dropdown-menu.for-user-status .user-status-group {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    color: var(--text-color-primary);
  }

  .dropdown-menu.for-user-status .user-status-group .status-avatar-wrapper {
    margin-right: 1.6rem;
  }

  .dropdown-menu.for-user-status .user-status-group .avatar {
    width: 3.2rem;
    height: 3.2rem;
  }

  .dropdown-menu.for-user-status .user-status-group .user-status {
    color: var(--text-color-secondary);
  }

  .dropdown-menu.for-user-status .user-status-group .user-status {
    color: var(--text-color-secondary);
  }

  .dropdown-menu.for-user-status .user-status-item {
    padding: 1.2rem 1.6rem;
    margin-bottom: 0.1rem;
    border-radius: 0.4rem;
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    cursor: pointer;
    -webkit-box-pack: justify;
    -ms-flex-pack: justify;
    justify-content: space-between;
    -webkit-transition: all 140ms ease-in-out 0s;
    -o-transition: all 140ms ease-in-out 0s;
    transition: all 140ms ease-in-out 0s;
    position: relative;
  }

  .dropdown-menu.for-user-status .user-status-item.no-hover {
    background: #fff !important;
  }

  .dropdown-menu.for-user-status .user-status-item i {
    display: none;
  }

  .dropdown-menu.for-user-status .user-status-item:hover,
  .dropdown-menu.for-user-status .user-status-item.is-active {
    background: var(--background-color-primary);
    color: var(--text-color-primary);
  }

  .dropdown-menu.for-user-status .user-status-item.disabled {
    color: var(--text-color-secondary);
    cursor: default;
  }

  .dropdown-menu.for-user-status .user-status-item.disabled:hover {
    background-color: var(--neutral-color);
    color: var(--text-color-secondary);
  }

  .dropdown-menu.for-user-status .user-status-wrapper {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    max-width: 88%;
  }

  .dropdown-menu.for-user-status .user-status-wrapper.left {
    text-align: left;
    padding-left: 1.6rem;
  }

  .dropdown-menu.for-user-status .user-status-wrapper.warning {
    text-align: left;
    font-size: 1.14rem;
    font-weight: var(--font-bold);
    white-space: nowrap;
    color: #eb5757;
    cursor: auto;
  }

  .dropdown-menu.for-user-status .user-status-wrapper .user-status {
    display: inline-block;
    max-width: 100%;
    white-space: nowrap;
    overflow: hidden;
    -o-text-overflow: ellipsis;
    text-overflow: ellipsis;
    margin-right: 0.3rem;
    font-weight: var(--font-bold);
  }

  .dropdown-menu.for-user-status .user-status-wrapper .user-status .user-status-indicator {
    display: block;
    height: 8px;
    width: 8px;
    border-radius: 4px;
    left: 1.6rem;
    top: 30%;
    position: absolute;
  }

  .dropdown-menu.for-user-status .user-status-wrapper .user-status small {
    display: block;
    font-weight: var(--font-regular);
  }

  .dropdown-menu.for-user-status .user-status-wrapper small {
    display: block;
    color: #999;
  }

  .dropdown-menu.for-user-status .user-status-item.is-active i {
    display: block;
  }

  /* ==== Input Options Menu Styles ==== */
  .dropdown-menu.input-options {
    right: 0;
    left: auto;
    min-width: 15rem;
    width: auto;
  }

  /* ==== Input Options Menu Styles ==== */
  .dropdown-menu.email-details {
    right: auto;
    left: -8rem;
    min-width: 40rem;
    width: auto;
  }

  .dropdown-menu.email-details .dropdown-content {
    padding: 2rem;
  }

  .dropdown-menu.email-details .email-details-item {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
  }

  .dropdown-menu.email-details .email-details-item:not(:last-child) {
    margin-bottom: 0.8rem;
  }

  .dropdown-menu.email-details .email-details-item .item-head {
    margin-right: 0.8rem;
    width: 5rem;
    -webkit-box-flex: 0;
    -ms-flex-positive: 0;
    flex-grow: 0;
    -ms-flex-negative: 0;
    flex-shrink: 0;
    text-align: right;
    color: var(--text-color-primary);
  }

  .dropdown-menu.email-details .email-details-item .item-content {
    line-height: 1.8rem;
  }

  /* ==== Macros Menu Styles ==== */
  .dropdown-menu.macros {
    left: 0;
    right: auto;
    width: 45rem;
  }

  .dropdown-menu.macros .dropdown-menu-body {
    max-height: 16rem;
    overflow-x: auto;
  }

  .dropdown-menu.macros.right {
    left: auto;
    right: 0;
    width: 45rem;
  }

  .dropdown-menu.macros .level-left {
    width: 35%;
  }

  .dropdown-menu.macros .level-right {
    width: 48%;
  }

  .dropdown-menu.macros .macro-title {
    display: inline-block;
    max-width: 100%;
    margin-right: 0.4rem;
    white-space: nowrap;
    overflow: hidden;
    -o-text-overflow: ellipsis;
    text-overflow: ellipsis;
    font-weight: 900;
  }

  .dropdown-menu.macros .macro-preview {
    display: inline-block;
    max-width: 100%;
    margin-right: 0.4rem;
    white-space: nowrap;
    overflow: hidden;
    -o-text-overflow: ellipsis;
    text-overflow: ellipsis;
  }

  /* ==== Channel Switcher Menu Styles ==== */
  .dropdown-menu.channel-switcher-menu {
    right: 0;
    left: auto;
    width: 22rem;
  }

  .dropdown-menu.channel-switcher.right {
    left: auto;
    right: 0;
  }

  /* ==== Merge Variables Menu Styles ==== */
  .dropdown-menu.merge-variables {
    left: 0;
    right: auto;
    width: 40rem;
  }

  .create-macro-modal .dropdown-menu.merge-variables {
    height: 28rem;
  }

  .create-macro-modal .dropdown-menu.merge-variables .dropdown-menu-body {
    height: 16rem;
    overflow: auto;
  }

  .dropdown-menu.merge-variables .dropdown-item:not(.inline) {
    padding: 1rem 1.4rem;
  }

  .dropdown-menu.merge-variables .dropdown-item:not(.inline):last-child {
    padding: 0rem 1.4rem;
  }

  .dropdown-menu.merge-variables.right {
    left: auto;
    right: 0;
    width: 40rem;
  }

  .dropdown-menu.merge-variables .tabs {
    margin: 0;
    padding: 0;
  }

  .dropdown-menu.merge-variables .variable {
    color: #959596;
  }

  /* ==== Template Emoji Menu Styles ==== */
  .dropdown-menu.template-emoji-menu {
    left: 0;
    right: auto;
    width: auto;
  }

  .dropdown-menu.template-emoji-menu.right {
    left: auto;
    right: 0;
    width: auto;
  }

  .dropdown-menu.template-emoji-menu .dropdown-content {
    padding: 0;
  }

  .dropdown-menu.template-emoji-menu .emoji-mart {
    width: unset;
    border: none;
  }

  .dropdown-menu.template-emoji-menu .emoji-mart-scroll {
    height: 190px;
    padding: 0 6px 6px 6px;
  }

  .dropdown-menu.template-emoji-menu .emoji-mart-emoji span {
    height: 32px !important;
    width: 32px !important;
  }

  .dropdown-menu.template-emoji-menu .emoji-mart-preview {
    height: 60px;
  }

  /* ==== Send Options Menu Styles ==== */
  .dropdown-menu.send-options {
    right: 0;
    left: auto;
    min-width: 14rem;
    width: auto;
  }

  .dropdown-trigger.send-options {
    padding-left: 1rem;
    padding-right: 1rem;
    border-top-left-radius: 0;
    border-bottom-left-radius: 0;
  }

  .button.send-options:not(.dropdown-trigger) {
    border-top-right-radius: 0;
    border-bottom-right-radius: 0;
    border-right: 0.1rem solid #0c579c;
  }

  /* ==== Mentions Menu Styles ==== */
  .dropdown.is-up .dropdown-menu.mentions {
    bottom: 3.4rem;
    left: 0;
    right: auto;
    width: 28rem;
  }

  .dropdown.is-up .dropdown-menu.mentions.right {
    right: 0;
    left: auto;
  }

  /* ==== Small Filter Menu Styles ==== */
  .dropdown-menu.sm-filter-options {
    top: 3.5rem;
    left: 0;
    right: auto;
    max-width: 18rem;
    width: auto;
  }

  .dropdown-menu.sm-filter-options.right {
    top: 3.5rem;
    right: 0;
    left: auto;
    min-width: 18rem;
    width: auto;
  }

  .dropdown.is-up .dropdown-menu.sm-filter-options.right {
    top: unset;
  }

  /* ==== Large Filter Menu Styles ==== */
  .dropdown-menu.lg-filter-options {
    top: 3.5rem;
    left: 0;
    right: auto;
    width: 26rem;
  }

  .dropdown-menu.lg-filter-options.right {
    top: 3.5rem;
    left: auto;
    right: 0;
    width: 24rem;
  }

  /* ==== Upgrade Prompt Menu Styles ==== */
  .dropdown-menu.uprgade-prompt {
    top: 3.5rem;
    left: 0;
    right: auto;
    width: 26rem;
  }

  .dropdown-menu.uprgade-prompt .uprgade-prompt-icon {
    width: 3.2rem;
    height: 3.2rem;
    border-radius: 5rem;
    background: #9d5fc2;
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    -webkit-box-pack: center;
    -ms-flex-pack: center;
    justify-content: center;
    margin-left: 1.4rem;
    margin-top: 0.8rem;
  }

  .dropdown-menu.uprgade-prompt.right {
    top: 3.5rem;
    left: auto;
    right: 0;
    width: 26rem;
  }

  /* ==== Filter Relationship Menu Styles ==== */
  .dropdown-menu.filter-relationship-options {
    top: 2.8rem;
    left: 0;
    right: auto;
    min-width: 8rem;
    width: 8rem;
  }

  /* ==== Manage Columns Menu Styles ==== */
  .dropdown-menu.manage-columns {
    top: 4rem;
    right: 0;
    left: auto;
    max-width: 35rem;
    min-width: 25rem;
    width: auto;
  }

  /* ==== Table Options Menu Styles ==== */
  .dropdown-trigger.table-options {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    padding: 0.5rem 0.6rem;
    border: 0.1rem solid var(--border-color-button);
    -webkit-transition: border-color 140ms ease-in-out 0s;
    -o-transition: border-color 140ms ease-in-out 0s;
    transition: border-color 140ms ease-in-out 0s;
  }

  .dropdown-trigger.table-options:hover,
  .dropdown-trigger.table-options.is-active {
    border-color: var(--primary-color);
  }

  .dropdown-trigger.table-options img {
    -webkit-transition: -webkit-filter 140ms ease-in-out 0s;
    transition: -webkit-filter 140ms ease-in-out 0s;
    -o-transition: filter 140ms ease-in-out 0s;
    transition: filter 140ms ease-in-out 0s;
    transition: filter 140ms ease-in-out 0s, -webkit-filter 140ms ease-in-out 0s;
  }

  .dropdown-trigger.table-options:hover img,
  .dropdown-trigger.table-options.is-active img {
    -webkit-filter: invert(0.5) sepia(1) saturate(97) hue-rotate(208deg);
    filter: invert(0.5) sepia(1) saturate(97) hue-rotate(208deg);
  }

  .dropdown-menu.table-options {
    top: 2rem;
    right: 0;
    left: auto;
    width: 16rem;
    z-index: 6;
  }

  .dropdown-menu.table-options .dropdown-item:hover {
    color: var(--text-color-primary);
  }

  /* ====  Invite Team-Mate Menu Styles ==== */
  .dropdown-trigger.invite-team-mate {
    width: 4rem;
    height: 4rem;
    border-radius: 0.2rem;
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    -webkit-box-pack: center;
    -ms-flex-pack: center;
    justify-content: center;
    -webkit-transition: background-color 140ms ease-in-out 0s;
    -o-transition: background-color 140ms ease-in-out 0s;
    transition: background-color 140ms ease-in-out 0s;
  }

  .dropdown-trigger.invite-team-mate:hover,
  .dropdown-trigger.invite-team-mate:focus {
    background: #0c1116;
  }

  .dropdown-menu.invite-team-mate {
    top: 4.5rem;
    border-radius: 0.2rem;
    background: #293645;
    -webkit-box-shadow: none;
    box-shadow: none;
  }

  .dropdown-menu.invite-team-mate .dropdown-content,
  .dropdown-menu.invite-team-mate .dropdown-item.head,
  .dropdown-menu.invite-team-mate .dropdown-item.footer {
    background: #293645;
  }

  .dropdown-menu.invite-team-mate .dropdown-item.head {
    color: #aeb3b9;
  }

  .dropdown-menu.invite-team-mate .search-field,
  .dropdown-menu.invite-team-mate .search-field:hover,
  .dropdown-menu.invite-team-mate .search-field:focus {
    background: #293645;
    border-color: #293645;
    color: var(--neutral-color);
  }

  .dropdown-menu.invite-team-mate .dropdown-item.search {
    padding: 1.4rem 1.4rem 1rem;
  }

  .dropdown-menu.invite-team-mate .dropdown-item.search .search-icon {
    color: rgba(141, 162, 183, 0.76) !important;
  }

  .dropdown-menu.invite-team-mate .dropdown-item {
    background: #3e4a57;
  }

  .dropdown-menu.invite-team-mate a.dropdown-item:hover,
  .dropdown-menu.invite-team-mate a.dropdown-item.selected {
    background: #4d5864;
  }

  .dropdown-menu.invite-team-mate .dropdown-item .button {
    color: #f3f3f5;
    background: #495461;
    border-color: transparent;
  }

  .dropdown-menu.invite-team-mate .dropdown-item .button:hover {
    background: #4d5864;
  }

  .dropdown-menu.invite-team-mate .team-member-link-block .status-indicator.offline {
    background: #5d6c7c;
  }

  .dropdown-menu.invite-team-mate .team-member-link-block .team-member-avatar {
    width: 3.4rem;
    height: 3.4rem;
    margin-right: 1rem;
  }

  .dropdown-menu.invite-team-mate .team-member-link-block .team-member-name {
    color: #f3f3f5;
  }

  .dropdown-menu.invite-team-mate .team-member-link-block .team-member-role {
    color: #9fa4ab;
  }

  .dropdown-menu.invite-team-mate .dropdown-item.footer {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-pack: center;
    -ms-flex-pack: center;
    justify-content: center;
    padding: 1.6rem 1.4rem 0.8rem;
    border-top: 0.1rem solid #3e4a57;
  }

  .dropdown-menu.invite-team-mate .dropdown-item.footer .button {
    width: 86%;
  }

  /* ==== Call Numbers Menu Styles ==== */
  .dropdown.call-numbers {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-orient: vertical;
    -webkit-box-direction: normal;
    -ms-flex-direction: column;
    flex-direction: column;
  }

  .dropdown.call-numbers .caller-id-label {
    margin-right: auto;
    margin-bottom: 1.6rem;
    font-weight: var(--font-bold);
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

  .dark-mode .dropdown.call-numbers .caller-id-label {
    color: #fff;
  }

  .dropdown.call-numbers .dropdown-trigger .flag-icon {
    margin-right: 0.8rem;
  }

  .dropdown.call-numbers .dropdown-menu {
    top: 3.4rem;
    left: 0;
    right: auto;
    border-radius: 0.4rem;
    width: 20rem;
  }

  .dropdown-menu .dropdown-content {
    border-radius: 0.4rem;
    padding: 0;
  }

  .dropdown-menu.dropdown-steps.is-opened {
    left: 0;
    right: auto;
  }

  .dropdown-menu.dropdown-steps .dropdown-content {
    height: 200px;
    overflow: auto;
  }

  .dropdown-menu.dial-pad.dark-mode .dropdown-content {
    background: #1b2127;
  }

  .dropdown.is-up.call-numbers .dropdown-menu .dropdown-content {
    border-radius: 0.4rem;
  }

  .dropdown.call-numbers .dropdown-menu.right {
    top: 3.4rem;
    left: auto;
    right: 0;
    border-radius: 0.4rem;
    width: 20rem;
  }

  /* ==== call Options Menu Styles ==== */
  .dropdown-menu.call-options {
    left: 0;
    right: auto;
    width: 16rem;
  }

  /* ==== Number Pad Menu Styles ==== */
  .dropdown .dropdown-menu.number-pad {
    top: 4.8rem;
    right: 1.6rem;
    left: auto;
    width: 28rem;
    background-color: #293645;
    border-radius: 0.4rem;
    border: none;
  }

  .dropdown-menu.number-pad .dropdown-content {
    background-color: transparent;
    padding: 0;
  }

  .dropdown-menu.number-pad .number-pad-wrapper {
    border-radius: 0.4rem;
    padding: 2rem 3.2rem;
  }

  .dropdown-menu.number-pad .number-pad-wrapper .number-input-wrapper {
    margin-bottom: 2.4rem;
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
  }

  .dropdown-menu.number-pad .number-pad-wrapper .flag-icon {
    width: 2.4rem;
    height: 1.6rem;
    margin-right: 1.2rem;
  }

  .dropdown-menu.number-pad .number-pad-wrapper .input-text {
    background-color: transparent;
    border-color: transparent;
    font-size: 1.6rem;
    color: #f3f3f5;
  }

  .dropdown-menu.number-pad .number-pad-wrapper .number-pad-row {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-pack: justify;
    -ms-flex-pack: justify;
    justify-content: space-between;
  }

  .dropdown-menu.number-pad .number-pad-wrapper .number-pad-row:not(:last-child) {
    margin-bottom: 2.4rem;
  }

  .dropdown-menu.number-pad .number-pad-row .number-key {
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
    cursor: pointer;
  }

  .dropdown-menu.number-pad .number-pad-row .number-key-top {
    font-size: 2.4rem;
    color: #f3f3f5;
    background: rgb(26 38 50);
    height: 4rem;
    width: 4rem;
    border-radius: 5rem;
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    -webkit-box-pack: center;
    -ms-flex-pack: center;
    justify-content: center;
    -webkit-transition: background 140ms ease-in-out 0s;
    -o-transition: background 140ms ease-in-out 0s;
    transition: background 140ms ease-in-out 0s;
  }

  .dropdown-menu.number-pad .number-pad-row .number-key:hover .number-key-top {
    background: #393e44;
  }

  .dropdown-menu.number-pad .number-pad-row .number-key-top.no-bg {
    background: transparent;
  }

  .dropdown-menu.number-pad .number-pad-row .number-key-top.for-star {
    font-size: 2.8rem;
    padding-top: 1rem;
  }

  .dropdown-menu.number-pad .number-pad-row .number-key-btm {
    font-size: 1rem;
    color: #afb3b7;
    margin-top: 0.4rem;
  }

  /* ====  Play-speed Menu Styles ==== */
  .dropdown.play-speed {
    -ms-flex-negative: 0;
    flex-shrink: 0;
  }

  .dropdown.play-speed div.dropdown-trigger {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    -webkit-box-pack: center;
    -ms-flex-pack: center;
    justify-content: center;
    margin-left: 0;
  }

  .dropdown.play-speed .dropdown-trigger svg {
    width: 1.3rem;
    height: 1.3rem;
    margin-right: 0.4rem;
  }

  .dropdown.play-speed .dropdown-trigger .play-speed-text {
    font-weight: var(--font-bold);
  }

  .dropdown.play-speed .dropdown-trigger .play-speed-text,
  .dropdown.play-speed .dropdown-trigger path {
    -webkit-transition: all 140ms ease-in-out 0s;
    -o-transition: all 140ms ease-in-out 0s;
    transition: all 140ms ease-in-out 0s;
  }

  .dropdown.play-speed .dropdown-trigger:hover .play-speed-text,
  .dropdown.play-speed .dropdown-trigger:hover path {
    color: var(--link-color-hover);
    fill: var(--link-color-hover);
  }

  .dropdown.play-speed .dropdown-menu.play-speed {
    top: 2.2rem;
    right: -0.3rem;
    width: 12rem;
  }

  /* ==== Choose Workspace Menu Styles ==== */
  .dropdown-menu.choose-workspace {
    top: 8rem;
    left: 1.4rem;
    right: auto;
    width: 40rem;
  }

  .dropdown-menu.choose-workspace .dropdown-menu-body {
    max-height: 38rem;
    min-height: 20rem;
  }

  .dropdown-menu.choose-workspace .workspace-img {
    width: 2.6rem;
    height: 2.6rem;
    border-radius: 50%;
    font-size: 1.25rem;
  }

  .dropdown-menu.choose-workspace .workspace-name {
    display: inline-block;
    max-width: 80%;
    white-space: nowrap;
    overflow: hidden;
    -o-text-overflow: ellipsis;
    text-overflow: ellipsis;
    color: var(--text-color-primary);
  }

  /* ==== Emoji Menu Styles ==== */
  .dropdown.is-up .dropdown-menu.input-emoji {
    left: auto;
    right: 0rem;
    width: 34rem;
  }

  .dropdown.is-up .dropdown-menu.bubble-emoji {
    left: auto;
    right: -4rem;
    width: 34rem;
  }

  .dropdown.is-up .dropdown-menu.reaction-emoji {
    left: auto;
    right: -10rem;
    width: 34rem;
  }

  .conversation-message-owner a {
    color: #000;
  }

  .dropdown-move-link {
    /* transform: translateY(1px); */
    font-weight: bold;
    color: #000515;
    height: 24px;
    width: 24px;
    display: flex;
    align-items: center;
    justify-content: center;
    border-radius: 4px;
  }

  .dropdown-move-link:hover {
    background: #e2e2e2;
  }

  .dropdown-move-link img {
    width: 18px;
  }

  .dropdown.conversation-message-owner .dropdown-trigger a {
    color: #000515;
    font-weight: bold;
  }

  /* ==== Timeline Date Menu Styles ==== */
  .dropdown-menu.timeline-date {
    top: 3.5rem;
    left: 0;
    right: auto;
    width: 26rem;
  }

  .profile-settings-wrapper .dropdown-menu.merge-variables .dropdown-item:not(.inline):last-child {
    padding: 1rem 1.4rem;
  }

  .profile-settings-wrapper .conversation-content-input .fr-toolbar {
    bottom: 0rem !important;
  }
`;
