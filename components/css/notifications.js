import css from "styled-jsx/css";

export default css.global`
  /*
* Prefixed by https://autoprefixer.github.io
* PostCSS: v8.3.6,
* Autoprefixer: v10.3.1
* Browsers: last 4 version
*/

  /* ==== Notification Toast Styles ==== */
  .notification-wrapper {
    position: absolute;
    left: 3.2rem;
    z-index: 1010;
    overflow-y: auto;
    overflow-x: hidden;
    top: 3.2rem;
    max-height: calc(100vh - 3.2rem);
    scrollbar-width: none;
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
  }

  .notification-wrapper.for-calls,
  .notification-wrapper.is-left {
    right: 3.2rem;
    left: unset;
  }

  .notification-wrapper::-webkit-scrollbar {
    display: none;
  }

  .notification-scroller {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-orient: vertical;
    -webkit-box-direction: reverse;
    -ms-flex-direction: column-reverse;
    flex-direction: column-reverse;
    -webkit-box-flex: 1;
    -ms-flex-positive: 1;
    flex-grow: 1;
    margin-top: auto;
    padding-bottom: 3.2rem;
  }

  .notification-wrapper.is-left .notification-scroller {
    -webkit-box-align: end;
    -ms-flex-align: end;
    align-items: flex-end;
  }

  .notification-card {
    background: var(--background-color-dark);
    color: var(--neutral-color);
    min-width: 24rem;
    width: -moz-fit-content;
    width: fit-content;
    width: -webkit-fit-content;
    max-width: 54rem;
    border-radius: 0.6rem;
    margin-top: 1.6rem;
    -webkit-box-shadow: 0px 0px 8px 1px rgba(36, 36, 39, 0.1);
    box-shadow: 0px 0px 8px 1px rgba(36, 36, 39, 0.1);
    position: relative;
  }

  .notification-card .notification-close {
    position: absolute;
    top: 1rem;
    right: 0.8rem;
    cursor: pointer;
    font-size: 1.1rem;
    padding: 0.7rem 0.85rem;
    border-radius: 5rem;
    background: transparent;
    -webkit-transition: background 140ms ease-in-out 0s;
    -o-transition: background 140ms ease-in-out 0s;
    transition: background 140ms ease-in-out 0s;
  }

  .notification-card .notification-close:hover {
    background: #495461;
  }

  .notification-card a {
    color: var(--neutral-color);
  }

  .notification-card a:hover {
    color: #afb3b7;
  }

  .notification-card.for-offline {
    position: absolute;
    background: #fff3f3;
    border: 0.1rem solid var(--accent-color-two);
    color: var(--accent-color-two);
    top: 3.2rem;
    left: 50%;
    z-index: 100;
    margin-top: 0;
    margin-left: -25.6rem;
  }

  .notification-card.msg-sent {
    bottom: 10.4rem;
    right: 3rem;
  }

  .notification-card.for-post-action {
    background: var(--neutral-color);
    color: var(--text-color-primary);
    width: 54rem;
    border: 0.1rem solid var(--text-color-primary);
  }

  .notification-card.for-post-action .notification-card-header {
    background: var(--background-color-primary);
    border-top-left-radius: 0.6rem;
    border-top-right-radius: 0.6rem;
    border-bottom: 0.1rem solid var(--text-color-primary);
    padding: 1.2rem 1.6rem;
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
  }

  .notification-card.for-post-action .notification-card-header .notification-emoji {
    font-size: 1.6rem;
    margin-right: 0.8rem;
  }

  .notification-card.for-post-action .notification-card-header .button {
    margin-left: auto;
  }

  .notification-card.for-post-action .notification-card-body {
    padding: 1.6rem;
    display: -ms-grid;
    display: grid;
    -ms-grid-columns: 1fr 0.8rem 1fr;
    grid-template-columns: repeat(2, 1fr);
    grid-gap: 0.8rem;
  }

  .notification-card.for-post-action .notification-card-body .button {
    -webkit-box-pack: justify;
    -ms-flex-pack: justify;
    justify-content: space-between;
    padding: 0 1.2rem 0 1.6rem;
    height: 3.5rem;
  }

  .notification-card .notification-details-wrapper {
    padding: 1.4rem 4.8rem 1.4rem 1.4rem;
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    line-height: 2rem;
    font-size: 1.3rem;
    color: #fff;
  }

  .notification-card .notification-details-wrapper.has-title {
    display: block;
  }

  .notification-card .notification-details-wrapper .notification-title {
    margin-bottom: 0.8rem;
  }

  .notification-card.for-incoming-call {
    border-bottom-left-radius: 0.5rem;
    border-bottom-right-radius: 0.5rem;
    width: 43rem;
  }

  .notification-card.for-upgrade .notification-details-wrapper .button.is-success {
    margin-left: 1.6rem;
    background-color: #6ece9d;
    color: #000515;
    height: 3.2rem;
  }

  .notification-card.for-upgrade .notification-close {
    top: 1.7rem;
  }

  .notification-card.for-upgrade .notification-details-wrapper .button.is-success:hover {
    background-color: #6ece9cef;
    color: #000515;
  }

  .notification-card.for-incoming-call .notification-details-wrapper {
    padding: 1.4rem;
  }

  .notification-card.for-incoming-call .progress {
    width: 100%;
    height: 0.3rem;
    border-radius: 6rem;
    border-top-left-radius: 0;
    border-top-right-radius: 0;
    margin-bottom: 0 !important;
  }

  .notification-card.for-incoming-call .progress::-webkit-progress-bar {
    background-color: #e8ecf1;
  }

  .notification-card.for-incoming-call .progress::-webkit-progress-value {
    background-color: #e67e22;
    border-radius: 30rem;
  }

  .notification-card.for-incoming-call .progress::-moz-progress-bar {
    background-color: #e67e22;
  }

  .notification-card.for-incoming-call .progress::-ms-fill {
    background-color: #e67e22;
    border: none;
  }

  .notification-card .notification-details {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    width: 100%;
  }

  .notification-card .notification-details-wrapper .caller-details {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-orient: vertical;
    -webkit-box-direction: normal;
    -ms-flex-direction: column;
    flex-direction: column;
  }

  .notification-card .notification-details-wrapper .caller-details-head {
    width: 12rem;
    white-space: nowrap;
    overflow: hidden;
    -o-text-overflow: ellipsis;
    text-overflow: ellipsis;
  }

  .notification-card .notification-details-wrapper .caller-name {
    width: 12rem;
    white-space: nowrap;
    overflow: hidden;
    -o-text-overflow: ellipsis;
    text-overflow: ellipsis;
  }

  .notification-card .notification-details-wrapper .notification-img {
    height: 4.2rem;
    width: 4.2rem;
    border-radius: 0.4rem;
    margin-right: 1.6rem;
  }

  .notification-card .notification-details-wrapper .call-actions {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    margin-left: auto;
  }

  .notification-card .notification-details-wrapper .call-action {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    -webkit-box-pack: center;
    -ms-flex-pack: center;
    justify-content: center;
    height: 4rem;
    width: 4rem;
    cursor: pointer;
    border-radius: 0.6rem;
    -webkit-transition: background-color 140ms ease-in-out 0s;
    -o-transition: background-color 140ms ease-in-out 0s;
    transition: background-color 140ms ease-in-out 0s;
  }

  .notification-card .notification-details-wrapper .call-action:not(:last-of-type) {
    margin-right: 1.4rem;
  }

  .notification-card .notification-details-wrapper .call-action.accept-call {
    background: var(--accent-color);
  }

  .notification-card .notification-details-wrapper .call-action.accept-call:hover {
    background: #3a9861;
  }

  .notification-card .notification-details-wrapper .call-action.accept-call:active {
    background: var(--accent-color);
    -webkit-box-shadow: 0 0 0 0.125em rgba(39, 174, 96, 0.25);
    box-shadow: 0 0 0 0.125em rgba(39, 174, 96, 0.25);
  }

  .notification-card .notification-details-wrapper .call-action.send-msg,
  .notification-card .notification-details-wrapper .call-action.ignore-call,
  .notification-card .notification-details-wrapper .call-action.log-call {
    color: #f3f3f5;
  }

  .notification-card .notification-details-wrapper .call-action.log-call {
    width: 8rem;
  }

  .notification-card .notification-details-wrapper .call-action.send-msg:hover,
  .notification-card .notification-details-wrapper .call-action.ignore-call:hover,
  .notification-card .notification-details-wrapper .call-action.log-call:hover {
    background: #4d5864;
  }

  .notification-card .notification-details-wrapper .call-action.send-msg:active,
  .notification-card .notification-details-wrapper .call-action.ignore-call:active,
  .notification-card .notification-details-wrapper .call-action.log-call:active {
    background: #495461;
    -webkit-box-shadow: 0 0 0 0.125em rgba(50, 115, 220, 0.25);
    box-shadow: 0 0 0 0.125em rgba(50, 115, 220, 0.25);
  }

  .notification-card .notification-details-wrapper .call-action.send-msg.disabled:hover,
  .notification-card .notification-details-wrapper .call-action.ignore-call.disabled:hover,
  .notification-card .notification-details-wrapper .call-action.log-call.disabled:hover,
  .notification-card .notification-details-wrapper .call-action.send-msg.disabled:active,
  .notification-card .notification-details-wrapper .call-action.ignore-call.disabled:active,
  .notification-card .notification-details-wrapper .call-action.log-call.disabled:active {
    background: #495461;
    cursor: default;
    -webkit-box-shadow: unset;
    box-shadow: unset;
  }

  .notification-card .notification-details-wrapper .call-action.accept-call.disabled:hover {
    background: var(--accent-color);
    cursor: default;
    -webkit-box-shadow: unset;
    box-shadow: unset;
  }

  .notification-card .undo-link {
    margin-left: auto;
    font-weight: var(--font-bold);
    color: var(--neutral-color);
  }

  .notification-card .notification-footer {
    height: 4rem;
    -ms-flex-negative: 0;
    flex-shrink: 0;
    padding: 0 1.4rem;
    border-bottom-left-radius: 0.4rem;
    border-bottom-right-radius: 0.4rem;
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    -webkit-box-pack: end;
    -ms-flex-pack: end;
    justify-content: flex-end;
    background: #293645;
  }

  .notification-card .notification-footer .button {
    margin-left: 0.8rem;
  }

  .notification-card .notification-footer .button.is-link {
    color: #f3f3f5;
    background: #495461;
    border-color: transparent;
  }

  .notification-card .notification-footer .button.is-link:hover {
    background: #515e6d;
  }

  .notification-card .notification-footer .button.is-outlined {
    color: #f3f3f5;
    background: transparent;
    border: 0.2rem solid #495461;
  }

  .notification-card .notification-footer .button.is-outlined:hover {
    color: #f3f3f5;
    border-color: #515e6d;
  }

  .notification-card .notification-footer .button.is-outlined:focus:not(:active) {
    color: #f3f3f5;
  }

  .notification-card .dropdown-menu.snooze-dropdown a.dropdown-item {
    margin-bottom: 0;
    border-radius: 0px;
  }

  .notification-card .dropdown-menu.snooze-dropdown .dropdown-content .dropdown-menu-body {
    padding-bottom: 0.8rem;
  }

  .notification-card .dropdown-item.dropdown.is-up {
    position: relative;
  }

  .notification-card .dropdown-item.dropdown.is-up .dropdown-menu {
    width: calc(100% - 2.4rem);
    position: absolute !important;
    margin: 0 1.2rem;
  }

  .notification-card .dropdown-item .buttons .button {
    width: 49%;
    border-style: solid !important;
    height: 3.5rem;
  }

  .notification-card .dropdown-item .buttons .button:nth-child(2) {
    background: var(--accent-color);
    border-color: var(--accent-color) !important;
    color: #fff !important;
  }

  .notification-card .dropdown-item.dropdown.is-up .dropdown-content {
    background-color: #1a2632;
  }

  .notification-card .dropdown-item .buttons {
    -webkit-box-pack: justify;
    -ms-flex-pack: justify;
    justify-content: space-between;
    padding-top: 0.8rem;
    padding-left: 1.2rem;
    padding-right: 1.2rem;
  }

  .notification-card .dropdown-menu.snooze-dropdown a.dropdown-item .fa-check {
    display: none;
  }

  .notification-card .dropdown-menu.snooze-dropdown a.dropdown-item.active .fa-check {
    display: inline;
  }

  .notification-card .dropdown-menu.snooze-dropdown a.dropdown-item.active,
  .notification-card .dropdown-menu.snooze-dropdown a.dropdown-item:hover {
    background: #4d5864;
    font-weight: 900;
  }

  .notification-slide-down .dropdown-menu.assign-conversation {
    position: relative;
    top: 0;
    width: 100%;
    margin: auto;
    -webkit-box-shadow: none;
    box-shadow: none;
    border: none;
  }

  .notification-slide-down .dropdown-menu.is-dark .dropdown-content {
    background-color: var(--background-color-dark);
  }

  .notification-slide-down .dropdown-menu.is-dark .input-textarea {
    background-color: #1a2632;
    border-color: #515e6d;
    color: var(--neutral-color);
  }

  .notification-slide-down .dropdown-menu.is-dark .input-text {
    background-color: #1a2632;
    border-color: #515e6d;
    color: var(--neutral-color);
  }

  .notification-slide-down .dropdown-menu.is-dark .input-text:hover,
  .notification-slide-down .dropdown-menu.is-dark .input-textarea:hover {
    background-color: #1a2632;
    border: 2px solid #fff;
  }

  .embed-code-wrapper .input-group .input-text:focus {
    background-color: var(--background-color-dark) !important;
    border-color: var(--neutral-color);
  }

  .notification-wrapper p.is-flexed {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    color: #fff;
  }

  .notification-wrapper p.is-flexed img {
    margin-right: 0.8rem;
  }
`;
