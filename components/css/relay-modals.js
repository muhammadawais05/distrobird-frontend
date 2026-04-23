import css from "styled-jsx/css";

export default css.global`
  /*
* Prefixed by https://autoprefixer.github.io
* PostCSS: v8.3.6,
* Autoprefixer: v10.3.1
* Browsers: last 4 version
*/

  /* ==== Distrobird Modal Styles ==== */
  .relay-modal-wrapper {
    position: fixed;
    top: 0;
    left: 0;
    background: rgba(27, 32, 39, 0.5);
    width: 100%;
    height: 100vh;
    z-index: 1000;
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    -webkit-box-pack: center;
    -ms-flex-pack: center;
    justify-content: center;
    font-size: 1.3rem;
  }

  .relay-modal {
    border: 0.1rem solid var(--border-color-primary);
    border-radius: 0.6rem;
    background: var(--neutral-color);
    width: 55rem;
    max-height: 95%;
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-orient: vertical;
    -webkit-box-direction: normal;
    -ms-flex-direction: column;
    flex-direction: column;
    padding: 0 !important;
    overflow: visible;
  }

  .relay-modal.new {
    width: 490px;
  }

  .relay-modal.new.extended {
    width: 600px;
  }

  .relay-modal.new.extended.dark {
    background: #000515;
    border: 0.1rem solid #000515;
  }

  .relay-modal.has-video {
    position: relative;
    background-color: #1f1f1f;
    border: 0;
    border-radius: 8px;
    min-width: 102rem;
  }

  video.relay-vids {
    position: relative;
    width: 100%;
    border-radius: 6px;
  }

  .relay-modal .buy-numbers-field-group {
    padding: 1.6rem 3rem 0 3rem;
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: end;
    -ms-flex-align: end;
    align-items: flex-end;
    -webkit-box-pack: start;
    -ms-flex-pack: start;
    justify-content: flex-start;
    display: none;
  }

  .relay-modal .buy-numbers-field-group.is-opened {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
  }

  .buy-numbers-field-group .dropdown-menu.lg-filter-options.right {
    border-radius: 0.4rem;
    padding: 0;
    width: 18rem;
    top: 2.5rem;
    left: 0;
  }

  .buy-numbers-field-group .dropdown-menu.lg-filter-options.right .dropdown-item.is-active {
    background: #f5f5f5;
  }

  .relay-modal .dropdown input[type="checkbox"] {
    position: absolute;
    right: 0.8rem;
  }

  .relay-modal .buy-numbers-field-group.basic .input-group {
    -webkit-box-flex: 0.3;
    -ms-flex: 0.3;
    flex: 0.3;
    padding-right: 1.6rem;
  }

  .relay-modal .buy-numbers-field-group.basic .input-group.is-fullwidth {
    flex: 0.625;
    padding-right: 0;
  }

  .relay-modal .buy-numbers-preview .relay-modal-table .relay-modal-table-row.selected {
    background: #f5f5f5;
  }

  .relay-modal .buy-numbers-field-group.basic .input-group:nth-child(3) {
    -webkit-box-flex: 0.2;
    -ms-flex: 0.2;
    flex: 0.2;
    padding-right: 1.6rem;
  }

  .relay-modal .buy-numbers-field-group.advanced .input-group {
    -webkit-box-flex: 0.5;
    -ms-flex: 0.5;
    flex: 0.5;
    padding-right: 1.6rem;
  }

  .relay-modal .buy-numbers-field-group.advanced .input-group.dropdown label {
    cursor: pointer;
    margin-bottom: 0;
  }

  .relay-modal .buy-numbers-field-group.advanced .input-group:nth-child(1) {
    -webkit-box-flex: 1;
    -ms-flex: 1;
    flex: 1;
    align-self: flex-start;
  }

  .relay-modal .buy-numbers-field-group.advanced .input-group:nth-child(3) {
    -webkit-box-flex: 0.3;
    -ms-flex: 0.3;
    flex: 0.3;
    padding-right: 1.6rem;
  }

  .relay-modal .buy-numbers-field-group.advanced .input-group:nth-child(5) {
    -webkit-box-flex: 0.3;
    -ms-flex: 0.3;
    flex: 0.3;
    padding-right: 0;
    align-self: flex-end;
  }

  .relay-modal .buy-numbers-joint-input-container {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
  }

  .relay-modal .buy-numbers-input-group-container .modal-form-tag {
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
    -ms-flex-negative: 0;
    flex-shrink: 0;
    height: 68vh;
  }

  .modal-divider {
    margin: 0 -2.4rem 0 -3rem;
    background-color: var(--border-color-primary);
    height: 0.1rem;
    -ms-flex-negative: 0;
    flex-shrink: 0;
  }

  .relay-modal.choose-group-segment-modal,
  .relay-modal.refund-customer-modal,
  .relay-modal.balance-topup-modal,
  .relay-modal.add-contact-modal,
  .relay-modal.request-payment-modal {
    width: 60rem;
  }

  .relay-modal.create-automation-modal {
    width: 68rem;
  }

  .relay-modal.create-automation-modal .input-group .input-sub-group {
    margin: 0;
  }

  .relay-modal.campaign-summary-modal,
  .relay-modal.delete-team-member-modal,
  .relay-modal.start-from-scratch-modal,
  .relay-modal.integrations-modal,
  .relay-modal.routing-order-modal,
  .relay-modal.verification-preference-modal,
  .relay-modal.send-to-teammember-modal {
    width: 64rem;
  }

  .relay-modal.manual-send-modal {
    width: 64rem;
    max-height: 64rem;
  }

  .relay-modal.add-channel-modal {
    width: 64rem;
    max-height: 64rem;
  }

  .relay-modal.charge-customer-modal,
  .relay-modal.confirmation-modal.short,
  .relay-modal.change-payment-method-modal,
  .relay-modal.add-payment-method-modal {
    width: 46rem;
  }

  .relay-modal.outbound-call-modal {
    width: 40rem;
  }

  .relay-modal.inbound-call-modal {
    width: 28rem;
    border: none;
  }

  .relay-modal.compose-message-modal {
    width: 72rem;
    background: transparent;
    border: none;
  }

  .relay-modal.import-csv-modal {
    width: 80rem;
    max-width: 96rem;
    height: 72rem;
    max-height: 88%;
  }

  .relay-modal.invite-team-modal {
    height: 60rem;
    max-height: 88%;
  }

  .relay-modal.embed-form-modal,
  .relay-modal.campaign-experiment-modal,
  .relay-modal.create-macro-modal,
  .relay-modal.import-ngp-list,
  .relay-modal.map-attributes-modal {
    width: 96rem;
    max-width: 96rem;
  }

  .relay-modal.welcome-modal {
    width: 80rem;
    height: 62rem;
    max-height: 88%;
  }

  .relay-modal.welcome-modal--wider {
    width: 101rem;
    height: 90vh;
  }

  .relay-modal.choose-template-modal {
    width: 88rem;
    max-height: 80%;
  }

  .relay-modal.pay-sub-modal {
    width: 88rem;
    max-height: 88%;
  }

  .relay-modal.start-sub-modal {
    width: 68rem;
    height: 80rem;
    max-height: 88%;
  }

  .relay-modal.start-sub-modal.edit-plan-modal {
    width: 68rem;
    height: auto;
    max-height: 88%;
  }

  .relay-modal.buy-numbers-modal {
    width: 104rem;
    max-width: 104rem;
    height: 88%;
    max-height: 64rem;
  }

  .relay-modal.create-rule-modal {
    width: 88%;
    max-width: 140rem;
    height: 80rem;
    max-height: 88%;
  }

  .relay-modal .relay-modal-header {
    height: 5.6rem;
    -ms-flex-negative: 0;
    flex-shrink: 0;
    padding: 0 3rem;
    border-top-left-radius: 0.5rem;
    border-top-right-radius: 0.5rem;
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    font-family: Atlas, sans-serif, Helvetica, sans-serif;
  }

  .relay-modal .relay-modal-header-extented {
    position: relative;
  }

  .relay-modal .relay-modal-header-extented .close-button {
    position: absolute;
    top: 50%;
    -webkit-transform: translateY(-50%);
    -ms-transform: translateY(-50%);
    transform: translateY(-50%);
    right: 3rem;
    z-index: 22;
  }

  .relay-modal .custom-tab-container {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    background: #fff;
    -webkit-box-pack: start;
    -ms-flex-pack: start;
    justify-content: flex-start;
    -webkit-box-align: end;
    -ms-flex-align: end;
    align-items: flex-end;
    border-bottom: 1px solid #bdbdbd;
    height: 5.5rem;
    width: calc(100% - 6rem);
  }

  .relay-modal.has-video .relay-modal-header {
    position: absolute;
    top: 0;
    right: 0;
    z-index: 22;
    width: 100%;
  }

  .relay-modal .relay-modal-header-text {
    font-size: 1.8rem;
    font-weight: var(--font-black);
    display: flex;
    align-items: center;
  }

  .relay-modal .relay-modal-header.new-ui .relay-modal-header-text {
    margin: 0 auto;
    letter-spacing: -1px;
  }

  .relay-modal .relay-modal-header.new-ui {
    border-bottom: 1px solid #bdbdbd;
    padding: 0;
    margin: 0 3rem;
  }

  .relay-modal .relay-modal-header-text.has-icon {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
  }

  .relay-modal .relay-modal-header-text .info-icon {
    width: 2rem;
    margin-right: 0.4rem;
    margin-top: 0.6rem;
    margin-left: -0.4rem;
  }

  .relay-modal .relay-modal-footer-text {
    padding: 0.2rem 1.2rem;
    background: var(--background-color-primary);
    border: 0.1rem solid var(--border-color-primary);
    border-radius: 5rem;
    font-weight: var(--font-bold);
  }

  .relay-modal .relay-modal-header-subtext,
  .relay-modal .relay-modal-footer-subtext {
    padding: 0.2rem 1.4rem;
    background: var(--background-color-primary);
    border: 0.1rem solid var(--border-color-button);
    border-radius: 5rem;
    margin-left: auto;
    font-size: 1.1rem;
    font-weight: var(--font-bold);
    color: var(--text-color-secondary);
  }

  .relay-modal .close-button,
  .close-button {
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
  }

  .close-button.dark {
    background: url(/images/close-white.svg) no-repeat center;
    cursor: pointer;
    -webkit-filter: invert(42%) sepia(7%) saturate(423%) hue-rotate(173deg) brightness(90%) contrast(87%);
    filter: invert(42%) sepia(7%) saturate(423%) hue-rotate(173deg) brightness(90%) contrast(87%);
    min-width: 2rem;
    min-height: 2rem;
  }

  .relay-modal .close-button.dark {
    margin-left: auto;
    min-width: 2.4rem;
    min-height: 2.4rem;
    width: 2.4rem;
    height: 2.4rem;
    background: url(/images/close-white.svg) no-repeat center;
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

  .relay-modal .close-button.new {
    position: absolute;
    right: 0;
  }

  .relay-modal-header.new-ui .close-button {
    position: absolute;
    background-color: rgb(224 224 224 / 16%);
    border-radius: 50%;
  }

  .relay-modal .close-button:hover {
    -webkit-filter: unset;
    filter: unset;
    cursor: pointer;
  }

  .relay-modal .button.is-right {
    margin-left: auto;
  }

  .relay-modal .button.is-right + .close-button,
  .relay-modal .relay-modal-header-subtext + .close-button {
    margin-left: 0.8rem;
  }

  .relay-modal .relay-modal-body .close-button {
    margin-top: -1.6rem;
    margin-bottom: 0.8rem;
  }

  .relay-modal.has-video .relay-modal-header .close-button {
    border-radius: 50%;
  }

  .relay-modal.has-video .relay-modal-header .close-button.centered {
    height: 48px;
    width: 48px;
    border-radius: 6px;
    background: #000515;
    display: flex;
    justify-content: center;
    align-items: center;
    position: fixed;
    filter: none;
    top: 16px;
    right: 36px;
  }

  .relay-modal.has-video .relay-modal-header .close-button.centered:hover {
    background: rgba(0, 0, 0, 0.782);
  }

  .relay-modal.has-video .relay-modal-header .close-button.centered svg path {
    fill: #fff;
  }

  .relay-modal.has-video .relay-modal-body .close-button {
    border-radius: 50%;
    position: absolute;
    right: 16px;
    top: 24px;
  }

  .relay-modal-body.no-scroll {
    overflow: visible !important;
  }

  .relay-modal.has-video .relay-modal-body .minimize-button {
    position: absolute;
    right: 34px;
    top: -16px;
    height: 24px;
    width: 24px;
    position: relative;
    left: 82%;
    display: flex;
    align-items: center;
    cursor: pointer;
  }

  .relay-modal.has-video .relay-modal-body .minimize-button:after {
    content: "";
    height: 2px;
    width: 100%;
    content: "";
    height: 3px;
    width: 14px;
    background: rgba(51, 51, 51, 0.685);
    display: block;
    border-radius: 4px;
  }

  .relay-modal.has-video .relay-modal-body .minimize-button:hover:after {
    background: rgba(51, 51, 51, 1);
  }

  .relay-modal .progress-nav-wrapper {
    height: 5.6rem;
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    -webkit-box-pack: start;
    -ms-flex-pack: start;
    justify-content: flex-start;
    padding: 0 3rem;
    -ms-flex-negative: 0;
    flex-shrink: 0;
  }

  .relay-modal .progress-nav-wrapper .progress-nav {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
  }

  .relay-modal .progress-nav-wrapper .progress-nav:not(:last-child) {
    margin-right: 4rem;
  }

  .relay-modal .progress-nav-wrapper.is-small .progress-nav:not(:last-child) {
    margin-right: 2rem;
  }

  .relay-modal .progress-nav .progress-nav-status {
    width: 2.8rem;
    height: 2.8rem;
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
    background: var(--background-color-primary);
    color: var(--text-color-secondary);
    margin-right: 1rem;
    font-weight: var(--font-bold);
  }

  .relay-modal .progress-nav.current .progress-nav-status {
    background: #000515;
    color: var(--neutral-color);
  }

  .relay-modal.start-sub-modal .progress-nav .progress-nav-status {
    background: transparent;
    border: 2px solid #e0e0e0;
    font-weight: var(--font-bold);
  }

  .relay-modal.start-sub-modal .progress-nav.current .progress-nav-status {
    background: transparent;
    color: #000515;
    border: 2px solid #000515;
    font-weight: var(--font-bold);
  }

  .relay-modal .progress-nav.done .progress-nav-status {
    background: #000515;
    color: var(--neutral-color);
  }

  .relay-modal .progress-nav .progress-nav-name {
    color: var(--text-color-secondary);
    font-size: 1.2rem;
  }

  .relay-modal .progress-nav.current .progress-nav-name,
  .relay-modal .progress-nav.done .progress-nav-name {
    color: var(--text-color-primary);
    font-weight: bold;
  }

  .relay-modal .tabs {
    font-size: 1.2rem;
    margin: 1.6rem 0 0;
    -ms-flex-negative: 0;
    flex-shrink: 0;
  }

  .relay-modal .tabs ul {
    border-bottom-color: var(--border-color-primary);
  }

  .relay-modal .tabs a {
    border-bottom-color: transparent;
    color: #637282;
    padding: 0.5em 0.3em;
    margin-right: 1.4em;
  }

  .relay-modal .tabs a:hover {
    border-bottom-color: transparent;
    color: var(--primary-color);
  }

  .relay-modal .tabs .is-active a {
    border-bottom-color: var(--primary-color);
    color: var(--primary-color);
  }

  .relay-modal .group-segment-select {
    padding: 3rem 3rem 0;
  }

  .relay-modal .macro-search-wrapper {
    padding: 0.6rem 3rem 1.4rem;
  }

  .relay-modal .macro-select-preview-wrapper {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-pack: justify;
    -ms-flex-pack: justify;
    justify-content: space-between;
    width: 100%;
    overflow: hidden;
  }

  .relay-modal .macro-select-wrapper.relay-modal-body.form-body {
    width: 46%;
    padding: 0 0 3rem 3rem;
    margin-right: 2rem;
  }

  .relay-modal .macro-preview-wrapper {
    width: 56%;
    padding: 0 3rem 3rem 0;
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

  .relay-modal .macro-preview-wrapper .macro-name {
    font-weight: var(--font-bold);
    margin-bottom: 1.6rem;
  }

  .relay-modal .macro-preview-wrapper .macro-stats-wrapper {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
  }

  .relay-modal .macro-preview-wrapper .macro-stats {
    margin-right: 1.6rem;
  }

  .relay-modal .macro-preview-wrapper .stats-count {
    font-weight: var(--font-bold);
  }

  .relay-modal .macro-preview-wrapper .macro-preview-section {
    margin-top: 0.8rem;
    width: 100%;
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
    overflow-y: auto;
    background-color: whitesmoke;
    border: 0.1rem solid var(--border-color-primary);
    border-radius: 0.4rem;
    padding: 1.6rem;
  }

  .relay-modal .macro-preview-section .sequence-step-wrapper:not(:last-of-type) {
    margin-bottom: 1.6rem;
  }

  .relay-modal .macro-preview-section .sequence-step-head {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    -webkit-box-pack: justify;
    -ms-flex-pack: justify;
    justify-content: space-between;
    margin-bottom: 0.8rem;
    cursor: pointer;
  }

  .relay-modal .macro-preview-section .sequence-step-head-text {
    font-weight: var(--font-bold);
    font-size: 1.3rem;
  }

  .relay-modal .macro-preview-section .sequence-step-label {
    padding: 0.1rem 0.8rem;
    background: var(--background-color-primary);
    border: 0.1rem solid var(--border-color-button);
    color: var(--text-color-secondary);
    border-radius: 5rem;
    font-size: 1.1rem;
    font-weight: var(--font-regular);
    margin-left: auto;
  }

  .relay-modal .macro-preview-section .macro-variable {
    font-style: italic;
  }

  .relay-modal .input-group:last-child {
    margin-bottom: 0;
    /* max-width: 500px; */
    align-self: flex-end;
  }

  .relay-modal .input-group:last-child .button {
    margin-bottom: 0 !important;
  }

  .relay-modal .input-group.inset {
    margin-top: 1.2rem;
  }

  .relay-modal .input-sub-group.singline {
    margin-bottom: 0;
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-pack: justify;
    -ms-flex-pack: justify;
    justify-content: space-between;
  }

  .relay-modal .input-sub-group.inline {
    padding-left: 2.2rem;
  }

  .relay-modal .modal-separator.is-divider {
    width: 100%;
    background-color: var(--border-color-button);
    color: var(--text-color-secondary);
    margin-top: -0.8rem;
  }

  .relay-modal .modal-separator.is-divider[data-content]::after {
    padding: 0rem 1.8rem;
    background: var(--neutral-color);
    color: var(--text-color-secondary);
    font-size: 1.3rem;
  }

  .relay-modal .control {
    margin: 0.8rem 0;
  }

  .relay-modal.charge-customer-modal .control {
    margin: 0 0 0.8rem;
  }

  .relay-modal.create-rule-modal .control {
    margin: 0;
  }

  .relay-modal .input.search-field {
    -webkit-box-shadow: none;
    box-shadow: none;
    background-color: var(--neutral-color);
    border-color: var(--border-color-button);
    border-radius: 0.2rem;
    font-size: 1.3rem;
    height: 3.2rem;
    border-radius: 5rem;
    padding: 0.2rem 1rem 0.4rem 4.2rem !important;
    -webkit-transition: background-color 140ms ease-in-out 0s, border-color 140ms ease-in-out 0s;
    -o-transition: background-color 140ms ease-in-out 0s, border-color 140ms ease-in-out 0s;
    transition: background-color 140ms ease-in-out 0s, border-color 140ms ease-in-out 0s;
  }

  .relay-modal .input.search-field::-webkit-input-placeholder {
    color: #999;
  }

  .relay-modal .input.search-field::-moz-placeholder {
    color: #999;
  }

  .relay-modal .input.search-field:-ms-input-placeholder {
    color: #999;
  }

  .relay-modal .input.search-field::-ms-input-placeholder {
    color: #999;
  }

  .relay-modal .input.search-field::placeholder {
    color: #999;
  }

  .relay-modal .search-icon {
    top: 0.3rem !important;
    margin-left: 0.5em;
    color: #62676dd4 !important;
    font-size: 1.2rem !important;
  }

  .relay-modal .input.search-field:focus,
  .relay-modal .input.search-field:active {
    border: 2px solid #000515;
    -webkit-box-shadow: none;
    box-shadow: none;
    background-color: var(--background-color-primary);
  }

  .relay-modal .unlink-template-notification {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    -webkit-box-pack: justify;
    -ms-flex-pack: justify;
    justify-content: space-between;
    background: #fff4eb;
    border-radius: 0.6rem;
    border: 0.1rem solid #e67e22;
    padding: 1.4rem 2rem 1.4rem 1.4rem;
    line-height: 2rem;
    margin: 2rem 3rem 0 3rem;
    align-self: flex-start;
    position: relative;
  }

  .relay-modal .unlink-template-notification.adjust {
    margin: 2.4rem 0 3rem 0;
    padding: 1rem 2rem;
  }

  .relay-modal .unlink-template-notification.adjusted {
    margin: 0rem 0 1.4rem 0;
    padding: 1rem 2rem;
  }

  .relay-modal .unlink-template-notification.wide {
    margin: 2rem 0rem 0 0rem;
  }

  .relay-modal .unlink-template-notification.inline {
    padding: 1.4rem 2rem 1.4rem 1.4rem;
    margin: 0 0 1.6rem;
  }

  .relay-modal .unlink-template-notification .unlink-msg-wrapper .tooltip-text {
    text-align: left;
  }

  .relay-modal .unlink-template-notification .unlink-msg-wrapper .tooltip-text .tooltip-group {
    transform: translateY(6px);
  }

  .relay-modal .bottom-notification {
    background: var(--background-color-primary);
    border: 0.1rem solid var(--border-color-primary);
    padding: 1.6rem;
    border-radius: 0.6rem;
    line-height: 2rem;
  }

  .relay-modal .unlink-template-notification + .relay-modal-body.form-body {
    padding-top: 2.4rem;
  }

  .relay-modal .unlink-template-notification .unlink-msg-wrapper p {
    text-align: left;
  }

  .relay-modal .unlink-template-notification a,
  .relay-modal .bottom-notification a,
  .relay-modal .unlink-template-notification .notification-em {
    font-weight: var(--font-bold);
  }

  .relay-modal .unlink-template-notification .notification-close {
    position: absolute;
    top: 0.8rem;
    right: 0.8rem;
    cursor: pointer;
    font-size: 1.1rem;
    padding: 0.2rem;
  }

  .relay-modal .enrich-data-table.for-validation.input-group ~ .unlink-template-notification {
    margin-left: 3rem;
  }

  .relay-modal .relay-modal-body.form-body {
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
    overflow-y: auto;
    margin: 0;
    font-size: 1.3rem;
    padding: 2.4rem 3rem;
    position: relative;
  }

  .relay-modal .relay-modal-body.form-body.pb {
    padding: 0;
    padding-bottom: 3rem;
  }

  .relay-modal .relay-modal-body.form-body.no-gutter {
    padding: 0;
    overflow-y: hidden;
  }

  .relay-modal.has-video .relay-modal-body.video-body {
    padding: 0;
    background-color: #1d1d1d;
    border-radius: 6px;
  }

  .relay-modal.choose-group-segment-modal .relay-modal-body.form-body {
    padding-top: 2rem;
  }

  .relay-modal .relay-modal-body.conversation-content-wrapper {
    padding: 2rem 3rem;
    width: 100%;
    overflow-y: visible;
  }

  .relay-modal.compose-message-modal .relay-modal-body.conversation-content-wrapper {
    padding: 0;
    width: 100%;
    overflow-y: unset;
    max-height: unset;
  }

  .relay-modal .conversation-content-wrapper .button-tab-group {
    margin-bottom: 2.4rem;
  }

  .relay-modal .conversation-content-wrapper .macro-details-form {
    width: 50%;
    margin-bottom: 2rem;
  }

  .relay-modal .conversation-content-wrapper .macro-details-form.grouped {
    margin-bottom: 2rem;
    display: grid;
    grid-template-columns: 0.5fr 0.5fr;
    grid-gap: 24px;
    width: 100%;
  }

  .relay-modal .conversation-content-wrapper .macro-details-form.full {
    width: 100%;
  }

  .relay-modal .macro-details-form .input-group {
    margin-bottom: 2rem;
  }

  .relay-modal.start-from-scratch-modal .campaign-type-select {
    padding: 1rem 0 2rem;
  }

  .relay-modal .conversation-content-input {
    margin: 0;
    margin-bottom: 2rem;
  }

  .relay-modal.compose-message-modal .conversation-content-input {
    margin: 0;
    margin-bottom: 0;
    -webkit-box-shadow: none;
    box-shadow: none;
    border-color: var(--border-color-button);
  }

  .relay-modal .email-details-input-group.input-group {
    display: block !important;
  }

  .relay-modal .email-details-wrapper .email-details-input-group.input-group {
    transform: translateX(-2rem);
  }

  .relay-modal .email-details-input-group.input-group .error-text {
    margin-top: 0;
    margin-left: auto;
    text-align: left;
    margin-bottom: 8px;
    position: absolute;
    top: -25px;
    text-align: right;
    left: 20px;
  }

  .relay-modal .email-details-input-group.input-group .email-details-input {
    border-color: transparent;
    height: 2rem;
    width: 78%;
    background: transparent;
    color: var(--text-color-primary);
  }

  .relay-modal .email-details-input-group.input-group .email-details-input:active,
  .relay-modal .email-details-input-group.input-group .email-details-input:focus {
    -webkit-box-shadow: none;
    box-shadow: none;
    outline: none;
  }

  .relay-modal .conversation-content-input .input-textarea {
    font-size: 1.4rem;
  }

  .relay-modal .conversation-content-input .send-shortcut,
  .relay-modal .relay-modal-footer .send-shortcut {
    color: var(--text-color-secondary);
    font-size: 1.3rem;
  }

  .relay-modal.import-csv-modal .relay-modal-body.form-body,
  .relay-modal.embed-form-modal .relay-modal-body.form-body,
  .relay-modal.campaign-summary-modal .relay-modal-body.form-body,
  .relay-modal.campaign-experiment-modal .relay-modal-body,
  .relay-modal.map-attributes-modal .relay-modal-body,
  .relay-modal.send-to-teammember-modal .relay-modal-body,
  .relay-modal.post-action-modal .relay-modal-body {
    text-align: center;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
  }

  .relay-modal.manual-send-modal .relay-modal-body {
    overflow: unset;
  }

  .relay-modal.import-csv-modal form {
    overflow: auto;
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

  .relay-modal .relay-modal-body .relay-modal-info {
    line-height: 1.8;
    margin-bottom: 2rem;
    color: #333;
    font-size: 1.4rem;
    text-align: left;
    align-self: flex-start;
  }

  .relay-modal .relay-modal-body .relay-modal-info.tag-block,
  .relay-modal .relay-modal-body .relay-modal-info.tag-block:hover {
    background: #f2f2f2;
  }

  .relay-modal .relay-modal-body .relay-modal-info.gutter {
    padding-left: 3rem;
    padding-right: 3rem;
  }

  .relay-modal .relay-modal-body .relay-modal-info.small {
    font-size: 1.2rem;
    color: #4f4f4f;
  }

  .relay-modal .relay-modal-body .relay-modal-info.has-text {
    background: #fff4eb;
    border: 0.1rem solid #e67e22;
    border-radius: 0.6rem;
    padding: 1rem 1.6rem;
  }

  .relay-modal.confirmation-modal .relay-modal-body .relay-modal-info {
    margin-bottom: 0;
  }

  .relay-modal.manual-send-modal .relay-modal-body .recipient-name {
    font-weight: var(--font-bold);
  }

  .relay-modal .relay-modal-body .campaign-experiment-stats-wrapper {
    line-height: 2rem;
    margin-bottom: 1.6rem;
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
  }

  .relay-modal .relay-modal-body .campaign-experiment-stats:not(:last-of-type) {
    margin-right: 3.4rem;
  }

  .relay-modal .relay-modal-body .campaign-experiment-details-head {
    font-weight: var(--font-bold);
  }

  .relay-modal .relay-modal-body .relay-modal-info-em {
    font-weight: var(--font-bold);
  }

  .relay-modal .relay-modal-body .relay-modal-head {
    font-size: 1.8rem;
    line-height: 2rem;
    margin-bottom: 3rem;
    align-self: flex-start;
  }

  .relay-modal.campaign-summary-modal .relay-modal-body {
    position: relative;
    overflow: hidden;
  }

  .relay-modal.campaign-summary-modal .relay-modal-body .relay-modal-info {
    line-height: 2rem;
    margin-bottom: 1.6rem;
  }

  .relay-modal.campaign-summary-modal .relay-modal-body .relay-modal-info.centered {
    text-align: center;
    max-width: 400px;
  }

  .relay-modal.campaign-summary-modal .relay-modal-body .relay-modal-head {
    font-size: 1.8rem;
    line-height: 2rem;
    margin-bottom: 1rem;
  }

  .relay-modal.campaign-summary-modal .relay-modal-body .campaign-summary-illustration {
    height: 24rem;
    margin-top: 2.4rem;
    margin-bottom: 1.6rem;
  }

  .relay-modal.campaign-summary-modal .relay-modal-body .confetti-gif {
    position: absolute;
    height: 48rem;
    bottom: -11rem;
  }

  .relay-modal.campaign-summary-modal .relay-modal-footer .checkbox-label-text {
    font-size: 1.3rem;
  }

  .relay-modal .buy-numbers-date {
    color: #4f4f4f;
    font-size: 1.3rem;
  }

  .relay-modal.manual-send-modal .relay-modal-body .relay-modal-head {
    font-size: 1.8rem;
    margin-bottom: 1.6rem;
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    width: 100%;
    -webkit-box-pack: center;
    -ms-flex-pack: center;
    justify-content: center;
  }

  .relay-modal.manual-send-modal .relay-modal-head .manual-send-control {
    font-size: 1.4rem;
    margin: 0 0.4rem;
    padding: 0.1rem 1rem;
  }

  .relay-modal.manual-send-modal .relay-modal-head .manual-send-control:hover {
    cursor: pointer;
    color: var(--text-color-secondary);
  }

  .relay-modal.manual-send-modal .relay-modal-body .relay-modal-info {
    text-align: center;
  }

  .relay-modal .relay-modal-body .template-subject-title {
    font-weight: var(--font-bold);
  }

  .relay-modal .relay-modal-body .template-body {
    margin-top: 1.6rem;
  }

  .relay-modal .relay-modal-body .template-body.inline {
    overflow: auto;
    margin: 0 -3rem -2rem;
    padding: 2.4rem 3rem 4rem;
    line-height: 2rem;
  }

  .relay-modal .relay-modal-body .template-body-wrapper.has-attachment {
    max-height: 300px;
    overflow: visible;
    position: relative;
  }

  .relay-modal .relay-modal-body .template-body-wrapper.has-attachment .template-body.inline {
    max-height: unset;
    overflow: unset;
    position: relative;
    margin: 0;
  }

  .relay-modal .relay-modal-body .template-subject {
    padding-bottom: 8px;
    -webkit-transform: translateY(-8px);
    -ms-transform: translateY(-8px);
    transform: translateY(-8px);
  }

  .relay-modal .relay-modal-body .template-variable {
    font-style: italic;
    font-weight: var(--font-bold);
    color: var(--text-color-primary);
    background: var(--background-color-primary);
    padding: 0.3rem 0.8rem;
    border-radius: 5rem;
  }

  .relay-modal .relay-modal-body .custom-date-block,
  .relay-modal .relay-modal-body .checkbox-group-wrapper {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    margin-left: 2rem;
  }

  .relay-modal.start-from-scratch-modal .relay-modal-body .checkbox-group-wrapper,
  .relay-modal.create-task-modal .relay-modal-body .checkbox-group-wrapper {
    margin-left: 0;
  }

  .relay-modal.start-from-scratch-modal .relay-modal-body .checkbox-group,
  .relay-modal.create-task-modal .relay-modal-body .checkbox-group {
    margin-top: 0;
    margin-bottom: 0;
  }

  .relay-modal.task-call-complete-modal .relay-modal-body .input-sub-group.for-call-disposition {
    margin-bottom: 0;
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

  .relay-modal.task-call-complete-modal .relay-modal-body .input-sub-group.with-date-block {
    margin-top: -0.8rem;
    margin-bottom: 1.6rem;
  }

  .relay-modal.task-call-complete-modal .relay-modal-body .checkbox-group {
    margin-top: 0;
    margin-bottom: 1.6rem;
    -webkit-box-align: start;
    -ms-flex-align: start;
    align-items: flex-start;
  }

  .relay-modal.task-call-complete-modal .relay-modal-body .checkbox-label {
    margin-top: -0.3rem;
  }

  .relay-modal .relay-modal-body .call-purpose-tag-wrapper {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -ms-flex-wrap: wrap;
    flex-wrap: wrap;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
  }

  .relay-modal .relay-modal-body .call-purpose-tag {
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

  .relay-modal .relay-modal-body .call-purpose-tag:hover {
    background: var(--neutral-color);
    cursor: pointer;
  }

  .relay-modal .call-purpose-tag i {
    font-size: 1.2rem;
    margin-left: 0.6rem;
  }

  .relay-modal.task-call-complete-modal .relay-modal-body .custom-fields-wrapper {
    padding: 1.2rem;
    margin-bottom: 2rem;
    border: 0.1rem solid var(--border-color-primary);
    border-radius: 0.2rem;
    background-color: var(--background-color-primary);
  }

  .relay-modal.task-call-complete-modal .label-sub-text {
    margin-left: auto;
    color: var(--text-color-secondary);
  }

  .relay-modal.task-call-complete-modal .relay-modal-body .radio-select-group {
    -webkit-box-pack: unset;
    -ms-flex-pack: unset;
    justify-content: unset;
  }

  .relay-modal.task-call-complete-modal .relay-modal-body .radio-select-label {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    padding-bottom: 0.3rem;
    height: 3.2rem;
    width: 3.2rem;
    border-radius: 50%;
    font-size: 2rem;
    margin-right: 0.6rem;
    background: var(--neutral-color);
    border-color: transparent;
    -webkit-transition: all 100ms ease-in-out;
    -o-transition: all 100ms ease-in-out;
    transition: all 100ms ease-in-out;
  }

  .relay-modal.task-call-complete-modal .relay-modal-body .radio-select-label:hover {
    cursor: pointer;
  }

  .relay-modal.task-call-complete-modal .relay-modal-body .radio-select:checked + .radio-select-label {
    background: var(--background-color-primary);
    border-color: var(--border-color-button);
    -webkit-transform: scale(1.1);
    -ms-transform: scale(1.1);
    transform: scale(1.1);
  }

  .relay-modal .relay-modal-body .custom-date-block .static-input-group {
    margin-right: 1rem;
  }

  .relay-modal .relay-modal-body .custom-date-block .input-text.static-left {
    width: 12rem;
    min-width: 12rem;
  }

  .relay-modal .relay-modal-body .custom-date-block .input-text.static-left.extended {
    width: 20rem;
    min-width: 20rem;
    width: -webkit-fit-content;
    width: -moz-fit-content;
    width: fit-content;
  }

  .relay-modal .relay-modal-body .input-text.static-left.time-input {
    width: 8.6rem;
    min-width: 8.6rem;
  }

  .relay-modal .relay-modal-body .input-label.for-contact-name {
    -webkit-box-orient: vertical;
    -webkit-box-direction: normal;
    -ms-flex-direction: column;
    flex-direction: column;
    -webkit-box-align: start;
    -ms-flex-align: start;
    align-items: flex-start;
  }

  .relay-modal .input-label.for-contact-name .input-desc-text {
    margin-top: 0.2rem;
  }

  .relay-modal .relay-modal-body .checkbox-group {
    margin: 0.6rem 1rem 1rem 0;
  }

  .relay-modal .relay-modal-body .checkbox-group .checkbox-label {
    margin-left: 1rem;
    line-height: 2;
  }

  .relay-modal .relay-modal-body .relay-modal-list {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    -ms-flex-negative: 0;
    flex-shrink: 0;
    height: 7.4rem;
    padding: 0 2rem;
    border-bottom: 0.1rem solid var(--border-color-primary);
  }

  .relay-modal .relay-modal-body .relay-modal-list.charge-list {
    border: 0.1rem solid var(--border-color-primary);
    border-radius: 0.6rem;
    padding: 1rem 2rem;
    height: auto;
    min-height: 7rem;
    position: relative;
    background: var(--neutral-color);
    -webkit-transition: all 140ms ease-in-out 0s;
    -o-transition: all 140ms ease-in-out 0s;
    transition: all 140ms ease-in-out 0s;
  }

  .relay-modal .relay-modal-body .relay-modal-list:hover,
  .relay-modal .relay-modal-body .relay-modal-list.is-active {
    background: var(--background-color-primary);
    cursor: pointer;
  }

  .relay-modal .relay-modal-body .relay-modal-list.charge-list:hover {
    cursor: default;
    background: var(--background-color-primary);
  }

  .relay-modal .relay-modal-list.charge-list .delete-entry {
    position: absolute;
    top: 1rem;
    right: 1rem;
    min-width: 2.2rem;
    min-height: 2.2rem;
    width: 2.2rem;
    height: 2.2rem;
    background-position: center center;
    display: none;
  }

  .relay-modal .relay-modal-list.charge-list:hover .delete-entry {
    display: block;
    cursor: pointer;
  }

  .relay-modal .relay-modal-body .payment-amount-wrapper {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -ms-flex-wrap: wrap;
    flex-wrap: wrap;
    margin-bottom: 1rem;
  }

  .relay-modal .payment-amount-wrapper .static-input-group {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -ms-flex-wrap: nowrap;
    flex-wrap: nowrap;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    margin-bottom: 1rem;
    width: auto;
  }

  .relay-modal .payment-amount-wrapper .static-input-group .static-content:hover,
  .relay-modal .payment-amount-wrapper .static-input-group .input-text:hover {
    cursor: pointer;
  }

  .relay-modal .payment-amount-wrapper .static-content {
    height: 4rem;
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    -ms-flex-negative: 0;
    flex-shrink: 0;
    padding: 0 1rem;
    border-right-width: 0.5px;
    width: 4.8rem;
    min-width: 4.8rem;
    height: 4.4rem;
    -webkit-box-pack: center;
    -ms-flex-pack: center;
    justify-content: center;
    color: var(--text-color-primary);
    background: var(--background-color-primary);
    border: 0.1rem solid var(--border-color-button);
    border-right-color: transparent;
    border-top-left-radius: 0.6rem;
    border-bottom-left-radius: 0.6rem;
  }

  .relay-modal .payment-amount-wrapper .input-text.static-left {
    min-width: 9rem;
    width: 9rem;
    border-left-width: 0.5px;
    text-align: center;
    height: 4.4rem;
  }

  .relay-modal .payment-amount-wrapper .radio-select {
    display: none;
  }

  .relay-modal .payment-amount-wrapper .radio-select-label {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    width: 8rem;
    font-size: 1.3rem;
    -webkit-box-pack: center;
    -ms-flex-pack: center;
    justify-content: center;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    padding: 0 1rem;
    margin: 0 1rem 1rem 0;
    cursor: pointer;
    height: 4.4rem;
    background: var(--background-color-primary);
    border: 0.1rem solid var(--border-color-button);
    border-radius: 0.6rem;
    -webkit-transition: border-color 140ms ease-in-out 0s, background 140ms ease-in-out 0s;
    -o-transition: border-color 140ms ease-in-out 0s, background 140ms ease-in-out 0s;
    transition: border-color 140ms ease-in-out 0s, background 140ms ease-in-out 0s;
  }

  .relay-modal .payment-amount-wrapper .radio-select:checked + .radio-select-label,
  .relay-modal .payment-amount-wrapper .radio-select:checked + .static-input-group .static-content {
    border-color: var(--accent-color);
    background: var(--accent-color);
    color: var(--neutral-color);
  }

  .relay-modal .payment-amount-wrapper .radio-select:checked + .static-input-group .input-text,
  .relay-modal .payment-amount-wrapper .radio-select + .static-input-group .input-text:focus {
    border-color: var(--accent-color);
  }

  .relay-modal .relay-modal-body .relay-modal-list .fa-check {
    color: var(--primary-color);
  }

  .relay-modal .relay-modal-body .relay-modal-list:first-of-type {
    border-top: 0.1rem solid var(--border-color-primary);
  }

  .relay-modal .relay-modal-body .sub-list-wrapper {
    border-bottom: 0.1rem solid var(--border-color-primary);
    max-height: 30rem;
    overflow-y: auto;
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-orient: vertical;
    -webkit-box-direction: normal;
    -ms-flex-direction: column;
    flex-direction: column;
    -ms-flex-negative: 0;
    flex-shrink: 0;
    padding: 0 2rem 0 6.6rem;
  }

  .relay-modal .relay-modal-body .relay-modal-sub-list {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    -ms-flex-negative: 0;
    flex-shrink: 0;
    height: 4rem;
    border-bottom: 0.1rem solid var(--border-color-primary);
    padding: 0 2rem;
    cursor: pointer;
  }

  .relay-modal .relay-modal-body .sub-list-wrapper .relay-modal-sub-list {
    border-bottom: 0;
    padding: 0;
  }

  .relay-modal .relay-modal-body .relay-modal-sub-list:hover .relay-modal-sub-list-title,
  .relay-modal .relay-modal-body .relay-modal-sub-list.is-active .relay-modal-sub-list-title {
    color: var(--primary-color);
  }

  .relay-modal .relay-modal-body .relay-modal-sub-list-label {
    padding: 0.1rem 0.8rem;
    background: var(--background-color-primary);
    border: 0.1rem solid var(--border-color-primary);
    color: var(--text-color-secondary);
    border-radius: 5rem;
    font-size: 1.3rem;
    margin-left: auto;
  }

  .relay-modal .relay-modal-list .group-segment-checkbox {
    margin-right: 1.6rem;
    height: 1.6rem;
    width: 1.6rem;
  }

  .relay-modal .relay-modal-list .relay-modal-list-right {
    margin-left: auto;
  }

  .relay-modal .relay-modal-list .checkmark-wrapper {
    margin-right: 1.6rem;
    height: 1.6rem;
    width: 1.6rem;
  }

  .relay-modal .relay-modal-list .relay-modal-list-icon-lg {
    margin-right: 1.6rem;
    height: 3rem;
    width: 3rem;
  }

  .relay-modal .relay-modal-list .relay-modal-list-avatar {
    margin-right: 1.6rem;
    height: 4.2rem;
    width: 4.2rem;
    border-radius: 5rem;
  }

  .relay-modal .relay-modal-list .relay-modal-list-icon-sm {
    font-size: 1.6rem;
    color: var(--text-color-secondary);
  }

  .relay-modal .relay-modal-body .relay-modal-list:hover .relay-modal-list-icon-sm,
  .relay-modal .relay-modal-body .relay-modal-list.is-active .relay-modal-list-icon-sm {
    color: var(--primary-color);
  }

  .relay-modal .relay-modal-list .relay-modal-list-details {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-orient: vertical;
    -webkit-box-direction: normal;
    -ms-flex-direction: column;
    flex-direction: column;
  }

  .relay-modal .relay-modal-list .relay-modal-list-title {
    font-size: 1.45rem;
    width: 36rem;
    white-space: nowrap;
    overflow: hidden;
    -o-text-overflow: ellipsis;
    text-overflow: ellipsis;
  }

  .relay-modal.choose-template-modal .relay-modal-list .relay-modal-list-title {
    width: 20rem;
  }

  .relay-modal .relay-modal-list.charge-list .relay-modal-list-title {
    width: 28.6rem;
    font-size: 1.3rem;
    font-weight: var(--font-bold);
  }

  .relay-modal .relay-modal-body .relay-modal-list:hover .relay-modal-list-title,
  .relay-modal .relay-modal-body .relay-modal-list.is-active .relay-modal-list-title {
    color: var(--primary-color);
  }

  .relay-modal .relay-modal-body .relay-modal-list.charge-list:hover .relay-modal-list-title {
    color: var(--text-color-primary);
  }

  .relay-modal .relay-modal-list .relay-modal-list-info {
    font-size: 1.3rem;
    margin-right: 0.6rem;
    color: var(--text-color-secondary);
    width: 20rem;
    white-space: nowrap;
    overflow: hidden;
    -o-text-overflow: ellipsis;
    text-overflow: ellipsis;
  }

  .relay-modal .relay-modal-list.charge-list .relay-modal-list-info {
    margin-top: 0.2rem;
    margin-right: 0;
    width: 28.6rem;
  }

  .relay-modal .relay-modal-list .relay-modal-list-info-wrapper {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
  }

  .relay-modal .relay-modal-list .relay-modal-list-info-wrapper,
  .relay-modal .relay-modal-avatar-group {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
  }

  .relay-modal .relay-modal-list.charge-list .relay-modal-list-info-wrapper {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: start;
    -ms-flex-align: start;
    align-items: flex-start;
    -webkit-box-orient: vertical;
    -webkit-box-direction: normal;
    -ms-flex-direction: column;
    flex-direction: column;
  }

  .relay-modal .relay-modal-list.charge-list .checkbox-group {
    margin: 0.6rem 0 0;
  }

  .relay-modal .relay-modal-list .relay-modal-avatar-group {
    margin-left: auto;
  }

  .relay-modal .relay-modal-avatar-item {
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
  }

  .relay-modal .relay-modal-avatar-item:not(:first-of-type) {
    margin-left: -0.8rem;
  }

  .relay-modal .relay-modal-avatar-item-count {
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
    -webkit-box-pack: center;
    -ms-flex-pack: center;
    justify-content: center;
    background: var(--accent-color);
    color: var(--neutral-color);
    font-weight: var(--font-bold);
    font-size: 1rem;
    margin-left: -1.1rem;
  }

  .relay-modal .relay-modal-table {
    max-width: 100%;
    min-width: 100%;
    /* border: 0.1rem solid var(--border-color-primary); */
    margin-bottom: 3rem;
    border-radius: 9px;
    margin-bottom: 1.6rem;
    margin-top: 0rem;
    /* overflow: auto; */
  }

  .relay-modal.import-ngp-list .relay-modal-table.single-lined .relay-modal-table-row {
    border-bottom: 1px solid #e0e0e0;
  }

  .relay-modal .relay-modal-table.single-lined .relay-modal-table-row {
    border-bottom: 1px solid #e0e0e0;
  }

  .relay-modal .relay-modal-table.single-lined .relay-modal-table-row:last-child {
    border-bottom: none;
  }

  .relay-modal .relay-modal-table.for-csv-import {
    margin: 0;
  }

  .relay-modal .relay-modal-table.for-csv-import .relay-modal.import-ngp-list .relay-modal-table {
    width: 80%;
  }

  .relay-modal-table.for-csv-import .relay-modal-table-row {
    max-width: 744px;
    border-bottom: 0.1rem solid var(--border-color-primary);
    border-left: 0.1rem solid var(--border-color-primary);
    border-right: 0.1rem solid var(--border-color-primary);
  }

  .relay-modal-table.for-csv-import .relay-modal-table-row:last-child {
    border-radius: 0 0 5px 5px;
  }

  .relay-modal .relay-modal-table .relay-modal-table-row {
    height: 6rem;
    margin-left: 0rem;
    /* margin-left: auto; */
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    border-bottom: 1px solid #cccccc54;
  }

  .relay-modal .relay-modal-table .relay-modal-table-row.header,
  .relay-modal .relay-modal-table .relay-modal-table-row:first-child {
    position: relative;
    height: 4.5rem;
    z-index: 12;
    /* margin-left: 3rem; */
    max-width: 744px;
    background-color: #fff;
    border: 0.1rem solid var(--border-color-primary);
    border-radius: 5px 5px 0 0;
    border-top: 1px solid#cccccc54;
    border-radius: 6px 6px 0 0;
  }

  .relay-modal-table-column.input-group .select-option {
    height: unset;
    font-size: 1.2rem !important;
  }

  .relay-modal-table-column.input-group .select-option div {
    min-width: 1rem !important;
    flex-wrap: nowrap !important;
    max-height: 160px;
  }

  .relay-modal-table-column.input-group .select-option div ~ div {
  }

  .relay-modal.campaign-experiment-modal .relay-modal-table .relay-modal-table-row {
    padding-right: 0;
    padding-left: 5.4rem;
  }

  .relay-modal .relay-modal-table .relay-modal-table-row.experiment-winner {
    background: #293645;
    color: #f3f3f5;
    border-color: #293645;
    border-radius: 0.4rem;
    font-weight: var(--font-bold);
    position: relative;
  }

  .relay-modal .relay-modal-table .relay-modal-table-row.experiment-winner::after {
    content: "";
    position: absolute;
    left: 2rem;
    top: 1.7rem;
    font-size: 1.8rem;
  }

  .relay-modal .relay-modal-table .relay-modal-table-row.disabled {
    color: var(--text-color-secondary);
  }

  .relay-modal .relay-modal-table-row.disabled .select-option {
    color: var(--text-color-secondary);
  }

  .relay-modal .relay-modal-table .relay-modal-table-column {
    width: 20%;
    white-space: nowrap;
    overflow: hidden;
    -o-text-overflow: ellipsis;
    text-overflow: ellipsis;
    margin: 0 1rem;
    text-align: left;
  }

  .relay-modal.map-attributes-modal .relay-modal-table-column {
    width: 28%;
  }

  .relay-modal .relay-modal-table-column.has-date,
  .relay-modal .relay-modal-table-column.input-group {
    overflow: visible;
  }

  .relay-modal .relay-modal-table-column.has-date .date-type-info {
    color: var(--text-color-secondary);
    font-size: 1.3rem;
  }

  .relay-modal .relay-modal-table.for-csv-import .relay-modal-table-column:first-child {
    overflow: visible;
    width: 5%;
  }

  .relay-modal.map-attributes-modal .relay-modal-table-column:last-child {
    margin-left: auto;
  }

  .relay-modal.import-ngp-list .relay-modal-table-column {
    width: 32%;
    text-align: center;
  }

  .relay-modal .relay-modal-table .relay-modal-table-column.head {
    font-weight: var(--font-bold);
  }

  .relay-modal .relay-modal-table .relay-modal-table-column .toggle-block {
    margin: 0;
    font-weight: var(--font-regular);
  }

  .relay-modal .relay-modal-table .select-option {
    height: 3rem;
  }

  .relay-modal .relay-modal-table .table-dir-wrapper {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-pack: justify;
    -ms-flex-pack: justify;
    justify-content: space-between;
    padding-top: 1.6rem;
  }

  .relay-modal .relay-modal-table .table-dir-button {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    -webkit-transition: all 140ms ease-in-out 0s;
    -o-transition: all 140ms ease-in-out 0s;
    transition: all 140ms ease-in-out 0s;
  }

  .relay-modal .relay-modal-table .table-dir-button:hover {
    color: var(--primary-color);
    cursor: pointer;
  }

  .relay-modal .relay-modal-table .table-dir-button.disabled {
    visibility: hidden;
  }

  .relay-modal .relay-modal-table .table-dir-icon {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    -webkit-box-pack: center;
    -ms-flex-pack: center;
    justify-content: center;
    -ms-flex-negative: 0;
    flex-shrink: 0;
    -webkit-box-flex: 0;
    -ms-flex-positive: 0;
    flex-grow: 0;
    height: 3.2rem;
    width: 3.2rem;
    border: 0.1rem solid var(--border-color-primary);
    border-radius: 5rem;
    -webkit-transition: all 140ms ease-in-out 0s;
    -o-transition: all 140ms ease-in-out 0s;
    transition: all 140ms ease-in-out 0s;
  }

  .relay-modal .table-dir-button:hover .table-dir-icon {
    border-color: var(--primary-color);
  }

  .relay-modal .relay-modal-table .table-dir-text {
    margin: 0 0.8rem;
  }

  .relay-modal .enrich-data-table {
    width: 100%;
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-orient: vertical;
    -webkit-box-direction: normal;
    -ms-flex-direction: column;
    flex-direction: column;
    margin-bottom: 3rem;
  }

  .relay-modal .enrich-data-table.for-csv-import {
    width: 100%;
  }

  .relay-modal.import-ngp-list .enrich-data-table.for-csv-import {
    width: 64%;
  }

  .relay-modal .enrich-data-table.for-validation {
    width: 100%;
  }

  .relay-modal.import-ngp-list .enrich-data-table.for-validation {
    width: 80%;
  }

  .relay-modal .enrich-data-table .enrich-data-head-wrapper {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    padding: 0.6rem 1rem;
    border: 0.1rem solid var(--border-color-primary);
    border-radius: 6.4rem;
  }

  .relay-modal .enrich-data-table .enrich-data-head {
    text-align: center;
    width: 50%;
    padding: 0.2rem 0;
  }

  .relay-modal .enrich-data-table .enrich-data-head:first-child {
    border-right: 0.1rem solid var(--border-color-primary);
  }

  .relay-modal .enrich-data-table .enrich-data-option-wrapper {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    margin: 3rem 0 0 0;
    padding-bottom: 2rem;
  }

  .relay-modal .enrich-data-table.for-validation .enrich-data-option-wrapper {
    -webkit-box-pack: center;
    -ms-flex-pack: center;
    justify-content: center;

    margin-top: 0;
  }

  .relay-modal .enrich-data-table .enrich-data-option {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    -webkit-box-pack: start;
    -ms-flex-pack: start;
    justify-content: flex-start;
    width: 100%;
    padding-left: 1.6rem;
    padding-right: 1.8rem;
  }

  .relay-modal .enrich-data-table .enrich-data-option:first-child {
    border-right: 0.1rem solid transparent;
    padding-left: 1rem;
  }

  .relay-modal .enrich-data-table .checkbox-group {
    margin: 0;
  }

  .relay-modal .enrich-data-table .enrich-data-option .enrich-data-price {
    font-weight: var(--font-bold);
  }

  .relay-modal .enrich-data-table .enrich-data-content-wrapper {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
  }

  .relay-modal .enrich-data-table.for-validation .enrich-data-content-wrapper {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-pack: start;
    -ms-flex-pack: start;
    justify-content: flex-start;
  }

  .relay-modal .enrich-data-table .enrich-data-content {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-orient: vertical;
    -webkit-box-direction: normal;
    -ms-flex-direction: column;
    flex-direction: column;
    width: 50%;
    padding-left: 1.6rem;
    text-align: left;
  }

  .relay-modal .enrich-data-table.for-validation .enrich-data-content {
    border-right: none;
    padding-left: 0rem;
    text-align: left;
    width: 100%;
    border: 1px solid #f2f2f2;
    border-radius: 6px;
  }

  .enrich-data-content-item .checkbox-group label {
    width: 100%;
    position: absolute;
    height: 100%;
    /* background: red; */
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    padding-left: 4rem;
    left: 0;
  }

  .enrich-data-content-list-item:nth-child(1) {
    margin-top: 1rem;
  }

  .enrich-data-content-list-item {
    font-size: 1.5rem;
    margin: 1rem 0px;
    position: relative;
    padding-left: 0.8rem;
  }

  .enrich-data-content-list-item::before {
    content: "";
    display: inline-block;
    height: 7px;
    width: 14px;
    border-left: 1px solid #000515;
    border-bottom: 1px solid #000515;
    position: absolute;
    left: -14px;
    -webkit-transform: rotate(-45deg);
    -ms-transform: rotate(-45deg);
    transform: rotate(-45deg);
    top: 24%;
  }

  .relay-modal .enrich-data-table .enrich-data-content-item {
    padding: 1.4rem;
    /* border-radius: .6rem; */
    position: relative;
    color: #000515;
  }

  .relay-modal .import-csv-detail-wrapper {
    width: 56%;
    height: 10rem;
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    -webkit-box-pack: justify;
    -ms-flex-pack: justify;
    justify-content: space-between;
    -ms-flex-negative: 0;
    flex-shrink: 0;
    margin-bottom: 3rem;
  }

  .relay-modal .import-csv-detail-wrapper.extended .unlink-template-notification {
    margin-top: 1rem;
    margin-bottom: 0rem;
    text-align: left;
    margin-left: 0;
    margin-right: 0;
  }

  .relay-modal .import-csv-detail-wrapper.extended {
    -webkit-box-orient: vertical;
    -webkit-box-direction: normal;
    -ms-flex-direction: column;
    flex-direction: column;
    /* margin-bottom: 64px; */
    -webkit-box-pack: center;
    -ms-flex-pack: center;
    justify-content: center;
  }

  .relay-modal .relay-flex-content {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    width: 100%;
    position: relative;
    -webkit-box-pack: justify;
    -ms-flex-pack: justify;
    justify-content: space-between;
    height: 100%;
  }

  .relay-modal .relay-flex-content .import-item-wrapper .import-item-block {
    width: 100%;
    margin: 0;
    height: 235px;
    background: #f2f2f2;
    margin-bottom: 1.6rem;
  }

  .relay-modal .import-item-wrapper .import-item-block .button {
    background-color: #6ece9d;
    color: #000515;
    font-weight: 600;
    border-color: #6ece9d;
  }

  .relay-modal .relay-flex-content .import-item-wrapper .import-item-block a {
    color: #000515;
  }

  .relay-modal .relay-flex-content .import-item-wrapper .import-item-block .import-item-text {
    margin: 0;
  }

  .relay-modal .import-csv-detail {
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
    -webkit-box-pack: end;
    -ms-flex-pack: end;
    justify-content: flex-end;
    -ms-flex-negative: 0;
    flex-shrink: 0;
    height: 100%;
    width: 14rem;
    border: 0.1rem solid var(--border-color-button);
    border-radius: 0.2rem;
  }

  .relay-modal .import-csv-detail-count {
    font-weight: var(--font-bold);
    font-size: 2rem;
    margin-bottom: 1.2rem;
  }

  .relay-modal .import-csv-detail-desc {
    height: 4rem;
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    background: var(--background-color-primary);
    width: 100%;
    -webkit-box-pack: center;
    -ms-flex-pack: center;
    justify-content: center;
    border-top: 0.1rem solid var(--border-color-button);
  }

  .relay-modal .import-item-wrapper {
    width: 100%;
    min-height: 16rem;
    height: auto;
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -ms-flex-negative: 0;
    flex-shrink: 0;
    margin-top: 1rem;
    margin-bottom: 3rem;
  }

  .relay-modal .import-scrollable-wrapper {
    width: 100%;
    max-height: 100%;
    overflow: auto;
  }

  .relay-modal .import-scrollable-wrapper .input-group {
    padding-right: 3rem;
  }

  .relay-modal .import-scrollable-wrapper h4 .error-item {
    color: #eb5757;
    font-size: 1.2rem;
    background: rgba(235, 87, 87, 0.06);
    margin-right: 3rem;
    padding-top: 1rem;
    padding-bottom: 1rem;
  }

  .relay-modal .import-scrollable-wrapper h4 {
    font-size: 1.4rem;
    font-weight: var(--font-bold);
    color: #000313;
    text-align: left;
    margin: 0.4rem 0 0.8rem 0;
    position: sticky;
    top: -1px;
    left: 1px;
    background: white;
  }

  .relay-modal .import-item-wrapper {
    width: 100%;
    min-height: 16rem;
    height: auto;
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -ms-flex-negative: 0;
    flex-shrink: 0;
    margin-top: 1rem;
    margin-bottom: 3rem;
  }

  .relay-modal .single-line-child.item-name {
    width: 65%;
  }

  .relay-modal .single-line-child.item-amount {
    width: 32%;
  }

  .relay-modal .single-line .input-group {
    width: 49%;
  }

  /* Embed Code Modal Styles */
  .relay-modal .embed-option-wrapper {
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
    height: 100%;
    margin-bottom: 1rem;
  }

  .relay-modal .embed-option-wrapper:not(:last-child) {
    margin-bottom: 3rem;
  }

  .relay-modal .embed-option-wrapper .embed-option-block {
    width: 30rem;
    height: 16rem;
    border: 0.1rem solid var(--border-color-button);
    border-radius: 0.6rem;
    padding: 0 2rem;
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
    -webkit-transition: all 140ms ease-in-out 0s;
    -o-transition: all 140ms ease-in-out 0s;
    transition: all 140ms ease-in-out 0s;
  }

  .relay-modal .embed-option-wrapper .embed-option-block:not(:last-of-type) {
    margin-right: 2rem;
  }

  .relay-modal .embed-option-wrapper .embed-option-block:hover {
    border-color: var(--primary-color);
    background: var(--background-color-primary);
    cursor: pointer;
  }

  .relay-modal .embed-option-wrapper .embed-option-block.is-active {
    border-width: 0.08rem 0.08rem 1rem;
    border-color: var(--primary-color);
    background: var(--background-color-primary);
  }

  .relay-modal .embed-option-wrapper .embed-option-icon {
    height: 4rem;
    margin-bottom: 0.8rem;
  }

  .relay-modal .embed-option-wrapper .embed-option-title {
    font-size: 1.4rem;
  }

  .relay-modal .send-code-group.input-group {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    width: 100%;
    -webkit-box-pack: justify;
    -ms-flex-pack: justify;
    justify-content: space-between;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
  }

  .relay-modal .send-code-group .input-text {
    width: 71%;
  }

  .relay-modal.send-to-teammember-modal .send-code-group .send-code-input {
    width: 66%;
  }

  .relay-modal.send-to-teammember-modal .send-code-input .input-text {
    width: 100%;
  }

  .relay-modal .send-code-group .button.send-code {
    -ms-flex-negative: 0;
    flex-shrink: 0;
    color: var(--primary-color);
    border-color: var(--primary-color);
    height: 3.4rem;
  }

  .relay-modal .macro-numbers .button {
    -ms-flex-negative: 0;
    flex-shrink: 0;
    /* height: 3.4rem; */
    margin-left: 0.8rem;
  }

  /* Buy Numbers Modal Styles */
  .relay-modal .macro-select-preview-wrapper,
  .relay-modal .create-rule-body,
  .relay-modal .buy-numbers-body {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-pack: justify;
    -ms-flex-pack: justify;
    justify-content: space-between;
    width: 100%;
    overflow: hidden;
    -webkit-box-flex: 1;
    -ms-flex-positive: 1;
    flex-grow: 1;
    margin-top: 0.78rem;
  }

  .relay-modal .buy-numbers-form {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-orient: vertical;
    -webkit-box-direction: normal;
    -ms-flex-direction: column;
    flex-direction: column;
    width: 32%;
    overflow-y: auto;
    padding: 2.4rem 3rem;
    border-right: 0.1rem solid var(--border-color-primary);
  }

  .relay-modal .buy-numbers-side-content {
    background: #f8f8f8;
    border: 1px solid #efefef;
    border-radius: 4px;
  }

  .relay-modal .buy-numbers-side-content-container {
    padding: 2rem 3rem 2rem;
    overflow-y: auto;
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    align-items: flex-start;
  }

  .relay-modal .buy-numbers-side-content-header {
    position: absolute;
    right: 7rem;
    top: 50%;
    z-index: 5;
    transform: translateY(-50%);
  }

  .relay-modal .buy-numbers-side-content-header span {
    font-weight: var(--font-bold);
    font-size: 13px;
    color: #219653;
    padding-right: 1rem;
  }

  .relay-modal .buy-numbers-side-content-header span.low {
    color: #ff647c;
  }

  .relay-modal .buy-numbers-side-content-header span.buy-numbers-bal {
    font-weight: var(--font-bold);
    font-size: 14px;
    color: #000515;
    padding-right: 0rem;
  }

  .relay-modal .tooltip-group {
    margin-left: 0;
    margin-right: 0.8rem;
  }

  .relay-modal .buy-numbers-side-content-body {
    padding-bottom: 2rem;
  }

  .relay-modal .buy-numbers-price-details {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-pack: justify;
    -ms-flex-pack: justify;
    justify-content: space-between;
    -webkit-box-align: end;
    -ms-flex-align: end;
    align-items: flex-end;
    padding: 1.6rem 1.8rem;
    border-bottom: 1px solid rgba(228, 228, 228, 1);
  }

  .relay-modal .buy-numbers-side-content-body .radio-button-wrapper {
    margin: 0rem;
    padding: 2.4rem 1.8rem 1.6rem;
    border-bottom: 1px solid #f5f5f5;
  }

  .relay-modal .buy-numbers-side-content-body .radio-button-wrapper.divided {
    margin: 0 1.8rem;
    padding: 1.4rem 0;
  }

  .relay-modal .buy-numbers-price-label {
    color: #858da5;
    display: block;
    font-size: 1.2rem;
  }

  .relay-modal .buy-numbers-price-value {
    color: #151522;
    display: block;
    font-size: 1.5rem;
    font-weight: var(--font-bold);
    white-space: nowrap;
  }

  .relay-modal .buy-numbers-form .unlink-template-notification {
    margin: 0 0 2rem;
  }

  .relay-modal .buy-numbers-price-container {
    margin-right: 7rem;
  }

  .relay-modal .buy-numbers-price-container:nth-child(2) {
    text-align: center;
  }

  .relay-modal .buy-numbers-price-label-main .buy-numbers-price-value,
  .relay-modal .buy-numbers-price-label-main .buy-numbers-price-label {
    text-align: right;
    white-space: nowrap;
  }

  .relay-modal .buy-numbers-price-label-main .buy-numbers-price-value {
    font-size: 1.5rem;
    font-weight: var(--font-bold);
  }

  .relay-modal .buy-numbers-select-group {
    padding: 0 1.8rem;
    margin-top: 1.8rem;
  }

  .relay-modal .input-group-wrapper:nth-child(1) {
    padding-bottom: 1.8rem;
  }

  .relay-modal .input-group .buy-numbers {
    width: 100%;
  }

  .relay-modal .input-group-wrapper {
    margin-bottom: 0.6rem;
  }

  .relay-modal .buy-numbers-form .input-group.for-search-numbers {
    margin-bottom: 1.6rem;
  }

  .relay-modal .input-group.for-buy-numbers {
    margin-top: 2.6rem;
  }

  .relay-modal .buy-numbers-field-group .search-numbers {
    width: 100%;
  }

  .relay-modal .buy-numbers-form hr.buy-numbers-divider {
    margin: 3.2rem -3rem;
    height: 0.1rem;
    background-color: var(--border-color-primary);
    -ms-flex-negative: 0;
    flex-shrink: 0;
  }

  .relay-modal .buy-numbers-form .direction-link {
    margin-top: -0.8rem;
    -webkit-box-pack: center;
    -ms-flex-pack: center;
    justify-content: center;
    margin-bottom: 0;
  }

  .relay-modal .buy-numbers-preview-wrapper {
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
    width: 60%;
    margin-left: 3rem;
  }

  .relay-modal .buy-numbers-preview-wrapper.for-success {
    width: 100%;
  }

  .relay-modal .buy-numbers-preview-wrapper .error-toast,
  .relay-modal .relay-modal-body .error-toast {
    color: var(--accent-color-two);
    background: #ffeded;
    padding: 1.2rem;
    border-radius: 0.4rem;
    margin: 1.6rem 0;
    width: 100%;
    font-weight: var(--font-bold);
  }

  .relay-modal.import-csv-modal .error-toast {
    width: 100%;
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    padding: 0.8rem 1.6rem;
  }

  .relay-modal.import-csv-modal .error-toast.sp {
    margin: 1.6rem auto 2.4rem auto;
    width: calc(100% - 6rem);
  }

  .relay-modal .relay-modal-body.form-body.no-gutter .error-toast {
    width: calc(100% - 6rem);
  }

  .relay-modal .buy-numbers-preview-wrapper .number-search-results-info {
    background: #fff4eb;
    border: 0.1rem solid #e67e22;
    border-radius: 0.6rem;
    padding: 1rem 1.6rem;
    margin: 2rem 0rem 1rem 0rem;
  }

  .relay-modal .buy-numbers-preview-wrapper .number-search-results-info.no-bg {
    background: transparent !important;
    border: 0.1rem solid transparent !important;
  }

  .relay-modal .buy-numbers-preview-wrapper .buy-numbers-preview {
    width: 100%;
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
    overflow: auto;
    margin-top: 1rem;
    max-height: calc(100% - 3.5rem);
  }

  .relay-modal .buy-numbers-preview .relay-modal-table {
    border-top: none;
    position: relative;
  }

  .relay-modal .buy-numbers-preview .relay-modal-table .relay-modal-table-row {
    padding: 1rem 0.8rem 1rem 0rem;
  }

  .relay-modal .buy-numbers-preview .relay-modal-table .relay-modal-table-row.head {
    height: auto;
    padding: 1.6rem 0.8rem 1.6rem 0rem;
    background-color: var(--neutral-color);
    position: sticky;
    top: 0rem;
    z-index: 11;
    border: none;
    border-bottom: 1px solid var(--border-color-primary);
  }

  .relay-modal .buy-numbers-field-group .select-option {
    background: #fff;
  }

  .relay-modal .buy-numbers-side-content .select-option {
    background: #fff;
  }

  .relay-modal .buy-numbers-preview .relay-modal-table .bnm-action {
    width: 5%;
    padding-top: 0.6rem;
  }

  .relay-modal .buy-numbers-preview .relay-modal-table .bnm-action input {
    height: 1.6rem;
    width: 1.6rem;
  }

  .relay-modal .buy-numbers-preview .relay-modal-table .bnm-number {
    width: 30%;
  }

  .relay-modal .buy-numbers-preview .relay-modal-table .bnm-city {
    width: 30%;
  }

  .relay-modal .buy-numbers-preview .relay-modal-table .bnm-number-features {
    width: 30%;
  }

  .relay-modal .buy-numbers-preview .relay-modal-table .bnm-number-cost {
    width: 22%;
  }

  .relay-modal .purchase-options-wrapper {
    margin-top: 1.4rem;
    padding: 1.6rem 3rem;
    border-top: 0.1rem solid var(--border-color-primary);
    background: var(--background-color-primary);
  }

  .relay-modal .purchase-options-wrapper .single-line {
    -webkit-box-align: start;
    -ms-flex-align: start;
    align-items: flex-start;
    -webkit-box-pack: start;
    -ms-flex-pack: start;
    justify-content: flex-start;
  }

  .relay-modal .purchase-options-wrapper .single-line-child {
    width: 32%;
    margin-right: 1.6rem;
  }

  .relay-modal .purchase-options-wrapper .single-line-child.purchase-calc {
    text-align: right;
    margin-right: 0;
  }

  .relay-modal .buy-numbers-preview-wrapper .illustration-wrapper {
    height: 100%;
    width: 100%;
    padding: 1rem 0 0 0rem;
    background: none !important;
  }

  .relay-modal .buy-numbers-empty-wrapper {
    background: #f5f5f5;
    border-radius: 6px;
    display: flex;
    align-items: center;
    justify-content: center;
    flex-direction: column;
    width: 100%;
    height: 100%;
  }

  .relay-modal .buy-numbers-preview-wrapper .number-search-illustration {
    width: 24rem;
    margin-bottom: 1.6rem;
  }

  .relay-modal .buy-numbers-preview-wrapper .number-search-head {
    font-size: 1.8rem;
    line-height: 2rem;
    margin-bottom: 0.8rem;
    font-weight: var(--font-bold);
  }

  .relay-modal .buy-numbers-preview-wrapper .number-search-info {
    line-height: 2rem;
    margin-bottom: 1.6rem;
    color: var(--text-color-secondary);
  }

  .relay-modal .number-search-results-info .single-line {
    -webkit-box-align: unset;
    -ms-flex-align: unset;
    align-items: unset;
  }

  .relay-modal .buy-numbers-cost-wrapper {
    margin-right: auto;
    margin-left: 31.2%;
    font-size: 1.3rem;
  }

  .relay-modal .buy-numbers-cost {
    font-weight: var(--font-bold);
    font-size: 1.35rem;
  }

  .relay-modal .delete-team-member-block {
    width: 100%;
    padding: 1.6rem;
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-pack: justify;
    -ms-flex-pack: justify;
    justify-content: space-between;
    background: var(--background-color-primary);
    margin-bottom: 1rem;
    color: var(--text-color-primary);
    border: 0.1rem solid var(--border-color-primary);
    border-radius: 0.6rem;
    overflow-x: auto;
  }

  .relay-modal .delete-team-member-block .team-member-info:not(:last-child) {
    margin-right: 2.4rem;
  }

  .relay-modal .delete-team-member-block .top-info {
    font-size: 1.3rem;
    margin-bottom: 0.4rem;
  }

  .relay-modal .delete-team-member-block .bottom-info {
    font-weight: var(--font-bold);
  }

  .relay-modal .role-permission-label {
    margin-bottom: 0.8rem;
    font-weight: var(--font-bold);
  }

  .relay-modal .input-sub-group.for-team-member-roles {
    margin-bottom: 0;
  }

  .relay-modal .role-permission-block {
    width: 100%;
    border: 0.1rem solid var(--border-color-primary);
    border-radius: 0.4rem;
    margin-bottom: 2.4rem;
  }

  .relay-modal .role-permission-block .role-permission-block-body {
    padding: 1.6rem 2.4rem;
    background: var(--neutral-color);
    border-radius: 0.4rem;
    -webkit-transition: background-color 140ms ease-in-out 0s;
    -o-transition: background-color 140ms ease-in-out 0s;
    transition: background-color 140ms ease-in-out 0s;
  }

  .relay-modal .role-permission-block .role-permission-block-body:hover {
    background-color: rgba(255, 248, 239, 0.6);
    cursor: pointer;
  }

  .relay-modal .role-permission-block .role-permission-block-head {
    margin-bottom: 0.4rem;
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
  }

  .relay-modal .role-permission-block .role-permission-block-head-text {
    margin-left: 4.1rem;
    margin-right: 0.4rem;
    font-size: 1.4rem;
  }

  .relay-modal .role-permission-block .role-permission-block-desc {
    margin-left: 4.1rem;
    color: var(--text-color-secondary);
  }

  .relay-modal .role-permission-block .role-permission-select-wrapper {
    padding: 1.4rem 1.6rem 1.4rem 6.5rem;
    background: var(--background-color-primary);
    border-bottom-left-radius: 0.4rem;
    border-bottom-right-radius: 0.4rem;
    border-top: 0.1rem solid var(--border-color-primary);
  }

  .relay-modal .role-permission-select-wrapper .checkbox-group {
    margin-bottom: 1.6rem;
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
  }

  .relay-modal .role-permission-select-wrapper .checkbox-group.offset {
    margin-left: 2.2rem;
    margin-top: 0;
  }

  .relay-modal .role-permission-select-wrapper .checkbox {
    height: 1.4rem;
    width: 1.4rem;
  }

  .relay-modal .role-permission-select-wrapper .checkbox-group .checkbox-label {
    margin-top: -0.24rem;
    margin-left: 0.8rem;
  }

  .relay-modal .role-permission-select-wrapper .input-sub-group + .checkbox-group {
    margin-top: 1rem;
    margin-bottom: 1rem;
  }

  .relay-modal .role-permission-select-wrapper .single-line:not(.with-delete-entry) {
    margin-bottom: 1.6rem;
  }

  .relay-modal .role-permission-select-wrapper .select-option {
    background-color: var(--neutral-color);
  }

  .relay-modal .role-permission-select-wrapper .select-option.with-delete-entry {
    width: 84%;
  }

  .relay-modal .single-line.for-ivr-config-record .button {
    width: 100%;
    height: 3.4rem;
    font-size: 1.3rem;
  }

  .relay-modal .single-line.for-ivr-config-record .button-icon {
    font-size: 1.6rem;
    margin-right: 0.8rem;
  }

  .relay-modal .single-line.for-ivr-config-record .record-file-upload {
    width: 0.1px;
    height: 0.1px;
    opacity: 0;
    overflow: hidden;
    position: absolute;
    z-index: -1;
  }

  .relay-modal .single-line.for-ivr-config-record .record-file-upload-btn {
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
    height: 3.4rem;
    border: 0.1rem solid var(--border-color-button);
    border-radius: 0.2rem;
    -webkit-transition: border-color 140ms ease-in-out 0s, color 140ms ease-in-out 0s;
    -o-transition: border-color 140ms ease-in-out 0s, color 140ms ease-in-out 0s;
    transition: border-color 140ms ease-in-out 0s, color 140ms ease-in-out 0s;
  }

  .relay-modal .single-line.for-ivr-config-record .record-file-upload-btn:hover {
    border-color: var(--primary-color);
    color: var(--primary-color);
    cursor: pointer;
  }

  .relay-modal .configure-keypress-block {
    margin-bottom: 2rem;
  }

  .relay-modal .configure-keypress-block .single-line-child {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
  }

  .relay-modal .configure-keypress-block .single-line-child.left {
    -webkit-box-pack: justify;
    -ms-flex-pack: justify;
    justify-content: space-between;
  }

  .relay-modal .configure-keypress-block .keypress-number {
    height: 2.2rem;
    width: 2.2rem;
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-pack: center;
    -ms-flex-pack: center;
    justify-content: center;
    color: var(--neutral-color);
    text-align: center;
    line-height: 2.2rem;
    border-radius: 5rem;
    background-color: #e67e22;
  }

  .relay-modal .configure-keypress-block .single-line-child.left .select-option {
    width: 84%;
  }

  .relay-modal .configure-keypress-block .single-line-child.right .select-option,
  .relay-modal .configure-keypress-block .single-line-child.right .input-text {
    width: 82%;
    margin-right: 1.4rem;
  }

  .relay-modal .configure-keypress-block .input-sub-group {
    padding-right: 3.7rem;
    margin-top: 0.4rem;
  }

  .relay-modal .configure-keypress-block .text-back-wrapper {
    margin-left: 3.4rem;
    margin-right: 3.8rem;
    padding: 1.2rem;
    border: 0.1rem solid var(--border-color-primary);
    border-radius: 0.2rem;
    background-color: var(--background-color-primary);
  }

  .relay-modal .configure-keypress-block .text-back-wrapper .input-sub-group {
    padding-right: 0;
  }

  .relay-modal .text-back-wrapper .modal-separator.is-divider[data-content]::after {
    background-color: var(--background-color-primary);
  }

  .relay-modal .text-back-wrapper .button-icon {
    font-size: 1.4rem;
  }

  .relay-modal .text-back-wrapper .button-text {
    font-size: 1.3rem;
  }

  .relay-modal .text-back-wrapper .record-file-upload-btn {
    background-color: var(--neutral-color);
  }

  .relay-modal .number-pad-wrapper {
    background-color: #1a2632;
    border-radius: 0.6rem;
    padding: 2rem 3.2rem;
  }

  .relay-modal .number-pad-wrapper .number-input-wrapper {
    margin: 1.6rem 0 3.2rem;
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
  }

  .relay-modal .number-pad-wrapper .flag-icon {
    width: 2.4rem;
    height: 1.6rem;
    margin-right: 1.2rem;
  }

  .relay-modal .number-pad-wrapper .input-text {
    background-color: transparent;
    border-color: transparent;
    font-size: 1.6rem;
    color: #f3f3f5;
  }

  .relay-modal .number-pad-wrapper .number-pad-row {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-pack: justify;
    -ms-flex-pack: justify;
    justify-content: space-between;
  }

  .relay-modal .number-pad-wrapper .number-pad-row:not(:last-child) {
    margin-bottom: 2.4rem;
  }

  .relay-modal .number-pad-row .number-key {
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

  .relay-modal .number-pad-row .number-key-top {
    font-size: 2.8rem;
    color: #f3f3f5;
    background: rgba(0, 0, 0, 0.17);
    height: 4.8rem;
    width: 4.8rem;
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

  .relay-modal .number-pad-row .number-key:hover .number-key-top {
    background: rgba(0, 0, 0, 0.4);
  }

  .relay-modal .number-pad-row .number-key-top.no-bg {
    background: transparent;
  }

  .relay-modal .number-pad-row .number-key-top.for-star {
    font-size: 3.2rem;
    padding-top: 1rem;
  }

  .relay-modal .number-pad-row .number-key-btm {
    font-size: 1.3rem;
    color: #afb3b7;
    margin-top: 0.4rem;
  }

  .relay-modal .call-button,
  .relay-modal .call-button:active {
    background-color: #6cbf84;
    border-radius: 0.6rem;
    margin-top: 2rem;
    height: 4rem;
    -ms-flex-negative: 0;
    flex-shrink: 0;
    font-size: 1.35rem;
  }

  .relay-modal .call-button:hover {
    background-color: #3db971;
  }

  .relay-modal.verification .relay-modal-body {
    text-align: center;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
  }

  .relay-modal.verification .verification-input {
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

  .relay-modal.verification .verification-input .mid-line {
    height: 0.2rem;
    width: 1rem;
    margin: 0 0.8rem;
    background-color: var(--border-color-primary);
  }

  .relay-modal.verification .input-group .input-label {
    display: block;
  }

  .relay-modal.verification .input-group .label-text {
    margin: 0;
  }

  .relay-modal.verification .input-group .input-desc-text {
    margin-top: 1.6rem;
    display: block;
  }

  .relay-modal.verification .verification-input .input-text {
    margin-top: 1rem;
    height: 5.6rem;
    font-size: 2.4rem;
  }

  .relay-modal.payout-setup-modal .check-img {
    background-color: var(--background-color-primary);
    border: 0.1rem solid var(--border-color-primary);
    padding: 0.8rem 1.3rem 0.8rem 0.8rem;
    border-radius: 0.4rem;
  }

  .relay-modal.welcome-modal .welcome-modal-body {
    padding: 0;
    display: flex;
    flex-direction: row;
    height: 100%;
    flex-grow: 1;
    position: relative;
  }

  .relay-modal.welcome-modal .onboarding-illustrator-wrapper {
    width: 50%;
    background: #ececec;
    border-radius: 5px 0 0 5px;
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    -webkit-box-pack: center;
    -ms-flex-pack: center;
    justify-content: center;
    -ms-flex-negative: 0;
    flex-shrink: 0;
  }

  .relay-modal.welcome-modal .onboarding-illustrator-wrapper .onboarding-image {
    margin: 10.4rem 3.2rem;
    width: 80%;
  }

  .relay-modal.welcome-modal .onboarding-illustrator-wrapper .onboarding-image.shorter {
    height: 56%;
    max-height: 32rem;
    width: auto;
  }

  .relay-modal.welcome-modal .onboarding-text-wrapper {
    padding: 3.2rem 3.2rem 0;
    position: relative;
    display: flex;
    align-items: center;
    border-radius: 0 8px 8px 0;
    background: #f5f5f5;
  }

  .relay-modal.welcome-modal .onboarding-text-wrapper .relay-modal-footer {
    position: absolute;
    left: 0;
    bottom: 0;
    width: 100%;
  }

  .relay-modal.welcome-modal .onboarding-text-wrapper .text-content {
    margin: 0 -3.2rem;
    padding: 0 3.5rem 9.6rem;
    -webkit-box-flex: 1;
    -ms-flex-positive: 1;
    flex-grow: 1;
    overflow: auto;
    max-height: 100%;
  }

  .relay-modal.welcome-modal .nav-indicator-wrapper {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    -webkit-box-pack: center;
    -ms-flex-pack: center;
    justify-content: center;
    position: relative;
    width: 100%;
    padding: 0.8rem 1.6rem;
    margin-bottom: 4rem;
  }

  .relay-modal.welcome-modal .nav-indicator {
    margin-right: 0.6rem;
    width: 4.8rem;
    height: 0.3rem;
    background: var(--border-color-button);
    border-radius: 5rem;
    -webkit-transition: all 140ms ease-in-out;
    -o-transition: all 140ms ease-in-out;
    transition: all 140ms ease-in-out;
  }

  .relay-modal.welcome-modal .nav-indicator.is-active {
    background: var(--text-color-primary);
  }

  .relay-modal.welcome-modal .nav-indicator:last-child {
    margin-right: 0;
  }

  .relay-modal.welcome-modal .nav-dir-group {
    position: absolute;
    left: 1.6rem;
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
  }

  .relay-modal.welcome-modal .nav-dir-icon {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    -webkit-box-pack: center;
    -ms-flex-pack: center;
    justify-content: center;
    -ms-flex-negative: 0;
    flex-shrink: 0;
    -webkit-box-flex: 0;
    -ms-flex-positive: 0;
    flex-grow: 0;
    height: 2.4rem;
    width: 2.4rem;
    line-height: 0.4rem;
    cursor: pointer;
    border: 0.1rem solid var(--border-color-primary);
    border-radius: 5rem;
    -webkit-transition: all 140ms ease-in-out 0s;
    -o-transition: all 140ms ease-in-out 0s;
    transition: all 140ms ease-in-out 0s;
  }

  .relay-modal.welcome-modal .nav-dir-icon:hover {
    border-color: var(--primary-color);
    color: var(--primary-color);
  }

  .relay-modal.welcome-modal .onboarding-text-wrapper .onboarding-header {
    font-size: 4rem;
    font-weight: var(--font-black);
    margin-bottom: 1.6rem;
    line-height: 1.35;
    margin-top: 1.6rem;
  }

  .relay-modal.welcome-modal .onboarding-text-wrapper .onboarding-info {
    line-height: 2rem;
    letter-spacing: 0.3px;
    margin-top: 1.6rem;
    font-size: 1.3rem;
  }

  .relay-modal.welcome-modal .onboarding-text-wrapper .signature-wrapper {
    margin-top: 2.8rem;
    font-size: 1.3rem;
  }

  .relay-modal.welcome-modal .onboarding-text-wrapper .signature-img {
    height: 4.8rem;
  }

  .relay-modal.welcome-modal .onboarding-text-wrapper .coupon-wrapper {
    margin-top: 1.6rem;
    border: 0.1rem dashed var(--border-color-button);
    background: var(--background-color-primary);
    color: var(--text-color-secondary);
    border-radius: 0.6rem;
    text-align: center;
    padding: 1.6rem;
  }

  .relay-modal.welcome-modal .onboarding-text-wrapper .coupon-code {
    font-size: 3.2rem;
  }

  .relay-modal.welcome-modal .onboarding-video-wrapper {
    width: 26rem;
    height: 14.6rem;
    border: 0.1rem solid var(--border-color-primary);
    border-radius: 0.6rem;
    background-size: cover;
    background-position: center center;
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    -webkit-box-pack: center;
    -ms-flex-pack: center;
    justify-content: center;
    position: relative;
    cursor: pointer;
    margin-top: 3.2rem;
  }

  .relay-modal.welcome-modal .onboarding-video-wrapper .video-overlay {
    width: 100%;
    height: 100%;
    position: absolute;
    background: rgba(26, 38, 50, 0.3);
    border-radius: 0.6rem;
  }

  .relay-modal.welcome-modal .onboarding-video-wrapper .play-icon {
    width: 20%;
    z-index: 1;
  }

  .relay-modal.welcome-modal .lds-ring {
    width: 12px;
    height: 12px;
    margin-left: 0.2rem;
  }

  .relay-modal.welcome-modal .lds-ring div {
    width: 12px;
    height: 12px;
    margin: 3px;
  }

  .relay-modal.welcome-modal .skip-link {
    margin-right: 2rem;
  }

  .relay-modal.start-sub-modal .subscription-product-block {
    border-radius: 0.6rem;
  }

  .relay-modal.start-sub-modal .subscription-product-block.is-opened {
    border-radius: 0.6rem;
    border: 2px solid #000515;
  }

  .relay-modal.start-sub-modal .subscription-product-block:not(:last-child) {
    margin-bottom: 1.6rem;
  }

  .relay-modal.start-sub-modal .subscription-product-block .product-block-body {
    /* border: 0.1rem solid var(--text-color-primary); */
    border-bottom-left-radius: 0.6rem;
    border-bottom-right-radius: 0.6rem;
    border-top: 0;
    padding: 1.6rem 2.4rem;
    display: none;
  }

  .relay-modal.start-sub-modal .subscription-product-block .product-block-body.is-opened {
    display: block;
  }

  .relay-modal.start-sub-modal .subscription-product-block.is-opened .product-block-body {
    display: block;
  }

  .relay-modal.start-sub-modal .subscription-product-block .product-block-body.is-opened {
    display: block;
  }

  .relay-modal.start-sub-modal .subscription-product-block .product-block-body.is-external {
    border: none;
    border-radius: 0;
    border-top: 0;
    background: none;
    padding: 0;
  }

  .relay-modal.start-sub-modal .subscription-product-block .product-plan-toggle-summary {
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

  .relay-modal.start-sub-modal .product-plan-toggle-summary .button-tab {
    height: 2.8rem;
    font-size: 1.3rem;
    padding: 0 1rem;
  }

  .relay-modal.start-sub-modal .product-plan-wrapper {
    display: -ms-grid;
    display: grid;
    -ms-grid-columns: 1fr 1.6rem 1fr;
    grid-template-columns: repeat(2, 1fr);
    grid-gap: 1.6rem;
    margin-top: 2.4rem;
    margin-bottom: 0.8rem;
  }

  .relay-modal.start-sub-modal .product-plan-seats,
  .relay-modal.start-sub-modal .product-plan {
    color: #666;
  }

  .relay-modal.start-sub-modal .product-block-divider {
    display: none;
  }

  .relay-modal.start-sub-modal .subscription-product-block.is-opened .product-block-divider {
    margin: 0;
    height: 1px;
    background: #e0e0e0;
    margin-left: 3.4rem;
    margin-right: 2.4rem;
    display: block;
  }

  .relay-modal.start-sub-modal .product-plan-wrapper.for-addons {
    grid-gap: 1.6rem;
  }

  .relay-modal.start-sub-modal .subscription-product-block .product-block-head,
  .relay-modal.start-sub-modal .product-plan-block {
    position: relative;
  }

  .relay-modal.start-sub-modal .subscription-product-block .product-block-name-desc {
    border: 0.1rem solid var(--border-color-button);
    border-radius: 0.6rem;
    width: 100%;
    padding: 0 2.4rem 0 2.4rem;
    height: 8rem;
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-pack: center;
    -ms-flex-pack: center;
    justify-content: center;
    -webkit-box-orient: vertical;
    -webkit-box-direction: normal;
    -ms-flex-direction: column;
    flex-direction: column;
    -webkit-transition: all 140ms ease-in-out 0s;
    -o-transition: all 140ms ease-in-out 0s;
    transition: all 140ms ease-in-out 0s;
  }

  .relay-modal.start-sub-modal .subscription-product-block.is-opened .product-block-name-desc {
    border: 0.1rem solid transparent;
  }

  .relay-modal.start-sub-modal .subscription-product-block.is-opened .product-block-name-desc {
    /* border: 0.1rem solid #000515; */
    border-bottom-left-radius: 0;
    border-bottom-right-radius: 0;
  }

  .relay-modal.start-sub-modal .product-plan-block .product-plan-content {
    border: 0.1rem solid var(--border-color-button);
    border-radius: 0.6rem;
    width: 100%;
    height: 100%;
    padding: 5.5rem 1.6rem 1.6rem;
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-orient: vertical;
    -webkit-box-direction: normal;
    -ms-flex-direction: column;
    flex-direction: column;
    -webkit-transition: all 140ms ease-in-out 0s;
    -o-transition: all 140ms ease-in-out 0s;
    transition: all 140ms ease-in-out 0s;
  }

  .relay-modal.start-sub-modal .product-block-checkbox {
    position: absolute;
    top: 50%;
    -webkit-transform: translateY(-50%);
    -ms-transform: translateY(-50%);
    transform: translateY(-50%);
    right: 2.4rem;
    -webkit-appearance: none;
    -moz-appearance: none;
    appearance: none;
    font-size: inherit;
    width: 2.4rem;
    height: 2.4rem;
    min-width: 2.4rem;
    min-height: 2.4rem;
    border: 0.1rem solid var(--border-color-button);
    border-radius: 50%;
    margin: 0;
    color: inherit;
    outline: none;
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    -webkit-box-pack: center;
    -ms-flex-pack: center;
    justify-content: center;
    -ms-flex-negative: 0;
    flex-shrink: 0;
    -webkit-box-flex: 0;
    -ms-flex-positive: 0;
    flex-grow: 0;
    font-family: "Font Awesome 5 Free";
    -webkit-transition: all 140ms ease-in-out 0s;
    -o-transition: all 140ms ease-in-out 0s;
    transition: all 140ms ease-in-out 0s;
  }

  .relay-modal.start-sub-modal .product-plan-block .product-block-checkbox {
    top: 3rem;
    left: 1.6rem;
  }

  .relay-modal.start-sub-modal .product-block-checkbox:checked::before {
    content: "";
    font-weight: 900;
    font-size: 1rem;
    display: inline-block;
    -moz-osx-font-smoothing: grayscale;
    -webkit-font-smoothing: antialiased;
    display: inline-block;
    font-style: normal;
    font-variant: normal;
    text-rendering: auto;
    line-height: 1;
  }

  .relay-modal.start-sub-modal .subscription-product-block .product-plan-radio {
    position: absolute;
    top: 1.6rem;
    left: 1.6rem;
    -webkit-appearance: none;
    -moz-appearance: none;
    appearance: none;
    width: 2.4rem;
    height: 2.4rem;
    min-width: 2.4rem;
    min-height: 2.4rem;
    border: 0.1rem solid var(--border-color-button);
    border-radius: 50%;
    margin: 0;
    color: inherit;
    outline: none;
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    -webkit-box-pack: center;
    -ms-flex-pack: center;
    justify-content: center;
    -ms-flex-negative: 0;
    flex-shrink: 0;
    -webkit-box-flex: 0;
    -ms-flex-positive: 0;
    flex-grow: 0;
    -webkit-transition: all 140ms ease-in-out 0s;
    -o-transition: all 140ms ease-in-out 0s;
    transition: all 140ms ease-in-out 0s;
  }

  .relay-modal.start-sub-modal .subscription-product-block .product-plan-radio:checked::before {
    content: " ";
    width: 1.6rem;
    height: 1.6rem;
    min-width: 1.6rem;
    min-height: 1.6rem;
    display: inline-block;
    background: var(--text-color-primary);
    display: inline-block;
    border-radius: 50%;
    -webkit-transition: all 140ms ease-in-out 0s;
    -o-transition: all 140ms ease-in-out 0s;
    transition: all 140ms ease-in-out 0s;
  }

  .relay-modal.start-sub-modal .subscription-product-block .product-block-checkbox:checked + .product-block-name-desc {
    border: 2px solid #000515 !important;
    cursor: pointer;
    border: none;
  }

  .relay-modal.start-sub-modal
    .subscription-product-block.is-opened
    .product-block-checkbox:checked
    + .product-block-name-desc {
    border: 1px solid transparent !important;
  }

  .relay-modal.start-sub-modal .subscription-product-block .product-plan-radio:checked + .product-plan-content,
  .relay-modal.start-sub-modal .product-block-checkbox:checked + .product-plan-content {
    border-color: var(--text-color-primary);
    cursor: pointer;
  }

  .relay-modal.start-sub-modal .product-block-checkbox:checked,
  .relay-modal.start-sub-modal .subscription-product-block .product-plan-radio:checked {
    color: var(--text-color-primary);
    border-color: var(--text-color-primary);
    -webkit-transition: all 140ms ease-in-out 0s;
    -o-transition: all 140ms ease-in-out 0s;
    transition: all 140ms ease-in-out 0s;
  }

  /* .relay-modal.start-sub-modal
  .subscription-product-block
  .product-block-name-desc:hover, */
  .relay-modal.start-sub-modal .product-block-head:hover .product-block-checkbox,
  .relay-modal.start-sub-modal .product-plan-content:hover,
  .relay-modal.start-sub-modal .product-plan-block:hover .product-plan-radio,
  .relay-modal.start-sub-modal .product-plan-block:hover .product-block-checkbox {
    color: var(--text-color-primary);
    border-color: var(--text-color-primary);
    cursor: pointer;
  }

  .relay-modal.start-sub-modal .subscription-product-block .product-block-name,
  .relay-modal.start-sub-modal .subscription-product-block .product-plan-name,
  .relay-modal.start-sub-modal .subscription-product-block .product-plan-price {
    font-size: 1.4rem;
    margin-bottom: 0.4rem;
  }

  .relay-modal.start-sub-modal .subscription-product-block .product-plan-price {
    margin-top: 2.4rem;
    margin-bottom: 0.2rem;
  }

  .relay-modal.start-sub-modal .subscription-product-block .product-block-desc,
  .relay-modal.start-sub-modal .subscription-product-block .product-plan-billing {
    color: var(--text-color-secondary);
  }

  .relay-modal.start-sub-modal .product-plan-block .product-addon-name {
    font-size: 1.35rem;
    line-height: 1.4;
    height: 3.6rem;
  }

  .relay-modal.start-sub-modal .product-plan-block .product-addon-price {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-orient: vertical;
    -webkit-box-direction: normal;
    -ms-flex-direction: column;
    flex-direction: column;
    margin-top: 0.8rem;
  }

  .relay-modal.start-sub-modal .product-plan-block .product-addon-desc {
    margin-top: 1rem;
  }

  .relay-modal.start-sub-modal .product-plan-block .product-addon-item {
    margin-top: 0.8rem;
    font-size: 1.3rem;
  }

  .relay-modal.start-sub-modal .product-addon-item i {
    font-size: 1.1rem;
  }

  .relay-modal.start-sub-modal .product-addon-item .item-text {
    margin-left: 0.4rem;
  }

  .relay-modal.start-sub-modal .product-plan-block .input-label {
    margin-bottom: 0.8rem;
    font-size: 1.3rem;
  }

  .relay-modal.start-sub-modal .subscription-product-block .input-sub-group {
    margin: 0;
  }

  .relay-modal .checkout-items-wrapper {
    padding: 2.6rem 0 0;
    margin: -3rem -3rem 3rem;
    border-bottom: 0.1rem solid var(--border-color-primary);
  }

  .relay-modal .checkout-items-wrapper.inline {
    padding: 1.6rem 0 0;
    margin: 0;
    border: 0.1rem solid var(--border-color-primary);
    border-radius: 0.6rem;
  }

  .relay-modal .checkout-items-wrapper .checkout-items-top {
    background: var(--neutral-color);
    border-radius: 0.6rem;
  }

  .relay-modal.start-sub-modal .checkout-items-wrapper .checkout-items-bottom {
    padding-top: 0.8rem;
  }

  .relay-modal .checkout-items-wrapper .checkout-item-group {
    padding: 0 3.4rem 1.6rem;
    border-bottom: 0.1rem solid var(--border-color-primary);
    margin-bottom: 1.6rem;
  }

  .relay-modal .checkout-items-wrapper .checkout-item-group.no-borders {
    border-bottom: none;
  }

  .relay-modal .checkout-items-wrapper.inline .checkout-item-group {
    padding-left: 1.6rem;
    padding-right: 1.6rem;
  }

  .relay-modal .checkout-items-top .checkout-item-group {
    padding: 0 0 1.6rem;
    margin: 0 3.4rem 1.6rem;
  }

  .relay-modal .checkout-items-wrapper.inline .checkout-items-top .checkout-item-group {
    margin-left: 1.6rem;
    margin-right: 1.6rem;
    padding: 0 0 1.6rem;
  }

  .relay-modal .checkout-items-bottom .checkout-item-group {
    border-bottom: none;
    padding-top: 0.8rem;
    padding-bottom: 0;
  }

  .relay-modal .checkout-items-wrapper .checkout-item-group:last-child {
    margin-bottom: 0;
  }

  .relay-modal .checkout-items-wrapper .checkout-item-top,
  .relay-modal .checkout-items-wrapper .checkout-item-bottom {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-pack: justify;
    -ms-flex-pack: justify;
    justify-content: space-between;
    -webkit-box-align: start;
    -ms-flex-align: start;
    align-items: flex-start;
  }

  .relay-modal .checkout-items-wrapper .checkout-item-top {
    font-size: 1.3rem;
  }

  .relay-modal .checkout-item-group.for-total {
    border-top: 0.1rem solid var(--border-color-primary);
    padding-top: 1.6rem;
    padding-bottom: 1.6rem;
    background: var(--background-color-primary);
  }

  .relay-modal .checkout-item-group.for-total .checkout-item-top {
    font-size: 1.4rem;
  }

  .relay-modal .checkout-items-wrapper .checkout-item-left,
  .relay-modal .checkout-items-wrapper .checkout-item-right {
    width: 49%;
  }

  .relay-modal .checkout-items-wrapper .checkout-item-right {
    width: 49%;
    text-align: right;
  }

  .relay-modal .checkout-items-wrapper .checkout-item-bottom {
    color: var(--text-color-secondary);
    margin-top: 0.2rem;
  }

  .relay-modal .input-group.update-block {
    padding: 1.6rem 1.6rem 0.8rem;
    border: 0.1rem solid var(--border-color-primary);
    border-radius: 0.2rem;
    background-color: var(--background-color-primary);
  }

  .relay-modal .input-group.update-block + .is-divider.modal-separator {
    margin: 1.2rem 0 3.2rem;
  }

  .relay-modal .single-line-child.has-info {
    border-right: 0.1rem solid var(--border-color-primary);
    -ms-flex-item-align: start;
    align-self: flex-start;
  }

  .relay-modal .relay-modal-body .progress-wrapper {
    width: 56%;
  }

  .relay-modal .progress-wrapper .progress {
    width: 100%;
    height: 0.7rem;
    border-radius: 30rem;
    margin-bottom: 0 !important;
  }

  .relay-modal .progress-wrapper .progress::-webkit-progress-bar {
    background-color: #e8ecf1;
  }

  .relay-modal .progress-wrapper .progress::-webkit-progress-value {
    background-color: #e67e22;
    border-radius: 30rem;
  }

  .relay-modal .progress-wrapper .progress::-moz-progress-bar {
    background-color: #e67e22;
  }

  .relay-modal .progress-wrapper .progress::-ms-fill {
    background-color: #e67e22;
    border: none;
  }

  .relay-modal.verification-preference-modal .relay-modal-body {
    text-align: center;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
  }

  .relay-modal.verification-preference-modal .input-group {
    width: auto;
  }

  .relay-modal.verification-preference-modal .import-csv-detail-wrapper {
    width: 80%;
    margin-bottom: 1.6rem;
  }

  .relay-modal.verification-preference-modal .import-csv-detail-wrapper {
    width: 80%;
    margin-bottom: 1.6rem;
  }

  .relay-modal.verification-preference-modal .tooltip-group,
  .relay-modal .relay-modal-table-column.has-date .tooltip-group {
    position: unset;
  }

  .relay-modal.verification-preference-modal .tooltip-container {
    position: absolute;
    display: -webkit-inline-box;
    display: -ms-inline-flexbox;
    display: inline-flex;
  }

  .relay-modal.verification-preference-modal .tooltip-content {
    position: relative;
    top: -13.6rem;
    left: 1rem;
    text-align: left;
    width: 48rem;
  }

  .relay-modal.verification-preference-modal .tooltip-group .tooltip-content-ext {
    top: 14.4rem;
  }

  .relay-modal .relay-modal-table-column.has-date .tooltip-container {
    position: relative;
  }

  .relay-modal .relay-modal-table-column.has-date .tooltip-content {
    position: absolute;
    top: 3.1rem;
    left: -16.2rem;
    text-align: left;
    width: 27rem;
  }

  .relay-modal .relay-modal-table-column.has-date .tooltip-content-ext {
    left: unset;
    right: 11.2rem;
    top: -0.6rem;

    z-index: -1;
    -ms-transform: rotate(45deg);
    -webkit-transform: rotate(45deg);
    transform: rotate(45deg);
  }

  .relay-modal.routing-order-modal .table.is-hoverable .table-row:hover {
    cursor: grab;
    cursor: -webkit-grab;
  }

  .relay-modal.routing-order-modal .relay-modal-body.form-body {
    overflow: auto;
    max-height: 520px;
    display: block;
    padding: 0;
  }

  .relay-modal.routing-order-modal .table.is-hoverable .table-row:active {
    cursor: grabbing;
    cursor: -webkit-grabbing;
  }

  .relay-modal.routing-order-modal .table-wrapper {
    padding: 0;
  }

  .relay-modal.routing-order-modal .table.routing-order {
    border-left: 0px solid #e0e0e0;
    border-right: 0px solid #e0e0e0;
    border-top: 0px solid #e0e0e0;
    border-radius: 0px;
    margin-bottom: 2.4rem;
  }

  .relay-modal.routing-order-modal .table.routing-order .table-body {
    overflow: auto;
    height: fit-content;
    max-height: 380px;
  }

  /* Create Rules Modal Styles */
  .relay-modal .rule-setup-wrapper {
    width: 28%;
    -ms-flex-negative: 0;
    flex-shrink: 0;
    -webkit-box-flex: 0;
    -ms-flex-positive: 0;
    flex-grow: 0;
    padding: 0;
    margin: 0;
    border-right: 0.1rem solid var(--border-color-primary);
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-orient: vertical;
    -webkit-box-direction: normal;
    -ms-flex-direction: column;
    flex-direction: column;
  }

  .relay-modal .rule-setup-wrapper .search-rules-wrapper {
    border-bottom: 0.1rem solid var(--border-color-primary);
    padding: 2.4rem;
    margin: 0;
  }

  .relay-modal .rule-setup-wrapper .rule-setup-inner {
    overflow-x: auto;
    overflow-y: none;
    -webkit-box-flex: 1;
    -ms-flex-positive: 1;
    flex-grow: 1;
    padding: 2.4rem 2.4rem 4rem;
  }

  .relay-modal .rule-setup-wrapper .existing-rule-list {
    padding: 0 0 4rem;
  }

  .relay-modal .rule-setup-wrapper .existing-rule-item {
    padding: 2.4rem;
    border-bottom: 0.1rem solid var(--border-color-primary);
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    background: var(--neutral-color);
    -webkit-transition: background 140ms ease-in-out 0s;
    -o-transition: background 140ms ease-in-out 0s;
    transition: background 140ms ease-in-out 0s;
    cursor: pointer;
  }

  .relay-modal .rule-setup-wrapper .existing-rule-item:hover,
  .relay-modal .rule-setup-wrapper .existing-rule-item.selected {
    background: var(--background-color-primary);
  }

  .relay-modal .rule-setup-wrapper .existing-rule-detail {
    width: 88%;
    margin-right: auto;
  }

  .relay-modal .rule-setup-wrapper .existing-rule-desc {
    width: 100%;
    white-space: nowrap;
    overflow: hidden;
    -o-text-overflow: ellipsis;
    text-overflow: ellipsis;
    margin-top: 0.4rem;
  }

  .relay-modal .rule-builder-wrapper {
    padding: 2.4rem;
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
    overflow-y: auto;
  }

  .relay-modal .rule-builder-wrapper.has-existing-rule {
    background: var(--background-color-primary);
  }

  .relay-modal .rule-builder-wrapper .unlink-template-notification {
    margin: 0 0 2.4rem;
  }

  .relay-modal .rule-builder-wrapper .button:not(.clone-btn) {
    margin-right: 0.8rem;
  }

  .relay-modal .rule-builder-wrapper .rules-add-link {
    font-weight: var(--font-bold);
    font-size: 1.3rem;
    color: var(--link-color-hover);
    height: 3.4rem;
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
  }

  .relay-modal .rule-builder-wrapper .rules-add-link:hover {
    color: var(--text-color-primary);
  }

  .relay-modal .rule-builder-wrapper .head-node-wrapper {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
  }

  .relay-modal .rule-builder-wrapper .decision-node-wrapper {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    padding: 2.4rem 0;
    position: relative;
  }

  .relay-modal .rule-builder-wrapper .decision-node-wrapper:not(.first)::before {
    content: " ";
    position: absolute;
    left: 1.6rem;
    top: 0;
    width: 0.1rem;
    height: 2.4rem;
    background: var(--border-color-button);
  }

  .relay-modal .rule-builder-wrapper .decision-node-wrapper:not(.last)::after {
    content: " ";
    position: absolute;
    left: 1.6rem;
    bottom: 0;
    width: 0.1rem;
    height: 2.4rem;
    background: var(--border-color-button);
  }

  .relay-modal .rule-builder-wrapper .nested-node-wrapper {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    background: var(--neutral-color);
    border: 0.1rem solid var(--border-color-button);
    border-radius: 0.6rem;
    padding: 1.6rem;
  }

  .relay-modal .rule-builder-wrapper .action-node-wrapper {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-orient: vertical;
    -webkit-box-direction: normal;
    -ms-flex-direction: column;
    flex-direction: column;
    background: var(--background-color-primary);
    border: 0.1rem solid var(--border-color-button);
    border-radius: 0.6rem;
    padding: 1.6rem;
  }

  .relay-modal .rule-builder-wrapper .action-node-top {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
  }

  .relay-modal .rule-builder-wrapper .action-node-child {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
  }

  .relay-modal .rule-builder-wrapper .action-node-bottom {
    margin-top: 0.8rem;
  }

  .relay-modal .rule-builder-wrapper .input-text.sm-input {
    width: 4rem;
    height: 3rem;
    text-align: center;
    margin-right: 0.8rem;
  }

  .relay-modal .rule-builder-wrapper .input-text.lg-input {
    width: 18rem;
    height: 3rem;
    margin-right: 0.8rem;
  }

  .relay-modal .rule-builder-wrapper .select-option {
    padding-right: 3rem;
    padding-left: 1.4rem;
    height: 3rem;
    margin-right: 0.8rem;
  }

  .relay-modal .rule-builder-wrapper .select-option.sm {
    width: 14rem;
  }

  .relay-modal .rule-builder-wrapper .select-option.lg {
    width: 24rem;
  }

  .relay-modal .rule-builder-wrapper .conversation-content-input {
    margin-bottom: 0;
  }

  .relay-modal .rule-builder-wrapper .rules-tag-wrapper {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
  }

  .relay-modal .rule-builder-wrapper .rules-tag {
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
    background: var(--neutral-color);
    border-radius: 5rem;
    margin: 0.4rem 0.6rem 0.4rem 0;
    -webkit-transition: background-color 140ms ease-in-out 0s;
    -o-transition: background-color 140ms ease-in-out 0s;
    transition: background-color 140ms ease-in-out 0s;
  }

  .relay-modal .rule-builder-wrapper .rules-tag:hover {
    background: var(--background-color-primary);
    cursor: pointer;
  }

  .relay-modal .rule-builder-wrapper .rules-template-wrapper {
    background: var(--neutral-color);
    border: 0.1rem solid var(--border-color-primary);
    width: auto;
    padding: 1.4rem;
    font-size: 1.3rem;
    border-radius: 0.4rem;
    margin: 1.2rem 0 0;
  }

  .relay-modal .rule-builder-wrapper .campaign-notification-wrapper {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-orient: horizontal;
    -webkit-box-direction: normal;
    -ms-flex-direction: row;
    flex-direction: row;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    background: var(--background-color-primary);
    color: var(--text-color-primary);
    padding: 1.4rem;
    border: 0.1rem solid var(--border-color-primary);
    border-radius: 0.6rem;
    line-height: 2rem;
    margin-bottom: 1.6rem;
  }

  .relay-modal .rule-builder-wrapper .campaign-notification-wrapper .campaign-notification-em {
    font-weight: var(--font-bold);
    color: var(--primary-color);
  }

  .relay-modal .rule-builder-wrapper .campaign-notification-wrapper .button {
    margin-left: auto;
  }

  .relay-modal .rule-builder-wrapper .template-subject-title {
    font-weight: var(--font-bold);
  }

  .relay-modal .rule-builder-wrapper .template-body {
    margin-top: 1.6rem;
  }

  .relay-modal .rule-builder-wrapper .template-variable {
    font-style: italic;
  }

  .relay-modal .modal-actions-wrapper {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    width: 80%;
    margin: 3.2rem auto;
    -webkit-box-pack: center;
    -ms-flex-pack: center;
    justify-content: center;
  }

  .relay-modal .modal-actions-wrapper .modal-actions-card {
    width: 48%;
    margin: 0 1.6rem;
    padding: 2.4rem;
    background: var(--background-color-primary);
    border: 0.1rem solid var(--border-color-primary);
    border-radius: 0.6rem;
  }

  /* Distrobird Modal Footer Styles */

  .relay-modal.welcome-modal .relay-modal-footer {
    border-top: 0.1rem solid var(--border-color-primary);
  }

  .relay-modal .relay-modal-footer {
    height: 6.4rem;
    -ms-flex-negative: 0;
    flex-shrink: 0;
    padding: 0 3rem;
    border-bottom-left-radius: 0.5rem;
    border-bottom-right-radius: 0.5rem;
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    -webkit-box-pack: end;
    -ms-flex-pack: end;
    justify-content: flex-end;
    background: var(--background-color-primary);
    border-top: 0.1rem solid var(--border-color-primary);
  }

  .relay-modal .relay-modal-footer .button-group {
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -ms-flex-preferred-size: auto;
    flex-basis: auto;
    -webkit-box-flex: 0;
    -ms-flex-positive: 0;
    flex-grow: 0;
    -ms-flex-negative: 0;
    flex-shrink: 0;
    -webkit-box-pack: center;
    -ms-flex-pack: center;
    justify-content: center;
    margin-left: 0.8rem;
  }

  .relay-modal .relay-modal-footer .button:not(.send-options) {
    margin-left: 0.8rem;
    border-radius: 66px;
  }

  .relay-modal .relay-modal-footer .button.left,
  .relay-modal .relay-modal-footer-subtext {
    margin-left: 0;
    margin-right: auto;
  }

  .relay-modal .relay-modal-footer .checkbox-group {
    margin-right: auto;
    margin-top: 0;
  }

  .relay-modal .relay-modal-footer .checkbox-label {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
  }

  .relay-modal .relay-modal-footer .checkbox-label-text {
    margin-right: 0.4rem;
  }

  .relay-modal .relay-modal-footer .tooltip-icon {
    height: 2rem;
  }

  .relay-modal .relay-modal-footer .copy-code-confirm {
    font-family: monospace;
    font-size: 1.6rem;
    margin-right: auto;
  }

  audio.left-text {
    width: 0;
  }

  .relay-modal-body {
    max-height: 80vh;
    overflow-y: auto;
  }

  .relay-modal.map-attributes-modal .relay-modal-body {
    max-height: 68vh;
  }

  .configure-keypress-block .single-line-child .select-field-option {
    margin-right: 1rem;
  }

  .relay-modal .configure-keypress-block .single-line-child.right .intl-tel-input {
    width: 94% !important;
    margin-right: 0.7rem;
  }

  /* Onboarding Modal Styles */
  .relay-modal .onboarding-main-wrapper {
    height: 100%;
    overflow: auto;
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    width: 100%;
    -webkit-box-flex: 1;
    -ms-flex-positive: 1;
    flex-grow: 1;
  }

  .relay-modal .onboarding-form-wrapper {
    width: 100%;
    padding: 3.2rem 4.8rem;
    margin: 0;
    position: relative;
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
    overflow-y: auto;
  }

  .relay-modal .onboarding-form-wrapper.new {
    padding: 0 32px 32px 32px;
  }

  .relay-modal .onboarding-form-wrapper .input-group,
  .relay-modal .onboarding-form-wrapper .input-form-tag {
    width: 100%;
    max-width: 100%;
  }

  .relay-modal .onboarding-main-wrapper .button {
    height: 3.8rem;
    font-size: 1.3rem;
    width: 100%;
    margin-bottom: 1.6rem;
  }

  .relay-modal .onboarding-form-wrapper .onboarding-form-header-wrapper {
    width: 100%;
  }

  .relay-modal .onboarding-form-wrapper .onboarding-form-header-wrapper.new {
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
    border-bottom: 1px solid #e0e0e0;
    margin-bottom: 42px;
  }

  .relay-modal .onboarding-form-wrapper .onboarding-form-header-wrapper.new.no-title {
    border-bottom: 0px solid #e0e0e0;
    margin-bottom: 0px;
  }

  .relay-modal .onboarding-form-wrapper .onboarding-form-header {
    font-size: 1.8rem;
    font-weight: var(--font-bold);
    margin-bottom: 0.2rem;
  }

  .relay-modal .onboarding-form-wrapper .onboarding-form-subheader {
    line-height: 1.8;
  }

  .relay-modal .onboarding-form-wrapper .input-group.for-signup {
    margin-bottom: 1.2rem;
  }

  .relay-modal .onboarding-form-wrapper .button.for-google {
    font-family: var(--font-regular) !important;
    border-color: var(--border-color-button) !important;
    border-radius: 0.6rem !important;
    color: var(--text-color-primary) !important;
    background-color: var(--neutral-color) !important;
    font-size: 1.25rem !important;
    -webkit-box-shadow: none !important;
    box-shadow: none !important;
    line-height: 0;
  }

  .relay-modal .onboarding-form-wrapper .button.for-google div {
    background: transparent !important;
    padding: 0 !important;
    margin-right: 1.4rem !important;
    -webkit-transform: scale(0.9);
    -ms-transform: scale(0.9);
    transform: scale(0.9);
  }

  .relay-modal .onboarding-form-wrapper .button.for-google span {
    padding: 0 !important;
  }

  .relay-modal .onboarding-form-wrapper .button.for-google:hover,
  .relay-modal .onboarding-form-wrapper .button.for-google:focus {
    border-color: #4285f4 !important;
    color: #4285f4 !important;
    background-color: rgba(66, 133, 244, 0.04) !important;
    opacity: 1 !important;
  }

  .relay-modal .onboarding-form-wrapper .button.is-disabled.for-google:hover,
  .relay-modal .onboarding-form-wrapper .button.is-disabled.for-google:focus {
    border-color: var(--border-color-button) !important;
    color: var(--text-color-primary) !important;
    background-color: var(--neutral-color) !important;
    opacity: 0.5 !important;
  }

  .relay-modal .onboarding-form-wrapper .button.for-office:hover,
  .relay-modal .onboarding-form-wrapper .button.for-office:focus {
    border-color: #f25022;
    color: #f25022;
    background-color: rgba(242, 80, 34, 0.04);
  }

  .relay-modal .onboarding-form-wrapper .button.is-disabled.for-office:hover,
  .relay-modal .onboarding-form-wrapper .button.is-disabled.for-office:focus {
    border-color: var(--border-color-button);
    color: var(--text-color-primary);
    background-color: var(--neutral-color);
  }

  .relay-modal .onboarding-form-wrapper .email-signup-icon {
    width: 1.4rem;
    margin-right: 1.6rem;
  }

  .relay-modal .onboarding-main-wrapper hr.section-divider {
    padding-top: 0.1rem;
    margin: 0 0 2rem;
    background-color: var(--border-color-button);
    height: auto;
    width: 100%;
  }

  .relay-modal .onboarding-main-wrapper .is-divider {
    width: 100%;
    margin: 2.6rem 0 2rem;
    border-color: var(--border-color-button);
  }

  .relay-modal .onboarding-main-wrapper .is-divider[data-content]::after {
    font-size: 1.3rem;
    color: var(--text-color-secondary);
    padding: 0rem 1.8rem;
    background: var(--neutral-color);
  }

  .relay-modal .onboarding-form-wrapper .forgot-password-link {
    margin-top: -1.8rem;
    text-decoration: underline;
  }

  /* Merge Conversation Modal Styles */
  .relay-modal .timeline-event-wrapper {
    border: 0.1rem solid var(--border-color-button);
    border-radius: 0.6rem;
  }

  .relay-modal .timeline-event-wrapper.is-active {
    border-color: var(--text-color-primary);
  }

  .relay-modal .timeline-event-wrapper .timeline-event-header {
    background: var(--background-color-primary);
    border-top-left-radius: 0.6rem;
    border-top-right-radius: 0.6rem;
    text-align: center;
    font-weight: var(--font-bold);
    color: var(--text-color-secondary);
    padding: 0.8rem 0;
  }

  .relay-modal .timeline-event-wrapper .timeline-event-body {
    border-top: 0.1rem solid var(--border-color-button);
    border-radius: 0.6rem;
    margin: 0 -0.1rem;
    padding: 1.6rem;
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
  }

  .relay-modal .timeline-event-wrapper.is-active .timeline-event-body {
    border-top-color: var(--text-color-primary);
  }

  .relay-modal .timeline-event-body .timeline-event-details {
    display: -ms-grid;
    display: grid;
  }

  .relay-modal .timeline-event-body .timeline-event-subject {
    font-weight: var(--font-bold);
    margin-bottom: 0.4rem;
    width: 100%;
    white-space: nowrap;
    overflow: hidden;
    -o-text-overflow: ellipsis;
    text-overflow: ellipsis;
  }

  .relay-modal .timeline-event-body .timeline-event-snippet {
    width: 100%;
    white-space: nowrap;
    overflow: hidden;
    -o-text-overflow: ellipsis;
    text-overflow: ellipsis;
    color: var(--text-color-secondary);
  }

  .relay-modal .timeline-event-body .merge-conv-checkbox {
    -webkit-appearance: none;
    -moz-appearance: none;
    appearance: none;
    font-size: inherit;
    width: 3.2rem;
    height: 3.2rem;
    min-width: 3.2rem;
    min-height: 3.2rem;
    border: 0.1rem solid var(--border-color-button);
    border-radius: 50%;
    margin: 0;
    margin-right: 1.6rem;
    color: inherit;
    outline: none;
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    -webkit-box-pack: center;
    -ms-flex-pack: center;
    justify-content: center;
    -ms-flex-negative: 0;
    flex-shrink: 0;
    -webkit-box-flex: 0;
    -ms-flex-positive: 0;
    flex-grow: 0;
    font-family: "Font Awesome 5 Free";
    -webkit-transition: all 140ms ease-in-out 0s;
    -o-transition: all 140ms ease-in-out 0s;
    transition: all 140ms ease-in-out 0s;
  }

  .relay-modal .timeline-event-body .merge-conv-checkbox:checked::before {
    content: "\f00c";
    font-weight: 900;
    font-size: 1.4rem;
    display: inline-block;
    -moz-osx-font-smoothing: grayscale;
    -webkit-font-smoothing: antialiased;
    display: inline-block;
    font-style: normal;
    font-variant: normal;
    text-rendering: auto;
    line-height: 1.4;
  }

  .relay-modal .timeline-event-body .merge-conv-checkbox:checked {
    color: var(--text-color-primary);
    border-color: var(--text-color-primary);
  }

  .relay-modal .timeline-event-body .merge-conv-checkbox:hover {
    color: var(--text-color-primary);
    border-color: var(--text-color-primary);
    cursor: pointer;
  }

  .relay-modal.inbound-call-modal .call-details-wrapper {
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
    border-radius: 0.6rem;
    background: var(--background-color-dark);
    color: var(--neutral-color);
    padding: 3.2rem 0;
  }

  .relay-modal.inbound-call-modal .caller-avatar-wrapper {
    margin-bottom: 2.4rem;
    position: relative;
  }

  .relay-modal.inbound-call-modal .caller-avatar-wrapper .caller-avatar {
    height: 12rem;
    border-radius: 50rem;
  }

  .relay-modal.inbound-call-modal .caller-avatar-wrapper .progress-ring {
    position: absolute;
    left: -11px;
    top: -11px;
  }

  .relay-modal.inbound-call-modal .caller-details {
    margin-bottom: 2.4rem;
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

  .relay-modal.inbound-call-modal .caller-details .caller-name {
    margin-top: 0.4rem;
  }

  .relay-modal.inbound-call-modal .call-actions {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
  }

  .relay-modal.inbound-call-modal .call-actions .call-action {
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

  .relay-modal.inbound-call-modal .call-actions .call-action:not(:last-of-type) {
    margin-right: 1.4rem;
  }

  .relay-modal.inbound-call-modal .call-actions .call-action.accept-call {
    background: var(--accent-color);
  }

  .relay-modal.inbound-call-modal .call-actions .call-action.accept-call:hover {
    background: #3a9861;
  }

  .relay-modal.inbound-call-modal .call-actions .call-action.accept-call:active {
    background: var(--accent-color);
    -webkit-box-shadow: 0 0 0 0.125em rgba(39, 174, 96, 0.25);
    box-shadow: 0 0 0 0.125em rgba(39, 174, 96, 0.25);
  }

  .relay-modal.inbound-call-modal .call-actions .call-action.ignore-call {
    color: #f3f3f5;
    border: 0.1rem solid #4d5864;
  }

  .relay-modal.inbound-call-modal .call-actions .call-action.ignore-call:hover {
    background: #4d5864;
  }

  .relay-modal.inbound-call-modal .call-actions .call-action.ignore-call:active {
    background: #495461;
    -webkit-box-shadow: 0 0 0 0.125em rgba(50, 115, 220, 0.25);
    box-shadow: 0 0 0 0.125em rgba(50, 115, 220, 0.25);
  }

  .relay-modal.post-action-modal .relay-modal-body .post-action-illustration {
    margin-bottom: 0.8rem;
  }

  .relay-modal.post-action-modal .relay-modal-body .relay-modal-head {
    font-size: 1.6rem;
    margin-bottom: 1.6rem;
  }

  .relay-modal.post-action-modal .relay-modal-body .relay-modal-info {
    color: var(--text-color-secondary);
    margin-bottom: 1.6rem;
  }

  .relay-modal.post-action-modal .relay-modal-body .post-action-wrapper {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-orient: vertical;
    -webkit-box-direction: normal;
    -ms-flex-direction: column;
    flex-direction: column;
    width: 100%;
    margin-bottom: 0.8rem;
  }

  .relay-modal.post-action-modal .post-action-wrapper .button {
    width: 100%;
  }

  .relay-modal.post-action-modal .post-action-wrapper .button:not(:last-child) {
    margin-bottom: 0.8rem;
  }

  .relay-modal.post-action-modal .is-divider {
    width: 100%;
    margin: 2.6rem 0;
    border-color: var(--border-color-button);
  }

  .relay-modal.post-action-modal .is-divider[data-content]::after {
    font-size: 1.3rem;
    color: var(--text-color-secondary);
    padding: 0rem 1.8rem;
    background: var(--neutral-color);
  }

  .relay-modal.post-action-modal .button {
    -ms-flex-negative: 0;
    flex-shrink: 0;
  }

  .relay-modal-video-container {
    background: #000515;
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
  }

  .relay-modal-control {
    height: 70px;
    width: 70px;
    border-radius: 50%;
    background: rgba(196, 196, 196, 0.35);
    position: absolute;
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
    left: 50%;
    top: 50%;
    transform: translate(-50%, -50%);
  }

  .relay-modal-control::after {
    content: "";
    position: relative;
    width: 0;
    height: 0;
    margin-left: 3.5px;
    border-top: 10px solid transparent;
    border-left: 20px solid #fff;
    border-bottom: 10px solid transparent;
  }

  .relay-modal-popup {
    position: absolute;
    bottom: 16px;
    right: 16px;
    background: #f5f5f5;
    border-radius: 6px;
    width: 260px;
    /* height: 400px; */
    padding: 24px 20px 16px 20px;
  }

  .arr-dwn {
    display: none;
  }

  .relay-modal-popup.minimized {
    height: 50px;
    width: 50px;
    cursor: pointer;
    overflow: hidden;
    transition: all 0.3s linear;
  }

  .relay-modal-popup.minimized .close-button,
  .relay-modal-popup.minimized .minimize-button {
    display: none !important;
  }

  .relay-modal-popup.minimized .maximize-button {
    height: 50px;
    width: 50px;
    display: flex;
    justify-content: center;
    align-items: center;
    position: absolute;
    top: 0;
    left: 0;
  }

  .relay-modal-popup.minimized img.arr-dwn {
    display: inline;
    width: 12px;
    transform: rotate(90deg) translate(0px);
    transition: all 0.3s linear;
  }

  .relay-modal-popup.minimized:hover img.arr-dwn {
    transform: rotate(90deg) translate(-4px);
  }

  .relay-modal-popup-title {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    font-weight: var(--font-bold);
    font-size: 1.5rem;
    margin-bottom: 1rem;
  }

  .relay-modal-popup.minimized .relay-modal-popup-avatar {
    opacity: 0;
  }

  .relay-modal-popup-text {
    font-size: 1.3rem;
    line-height: 1.4;
    padding-bottom: 1.6rem;
  }

  .relay-modal-popup button,
  .relay-modal-popup .button {
    height: 40px !important;
    width: 100%;
    margin-top: 0.8rem;
    display: flex;
    font-size: 1.3rem;
    font-weight: 600;
  }

  .relay-modal-popup a {
    width: 100%;
    margin-top: 1.6rem;
    display: block;
    text-align: center;
    font-size: 1.3rem;
    font-weight: bold;
    color: #000515;
  }

  .relay-modal-popup a:hover {
    color: var(--link-color-hover);
  }

  .relay-modal-popup-avatar {
    border-radius: 50%;
    margin: 1rem 0;
    height: 32px;
    width: 32px;
    opacity: 1;
  }

  .relay-modal-body-title {
    text-align: center;
    font-weight: 600;
    font-size: 1.4rem;
    letter-spacing: 0.2px;
    margin-top: 1rem;
    margin-bottom: 3rem;
  }

  a.relay-modal-body-list-item {
    border: 2px solid #e0e0e0;
    border-radius: 4px;
    background: #fbfbfb;
    height: 50px;
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    margin: 0 auto;
    width: 100%;
    padding-left: 2rem;
    margin-bottom: 12px;
  }

  .dark a.relay-modal-body-list-item {
    background: transparent;
    border: 2px solid #333;
    border-radius: 66px;
  }

  .dark a.relay-modal-body-list-item:hover {
    border: 2px solid #fff;
  }

  a.relay-modal-body-list-item .list-item-number {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    height: 28px;
    font-size: 12px;
    font-weight: 900;
    width: 28px;
    -webkit-box-pack: center;
    -ms-flex-pack: center;
    justify-content: center;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    background: #d9f0e3;
    border-radius: 50%;
    color: #219653;
  }

  .dark a.relay-modal-body-list-item:nth-child(1) .list-item-number {
    background: rgba(217, 240, 227, 0.22);
    color: #219653;
  }

  .dark a.relay-modal-body-list-item:nth-child(2) .list-item-number {
    background: rgba(217, 240, 227, 0.22);
    color: #f2994a;
  }

  .dark a.relay-modal-body-list-item:nth-child(3) .list-item-number {
    background: rgba(217, 240, 227, 0.22);
    color: #2f80ed;
  }

  .dark a.relay-modal-body-list-item:nth-child(4) .list-item-number {
    background: rgba(217, 240, 227, 0.22);
    color: #eb5757;
  }

  .dark a.relay-modal-body-list-item:nth-child(5) .list-item-number {
    background: rgba(217, 240, 227, 0.22);
    color: #9b51e0;
  }

  .dark a.relay-modal-body-list-item:nth-child(1):hover .list-item-number {
    background: #d9f0e3;
    color: #219653;
  }

  .dark a.relay-modal-body-list-item:nth-child(2):hover .list-item-number {
    background: #fff0c9;
    color: #f2994a;
  }

  .dark a.relay-modal-body-list-item:nth-child(3):hover .list-item-number {
    background: #ddf5fc;
    color: #2f80ed;
  }

  .dark a.relay-modal-body-list-item:nth-child(4):hover .list-item-number {
    background: #fce9e9;
    color: #eb5757;
  }

  .dark a.relay-modal-body-list-item:nth-child(5):hover .list-item-number {
    background: #f3e6f9;
    color: #9b51e0;
  }

  .dark a.relay-modal-body-list-item .list-item-text {
    color: #fff;
  }

  a.relay-modal-body-list-item .list-item-text {
    font-size: 1.4rem;
    letter-spacing: 0;
    font-weight: var(--font-medium);
    color: #333;
    padding-left: 2rem;
  }

  a.relay-modal-body-list-item .list-item-icon {
    margin-left: auto;
    margin-right: 3rem;
    -webkit-transition: all ease-in-out 0.2s;
    -o-transition: all ease-in-out 0.2s;
    transition: all ease-in-out 0.2s;
  }

  a.relay-modal-body-list-item:hover .list-item-icon {
    margin-right: 2rem;
  }

  .relay-modal.new-ui {
    background: #f5f5f5;
    width: 75rem;
  }

  .relay-modal-body-list-container ~ .button {
    height: 40px;
    font-weight: 600;
    font-size: 1.4rem;
    width: 75%;
    margin: 3rem auto 0rem auto;
  }

  .relay-modal-title-light {
    font-size: 1.3rem;
    color: #828282;
    text-align: left;
    display: block;
    width: 100%;
    margin-bottom: 1.6rem;
  }

  .list-section-container {
    width: 100%;
    border: 1px solid #e0e0e0;
    position: relative;
    border-radius: 8px;
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    padding: 1.6rem 1rem 1rem 1.6rem;
    -ms-flex-wrap: wrap;
    flex-wrap: wrap;
  }

  .list-section-container.space-b {
    display: block;
  }

  .list-section-container h3 {
    position: absolute;
    top: 0;
    left: 1rem;
    -webkit-transform: translateY(-50%);
    -ms-transform: translateY(-50%);
    transform: translateY(-50%);
    font-weight: var(--font-bold);
    padding: 0.8rem;
    background: #fff;
    line-height: 0;
    font-size: 1.3rem;
  }

  .list-section-item {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-pack: center;
    -ms-flex-pack: center;
    justify-content: center;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    background: #f5f5f5;
    padding: 0.8rem 1rem;
    margin-right: 1rem;
    white-space: nowrap;
    margin-bottom: 0.8rem;
    font-size: 1.2rem;
    border-radius: 0.6rem;
  }

  .list-section-item:not(.no-check)::after {
    content: "";
    display: inline-block;
    height: 5px;
    width: 10px;
    border-left: 1px solid #000515;
    border-bottom: 1px solid #000515;
    margin-left: 0.8rem;
    padding-right: 0.4rem;
    margin-bottom: 0.1rem;
    -webkit-transform: rotate(-45deg);
    -ms-transform: rotate(-45deg);
    transform: rotate(-45deg);
  }

  .list-section-item label {
    padding-left: 0.8rem;
  }

  .list-section-main-wrapper {
    margin-bottom: 2.4rem;
  }

  .list-section-main-wrapper.is-fullwidth {
    border-bottom: 1px solid #e0e0e0;
    width: 100%;
    padding: 0 0 16px 0;
  }

  .list-checkbox-title {
    width: 100%;
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-pack: start;
    -ms-flex-pack: start;
    justify-content: flex-start;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    font-weight: var(--font-bold);
  }

  .list-checkbox-title .toggle-block {
    margin-right: 3rem;
  }

  .list-checkbox-title label {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    padding-left: 0.8rem;
  }

  .list-checkbox-title label .list-item-key {
    padding-right: 1.6rem;
  }

  .list-checkbox-title label .list-item-key .tooltip-group {
    transform: translateY(6px);
  }

  .list-checkbox-title label .list-item-key .tooltip-group .tooltip-text {
    text-align: left;
  }

  .list-checkbox-title label .list-item-key .tooltip-group .tooltip-content {
    width: 340px;
  }

  .list-section-item.no-check input[type="checkbox"] {
    background: #fff;
  }

  .modal-form-divider {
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
    margin: 8px auto;
  }

  .modal-form-divider span {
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

  hr.setting-divider {
    border: 1px solid var(--border-color-primary);
    -webkit-transform: translateY(-16px);
    -ms-transform: translateY(-16px);
    transform: translateY(-16px);
  }

  .subscription-product-block input[type="checkbox"]::before {
    top: 3px;
    left: 8px;
  }

  .relay-modal-info-container {
    padding: 8px 16px 0;
    width: 100%;
    border-radius: 6px;
    border: 1px solid var(--border-color-primary);
  }

  .relay-modal-info-item {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    -webkit-box-pack: justify;
    -ms-flex-pack: justify;
    justify-content: space-between;
    height: 45px;
  }

  .relay-modal-info-item.total {
    height: 55px;
    border-top: 1px solid var(--border-color-primary);
  }

  .relay-modal-info-item .has-text-green {
    color: #219653;
  }

  .relay-modal-info-item .big-text {
    font-size: 16px;
  }

  .relay-modal-body-list-title {
    font-size: 1.3rem;
    margin-bottom: 1.6rem;
    font-weight: var(--font-bold);
  }

  .relay-modal-body-list-flex {
    display: -ms-grid;
    display: grid;
    -ms-grid-columns: 1fr 16px 1fr 16px 1fr;
    grid-template-columns: repeat(3, 1fr);
    gap: 16px;
  }

  .relay-modal-body-list-flex-item {
    border: 1px solid #e0e0e0;
    border-radius: 8px;
    padding: 1.6rem;
    position: relative;
  }

  .relay-modal-body-list-flex-item.not-ready:hover {
    border: 1px solid #e0e0e0;
    cursor: not-allowed;
  }

  .relay-modal-body-list-flex-item:hover {
    border: 1px solid #000;
  }

  .relay-modal-body-list-flex-item .c-tag {
    display: inline-block;
    font-size: 1rem;
    border: 1px solid #e0e0e0;
    color: var(--text-color-primary);
    padding-left: 0.6rem;
    padding-right: 0.6rem;
    border-radius: 435px;
    position: absolute;
    top: 1.6rem;
    right: 1.6rem;
  }

  .relay-modal-body-list-flex-item h3 {
    font-size: 1.3rem;
    margin-bottom: 1rem;
    font-weight: var(--font-bold);
    color: #000515;
  }

  .relay-modal-body-list-flex-item p {
    color: var(--text-color-secondary);
  }

  .relay-modal-body-list-flex-item .logo-icon {
    margin-bottom: 1rem;
  }

  .relay-modal-body-list-flex-item .logo-icon.scl img {
    width: 30px;
  }

  .relay-modal-body-list-flex-item .logo-icon img {
    width: 40px;
  }

  .relay-modal-body-list-wrapper {
    margin-bottom: 4rem;
  }

  .relay-modal.upgrade-dialogue {
    width: auto;
  }

  .relay-modal.upgrade-dialogue .title {
    font-weight: var(--font-black);
    font-size: 1.8rem;
    margin-bottom: 0.8rem;
  }

  .relay-modal.upgrade-dialogue .info-text {
    max-width: 535px;
  }

  .relay-modal .input-divider {
    border: 1px solid #f5f5f5;
  }

  .relay-modal-body-info .title {
    display: flex;
    justify-content: space-between;
    align-items: center;
  }

  .relay-modal.upgrade-dialogue .relay-modal-body-info {
    padding-bottom: 40px;
    background: #fff;
  }

  .relay-modal.upgrade-dialogue .relay-pricing-item {
    width: 275px;
    border-radius: 12px;
    border-radius: 12px;
    margin-right: 16px;
  }

  .relay-modal.upgrade-dialogue .relay-pricing-item:hover .relay-pricing-sticky-header,
  .relay-modal.upgrade-dialogue .relay-pricing-item:hover .relay-pricing-body {
    border-color: #000515;
    cursor: pointer;
  }

  .relay-modal.upgrade-dialogue .relay-pricing-item:last-child {
    margin-right: 0;
  }

  .relay-modal.upgrade-dialogue .relay-pricing-item:only-child {
    width: 100%;
  }

  .relay-pricing-item-label {
    min-height: 20px;
    margin-bottom: 1.2rem;
    display: flex;
    justify-content: space-between;
  }

  .relay-modal.upgrade-dialogue .relay-pricing-value {
    font-weight: var(--font-black);
    font-size: 3rem;
    line-height: 4rem;
  }

  .relay-modal.upgrade-dialogue .relay-pricing-value-disc {
    margin-bottom: 1.2rem;
    font-size: 1.3rem;
    color: #62676d;
    min-height: 40px;
  }

  .relay-modal.upgrade-dialogue .relay-pricing-main-disc {
    min-height: 40px;
    margin: 16px 0 8px;
  }

  .relay-modal.upgrade-dialogue .relay-pricing-list li {
    padding-bottom: 1.6rem;
    display: flex;
    align-items: flex-start;
  }

  .relay-modal.upgrade-dialogue .relay-pricing-list-check {
    vertical-align: middle;
    margin-top: 0.3rem;
    margin-right: 0.8rem;
  }

  .relay-modal.upgrade-dialogue .relay-pricing-container {
    display: flex;
  }

  .relay-pricing-sticky-header {
    position: sticky;
    top: -24px;
    background: #fff;
    padding-top: 2rem;
    padding-bottom: 24px;
    border-radius: 12px 12px 0 0;
    padding: 2rem;
    z-index: 2;
    border: 0.2rem solid var(--border-color-primary);
  }

  .relay-pricing-body {
    padding: 3rem 2rem 2rem;
    border-left: 0.2rem solid var(--border-color-primary);
    border-right: 0.2rem solid var(--border-color-primary);
    border-left: 0.2rem solid var(--border-color-primary);
    border-bottom: 0.2rem solid var(--border-color-primary);
    border-radius: 0 0 12px 12px;
    position: relative;
    z-index: 0;
  }

  .relay-pricing-item-tag {
    display: inline-flex;
    background-color: #6fcf97;
    padding-right: 1rem;
    padding-left: 1rem;
    border: 1px solid #219653;
    border-radius: 32px;
    font-size: 1.2rem;
    font-weight: var(--font-bold);
    height: fit-content;
  }

  .relay-modal.upgrade-dialogue .relay-pricing-item.selected .relay-pricing-sticky-header,
  .relay-modal.upgrade-dialogue .relay-pricing-item.selected .relay-pricing-body {
    border-color: #8329f0;
  }

  .relay-modal.upgrade-dialogue .relay-pricing-item .relay-pricing-body.collapsed {
    height: 350px;
    overflow-y: hidden;
  }

  .relay-modal.upgrade-dialogue .relay-view-link {
    position: absolute;
    background: #fff;
    text-align: center;
    font-weight: var(--font-bold);
    bottom: 0;
    height: 47px;
    width: 99%;
    display: none;
    align-items: center;
    justify-content: center;
    left: 0;
    border-radius: 88px;
    z-index: 5;
  }

  .relay-modal.upgrade-dialogue .relay-pricing-item .relay-pricing-body.collapsed .relay-view-link {
    display: flex;
  }

  .relay-modal.upgrade-dialogue .relay-view-link a {
    color: #000515;
  }

  .relay-modal .text-green {
    color: #219653;
  }

  .relay-modal .text-sm {
    font-size: 1.3rem;
    font-weight: var(--font-regular);
    color: #1a2632;
  }

  .relay-modal .c-progress-bar {
    margin-bottom: 0;
  }

  .relay-modal .billing-item-info {
    font-size: 1.3rem;
  }

  .relay-modal .billing-item-info span {
    font-size: 1.5rem;
  }

  .relay-modal .relay-pricing-body .tooltip-icon {
    width: 15px;
    vertical-align: bottom;
    margin-bottom: 3px;
    margin-left: 2px;
  }

  .relay-modal .relay-pricing-item .tooltip-content {
    z-index: 600;
    font-size: 13px;
  }

  .relay-modal .relay-pricing-item .tooltip-content.bottom {
    left: -175px;
    top: 29px;
  }

  .relay-modal .tooltip-group:hover .tooltip-content.top {
    bottom: calc(100% + 6px);
    top: unset;
    left: -8px;
  }

  .tooltip-group .tooltip-content.top .tooltip-content-ext {
    transform: rotate(-135deg);
    top: calc(100% - 4px);
    left: 1.9rem;
  }

  .relay-modal .relay-pricing-item .tooltip-content-ext {
    position: absolute;
    left: 18rem;
    top: -0.5rem;
    transform: rotate(45deg);
  }

  .relay-modal .relay-pricing-item .tooltip-group {
    display: inline;
  }

  .relay-modal.upgrade-dialogue {
    width: auto;
    max-width: unset;
  }

  /* fix on modal upgrade */

  .react-responsive-modal-container {
    display: flex;
    align-items: center;
    justify-content: center;
  }

  .relay-modal {
    z-index: 77777777;
  }

  .relay-modal .react-tags {
    border: 1px solid #cfd5e6;
    border-radius: 3px;
    padding: 1rem;
  }

  .relay-modal .recipient-tag-wrapper .react-tags {
    border: none !important;
    width: 100%;
  }

  .relay-modal .conversation-content-input .recipient-tag-wrapper {
    width: -webkit-fill-available;
    width: fit-content;
  }

  .relay-modal-body.conversation-content-wrapper.input-group .dropdown .dropdown-item:not(.inline) {
    padding-right: 1.4rem;
    padding-left: 1.4rem;
  }

  .relay-modal-body.conversation-content-wrapper.input-group .dropdown-item.inline {
    margin-left: 0rem;
    width: 100%;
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
    font-weight: bold;
  }

  .onboarding-foot-text {
    text-align: center;
    margin-top: 2rem;
    margin-bottom: 2rem;
    font-size: 14px;
    font-weight: var(--font-regular);
    width: 100%;
  }

  .onboarding-content-form-card h3.no-sub {
    margin-bottom: 32px;
  }

  .dark .onboarding-content-form-card h3 {
    color: #fff;
  }

  .onboarding-content-form-card.extended {
    width: 512px;
  }

  .dark .onboarding-foot-text a {
    color: #fff;
    font-weight: var(--font-bold);
  }

  .conversation-content-input .fr-box.fr-basic .fr-element {
    padding: 0;
    min-height: 27px !important;
    padding-bottom: 0 !important;
    white-space: normal;
  }

  .recipient-tag-wrapper .relay-modal .react-tags {
    border: none !important;
    padding: 0;
  }

  .recipient-tag-wrapper .relay-modal .react-tags .react-tags__search {
    margin-bottom: 6px;
  }

  .conversation-content-input .fr-box.fr-basic .fr-element {
    padding: 0;
    min-height: 27px !important;
    padding-bottom: 0 !important;
  }

  .fr-second-toolbar {
    display: none;
  }

  .input-group.email-input {
    padding: 0 0 10px 10px;
  }

  .recipient-tag-wrapper {
    min-width: 75%;
  }

  .level-item.macro-preview .fr-view {
    text-overflow: ellipsis;
    overflow: hidden;
  }

  span.fr-placeholder {
    line-height: 22.4px !important;
  }

  .fr-wrapper {
    max-height: 200px;
  }

  .fr-element.fr-view.fr-element-scroll-visible {
    min-height: 190px !important;
  }

  form.create-macro-modal.relay-modal .relay-modal-body.conversation-content-wrapper {
    overflow-y: visible;
  }

  .relay-modal-body.conversation-content-wrapper .relay-modal .react-tags {
    border: none !important;
  }

  .relay-modal-body.conversation-content-wrapper .fr-second-toolbar {
    border-bottom: none !important;
  }

  .recipient-tag-wrapper .relay-modal .react-tags {
    border: none;
    padding: 0;
  }

  .recipient-tag-wrapper .relay-modal .react-tags .react-tags__search {
    margin-bottom: 6px;
  }

  .conversation-content-input .fr-box.fr-basic .fr-element {
    padding: 0;
    min-height: 27px !important;
    padding-bottom: 0 !important;
    white-space: normal;
  }

  .fr-second-toolbar {
    display: none;
  }

  .input-group.email-input {
    padding: 0 0 10px 10px;
  }

  .recipient-tag-wrapper {
    min-width: 75%;
  }

  .level-item.macro-preview .fr-view {
    text-overflow: ellipsis;
    overflow: hidden;
  }

  span.fr-placeholder {
    line-height: 22.4px !important;
  }

  .fr-wrapper {
    max-height: 200px;
  }

  .fr-element.fr-view.fr-element-scroll-visible {
    min-height: 190px !important;
  }

  form.create-macro-modal.relay-modal .relay-modal-body.conversation-content-wrapper {
    overflow-y: visible;
  }

  .relay-modal-body.conversation-content-wrapper .relay-modal .react-tags {
    border: none !important;
  }

  .relay-modal-body.conversation-content-wrapper .fr-second-toolbar {
    border-bottom: none !important;
  }

  .relay-modal .conversation-content-input .recipient-tag-wrapper .relay-modal .react-tags {
    border: none !important;
  }

  .fr-box.fr-basic.fr-top {
    padding: 8px 0px 8px 0px;
    width: 100% !important;
  }

  .fr-box.fr-basic.fr-bottom {
    padding: 8px 0px 8px 0px;
  }

  .relay-modal-table-row #react-select-2-listbox,
  .relay-modal-table-row #react-select-3-listbox,
  .relay-modal-table-row #react-select-4-listbox,
  .relay-modal-table-row #react-select-5-listbox,
  .relay-modal-table-row #react-select-6-listbox,
  .relay-modal-table-row #react-select-8-listbox {
    max-height: 160px;
    overflow: auto;
  }

  .custom-flex-box-item {
    margin-bottom: 1rem;
    margin-top: 1.6rem;
    margin-bottom: 1.6rem;
    margin-top: 1.6rem;
    height: 51px;
    width: 51px;
    background: #ddd;
    border-radius: 50%;
    display: flex;
    justify-content: center;
    align-items: center;
  }

  img.confetti-img {
    position: absolute;
    left: 0%;
    transform: translateX(-220px);
    top: 30%;
    z-index: 3;
  }

  .custom-flex-box-item img {
    width: 48px;
    border-radius: 50%;
  }

  img.confetti-display {
    position: absolute;
    width: 50%;
    left: 50%;
    top: 50%;
    transform: translate(-50%, -50%);
  }

  /* .relay-modal.onboarding-greet{
  min-height: 8rem;
} */

  .relay-pricing-item .progress-label-item {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    margin-bottom: 2.4rem;
    padding-top: 0.6rem;
  }

  .relay-pricing-item .progress-label-item .progress-sq {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    color: #666;
  }

  .relay-pricing-item .progress-label-item .progress-sq::before {
    content: "";
    display: block;
    height: 16px;
    width: 16px;
    border-radius: 2px;
    background: #f5f5f5;
    margin-right: 0.8rem;
  }

  .relay-pricing-item .progress-label-item .progress-sq.available::before {
    background: #dbdbdb;
  }

  .relay-pricing-item .progress-label-item .progress-sq:first-child {
    margin-right: 2.4rem;
  }

  .relay-pricing-item .progress-sq.assigned::before {
    background: #1f8b24;
  }

  .relay-pricing-item .progress-label {
    margin-top: 0.8rem;
  }

  .relay-pricing-item .input-group-container {
    display: flex;
    align-items: flex-end;
  }

  .relay-pricing-item .input-group {
    margin-right: 0.8rem;
    margin-bottom: 0;
  }

  .relay-modal .exclusions-block {
    border: none;
  }

  .relay-modal .settings-block .settings-block-body {
    padding: 0;
  }

  .relay-modal .exclusions-block .exclusions-block-body {
    padding-left: 0;
  }

  .relay-modal .exclusions-block .exclusions-block-row {
    padding-left: 2.4rem;
  }
`;
