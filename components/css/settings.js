import css from "styled-jsx/css";

export default css.global`
  /*
* Prefixed by https://autoprefixer.github.io
* PostCSS: v8.3.6,
* Autoprefixer: v10.3.1
* Browsers: last 4 version
*/

  /* ==== Settings Page Styles ==== */
  .sub-sidebar-section .sidebar-menu-item .link-text {
    width: auto;
  }

  .table .button {
    margin-right: 0.8rem;
  }

  .settings-title.input-text {
    font-size: 1.45rem;
    border-color: transparent;
    padding-left: 0.4rem;
    padding-right: 0.4rem;
    border-bottom: 0.1rem dashed var(--border-color-button);
    background: transparent;
  }

  .settings-title.input-text:focus,
  .settings-title.input-text:active {
    border-color: transparent;
    border-bottom-color: var(--border-color-hover);
    background: transparent;
  }

  .settings-draft-label {
    color: #8da2b7;
    background: #edf9ff;
    padding: 0.2rem 1rem;
    border: 0.1rem solid #8da2b7;
    font-size: 1rem;
    font-weight: var(--font-bold);
    border-radius: 5rem;
  }

  .settings-signature {
    border: 1px solid var(--border-color-primary);
    padding: 0.8rem 1.6rem;
    border-radius: 5px;
    background-color: #f3f3f57d;
    position: relative;
  }

  .settings-icon-btn {
    height: 40px;
    width: 40px;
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
    border: 1px solid #ddd;
    position: absolute;
    top: 0;
    right: 1.6rem;
    background: #fff;
    -webkit-transform: translateY(-50%);
    -ms-transform: translateY(-50%);
    transform: translateY(-50%);
    color: #000515d5;
    font-weight: var(--font-regular);
    cursor: pointer;
  }

  .settings-icon-btn:hover {
    border: 1px solid var(--primary-color);
    color: var(--primary-color);
  }

  .settings-signature span {
    display: block;
    padding-bottom: 0.4rem;
    max-width: 85%;
  }

  .table .table-label.positive {
    color: var(--accent-color);
    border-color: var(--accent-color);
    background-color: rgba(39, 174, 96, 0.08);
  }

  .table .table-label.negative {
    color: var(--accent-color-two);
    border-color: var(--accent-color-two);
    background-color: #ffeded;
  }

  .settings.tab-content-wrapper {
    overflow-x: hidden;
    overflow-y: auto;
    -webkit-box-orient: vertical;
    -webkit-box-direction: normal;
    -ms-flex-direction: column;
    flex-direction: column;
    -webkit-box-flex: 1;
    -ms-flex-positive: 1;
    flex-grow: 1;
    padding: 5rem 3rem 6.4rem;
    background: var(--background-color-primary);
    display: none;
  }

  .tab-content-wrapper {
    height: calc(100vh - 18.9rem);
  }

  .settings.tab-content-wrapper.no-top {
    padding-top: 0 !important;
  }

  .settings.tab-content-wrapper.is-opened {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
  }

  .settings.tab-content-wrapper.is-opened .table-wrapper {
    padding: 0;
    margin-top: -24px;
  }

  .profile-settings-wrapper {
    width: 100%;
    margin-left: auto;
    margin-right: auto;
    padding-top: 3rem;
    padding-bottom: 4rem;
  }

  .profile-settings-wrapper.no-top {
    padding-top: 0rem;
  }

  .settings-block-wrapper {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-pack: justify;
    -ms-flex-pack: justify;
    justify-content: space-between;
    width: 96%;
  }

  .settings-block-wrapper.for-profile {
    width: 100%;
    max-width: 128rem;
    display: -ms-grid;
    display: grid;
    grid-gap: 2.4rem;
    -ms-grid-columns: 1fr 2.4rem 1fr 2.4rem 1fr 2.4rem 1fr 2.4rem 1fr 2.4rem 1fr 2.4rem 1fr 2.4rem 1fr 2.4rem 1fr 2.4rem
      1fr 2.4rem 1fr 2.4rem 1fr 2.4rem 1fr 2.4rem 1fr;
    grid-template-columns: repeat(14, 1fr);
    grid-template-areas: "profile-details profile-about";
  }

  .profile-details-wrapper {
    -ms-grid-row: 1;
    -ms-grid-column: 1;
    grid-area: profile-details;
    -ms-grid-column: 1;
    -ms-grid-column-span: 9;
    grid-column: 1 / span 9;
  }

  .profile-about-wrapper {
    -ms-grid-row: 1;
    -ms-grid-column: 3;
    grid-area: profile-about;
    -ms-grid-column: 10;
    -ms-grid-column-span: 5;
    grid-column: 10 / span 5;
    width: 100%;
    overflow-y: unset;
  }

  .team-settings-wrapper {
    overflow-x: hidden;
    overflow-y: auto;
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
    padding: 2rem 3rem 7.4rem;
    background: var(--background-color-primary);
  }

  .team-settings-wrapper.has-report {
    padding-bottom: 0;
  }

  .team-settings-wrapper.has-report.non-scrollable .react-tabs {
    overflow: unset;
  }

  .team-settings-wrapper .team-title {
    font-size: 1.3rem;
    font-weight: var(--font-bold);
    margin-bottom: 2rem;
    color: #333;
  }

  .team-settings-wrapper .team-title.sm-sp {
    margin-bottom: 1rem;
  }

  .team-settings-wrapper .team-sub-text {
    font-size: 1.4rem;
    font-weight: var(--font-regular);
    margin-bottom: 1.6rem;
  }

  .team-settings-wrapper .reports-wrapper {
    margin: -2rem 0rem 3rem;
  }

  .settings-block {
    width: 100%;
    max-width: 130rem;
    background: var(--neutral-color);
    border: 0.1rem solid var(--border-color-button);
    border-radius: 0.6rem;
    margin-bottom: 2.4rem;
  }

  .caution-text-wrapper {
    width: 50%;
    max-width: 96rem;
    background: transparent;
    border: 0.1rem solid var(--text-color-primary);
    border-radius: 0.4rem;
    margin-bottom: 2.4rem;
    padding: 1rem 1.6rem;
    font-size: 1.3rem;
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: start;
    -ms-flex-align: start;
    align-items: flex-start;
  }

  .caution-text-wrapper.is-dark {
    background: #3b4552;
    border: none;
    color: var(--neutral-color);
  }

  .caution-text-wrapper .caution-icon {
    width: 2.4rem;
    margin-top: 0.2rem;
    margin-right: 0.8rem;
  }

  .caution-text-wrapper .caution-head {
    margin-bottom: 0.4rem;
  }

  .team-settings-wrapper .embed-code-wrapper {
    width: 100%;
    /* max-width: 130rem; */
    margin-left: auto;
    margin-right: auto;
    margin-bottom: 2.4rem;
  }

  .team-settings-wrapper .settings-block {
    width: 100%;
    max-width: 130rem;
    margin-left: auto;
    margin-right: auto;
  }

  .team-settings-wrapper .caution-text-wrapper {
    width: 100%;
    max-width: 130rem;
    margin-left: auto;
    margin-right: auto;
  }

  .profile-settings-wrapper .settings-block {
    margin-bottom: 0;
  }

  .profile-settings-wrapper .settings-block.fit-content {
    block-size: -webkit-fit-content;
    block-size: -moz-fit-content;
    block-size: fit-content;
  }

  .profile-settings-wrapper .settings-block.col-6 {
    -ms-grid-column-span: 6;
    grid-column: span 6;
    width: auto;
  }

  .profile-settings-wrapper .settings-block.col-12 {
    -ms-grid-column-span: 12;
    grid-column: span 12;
    width: auto;
    max-width: unset;
  }

  .profile-settings-wrapper .settings-block.fit-height {
    height: -webkit-fit-content;
    height: -moz-fit-content;
    height: fit-content;
  }

  .settings-block.profile {
    width: 100%;
  }

  .settings-block-wrapper.empty {
    -webkit-box-pack: center;
    -ms-flex-pack: center;
    justify-content: center;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    -webkit-box-flex: 1;
    -ms-flex-positive: 1;
    flex-grow: 1;
  }

  .settings-block-wrapper .empty-state-wrapper {
    width: 50rem;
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

  .settings-block-wrapper .empty-state-wrapper .empty-state-illustration {
    width: 24rem;
    margin-bottom: 0.8rem;
  }

  .settings-block-wrapper .empty-state-stripe {
    font-size: 1.3rem;
    background-color: var(--background-color-primary);
    border: 0.1rem solid var(--border-color-primary);
    padding: 2.4rem;
    border-radius: 0.4rem;
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    color: var(--text-color-secondary);
    margin-bottom: 2rem;
  }

  .settings-block-wrapper .empty-state-stripe .stripe-img {
    width: 18rem;
    margin-left: 2rem;
  }

  .settings-block-wrapper .empty-state-wrapper .button {
    height: 4rem;
    width: 100%;
  }

  .settings-block.payment-left {
    width: 58%;
    margin-bottom: 2rem;
  }

  .settings-block.payment-right {
    width: 38%;
    -ms-flex-item-align: start;
    align-self: flex-start;
  }

  .settings-block-header {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    border-top-left-radius: 0.6rem;
    border-top-right-radius: 0.6rem;
    height: 5.6rem;
    padding: 0 3rem 0 2.4rem;
  }

  .settings-block .settings-block-header {
    -webkit-box-pack: justify;
    -ms-flex-pack: justify;
    justify-content: space-between;
  }

  .settings-block .settings-block-header .header-text {
    font-size: 1.6rem;
    font-weight: var(--font-bold);
  }

  .settings-block .settings-block-header .checkbox-group {
    margin-top: 0;
    font-size: 1.3rem;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
  }

  .settings-block .settings-block-header .checkbox-group:not(:last-child) {
    margin-right: 0.8rem;
  }

  .settings-block .settings-block-header .button.has-left-margin {
    margin-left: 0.8rem;
  }

  .team-settings .settings-block .header-text {
    font-size: 1.6rem;
    font-weight: var(--font-bold);
  }

  .team-settings .settings-block .header-label {
    height: 2.2rem;
    width: 2.2rem;
    display: inline-block;
    color: var(--text-color-primary);
    background: var(--neutral-color);
    text-align: center;
    line-height: 2rem;
    margin-right: 0.8rem;
    border: 0.1rem solid var(--text-color-primary);
    border-radius: 5rem;
  }

  .settings-block .settings-block-body {
    border-top: 1px solid #e0e0e0;
    padding: 1.6rem 2.4rem 2.4rem;
    font-size: 1.3rem;
    width: 100%;
  }

  .team-settings .settings-block .settings-block-body:not(.for-email) {
    padding: 0rem 2.4rem 0;
  }

  .settings-block.payment-right .settings-block-header {
    background: var(--neutral-color);
  }

  .settings-block.payment-right .settings-block-body {
    padding-top: 2.4rem;
    background: var(--background-color-primary);
  }

  .settings-block.payment-right .settings-block-body .order-summary-row,
  .settings-block.payment-right .settings-block-body .account-details-row {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    -webkit-box-pack: justify;
    -ms-flex-pack: justify;
    justify-content: space-between;
    height: 4rem;
    border-bottom: 0.1rem solid var(--border-color-primary);
  }

  .settings-block.payment-right .settings-block-body .order-summary-row.for-card,
  .settings-block.payment-right .settings-block-body .account-details-row:last-of-type {
    margin-bottom: 1.6rem;
    border-bottom: none;
  }

  .settings-block.payment-right .settings-block-body .account-details-column {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
  }

  .settings-block.payment-right .settings-block-body .account-details-column *:last-child {
    margin-left: 0.4rem;
  }

  .settings-block.payment-right .settings-block-body .settings-input-group + .order-summary-row.for-card {
    margin-bottom: 0;
    height: auto;
    padding-top: 1rem;
  }

  .settings-block.payment-right .settings-block-body .order-summary-row.for-card + .input-sub-group {
    margin-top: 0rem;
    margin-bottom: 1.6rem;
  }

  .settings-block.payment-right .settings-block-body .settings-input-group {
    margin-top: 1.2rem;
    margin-bottom: 1rem;
  }

  .settings-block.payment-right .settings-block-body .subscription-action,
  .settings-block.payment-right .settings-block-body .payment-action {
    width: 100%;
  }

  .settings-block.payment-right .settings-block-body .payment-action[disabled] {
    cursor: default;
  }

  .settings-block.payment-right .settings-block-body .subscription-action:not(:last-child) {
    margin-bottom: 1rem;
  }

  .settings-addition-link {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    font-size: 1.3rem;
  }

  .settings-addition-link .add-time-block {
    color: #333333;
  }

  .settings-addition-link .remove-time-block {
    color: var(--accent-color-two);
  }

  .settings-custom-divider {
    background: #bdbdbd;
    height: 1px;
    margin-top: 2.4rem;
    margin-bottom: 3.2rem;
  }

  .settings-time-key {
    font-weight: var(--font-bold);
    display: inline-block;
    min-width: 50px;
  }

  .settings-input-derived-list-title {
    font-weight: var(--font-bold);
    margin-bottom: 1.6rem;
  }

  .settings-time-list-item {
    min-width: 230px;
    margin-bottom: 0.8rem;
  }

  .settings-list-outer-wrapper {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: start;
    -ms-flex-align: start;
    align-items: flex-start;
    font-size: 1.2rem;
  }

  .settings-time-value {
    color: #666;
  }

  .settings-block .settings-block-body .payment-action-link {
    margin-top: 0.8rem;
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    font-size: 1.3rem;
  }

  .settings-block .settings-block-body .settings-group {
    width: 100%;
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
  }

  .settings-block.payment-left .settings-block-body .settings-group {
    -webkit-box-orient: vertical;
    -webkit-box-direction: normal;
    -ms-flex-direction: column;
    flex-direction: column;
  }

  .settings-block .settings-block-body .settings-desc-text {
    font-size: 1.45rem;
  }

  .settings-block .settings-block-body .settings-divider {
    margin: 3.2rem -2.4rem 3.2rem;
    height: 0.1rem;
    background-color: var(--border-color-primary);
  }

  .settings-block .settings-block-body .settings-notification {
    font-size: 1.3rem;
    background: #293645;
    color: #f3f3f5;
    padding: 1.4rem;
    border-radius: 0.4rem;
    line-height: 2rem;
    margin-bottom: 2rem;
  }

  .settings-block .settings-block-body .body-content {
    width: 100%;
  }

  .settings-block.payment-left .settings-block-body .body-content {
    padding-right: 0;
    width: 80%;
  }

  .settings-block .settings-block-body .body-content.left {
    padding-left: 0;
    padding-right: 0;
    width: 50%;
  }

  .settings-block .settings-block-body .body-content.right {
    padding-left: 3.2rem;
    padding-right: 0;
    width: 50%;
  }

  .settings-block .settings-block-body .settings-subs-wrapper {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-orient: vertical;
    -webkit-box-direction: normal;
    -ms-flex-direction: column;
    flex-direction: column;
    padding: 2rem 0 2rem 2rem;
    background: var(--background-color-primary);
    border: 0.1rem solid var(--border-color-primary);
    border-radius: 0.4rem;
    margin-bottom: 2rem;
  }

  .settings-block .settings-block-body .settings-subs-header {
    border-left: 0.5rem solid var(--border-color-button);
    border-bottom: 0.1rem solid var(--border-color-button);
    padding: 0.6rem 0 1rem 2.4rem;
    font-weight: var(--font-bold);
  }

  .settings-block .settings-block-body .settings-subs-body {
    border-left: 0.5rem solid var(--border-color-button);
    border-bottom: 0.1rem solid var(--border-color-button);
    padding: 1rem 0 1.2rem 2.4rem;
    line-height: 2rem;
  }

  .settings-block .settings-block-body .settings-subs-footer {
    border-left: 0.5rem solid var(--border-color-button);
    padding: 1rem 0 1rem 2.4rem;
  }

  .settings-block .settings-block-body .settings-payment-method-actions,
  .settings-block .settings-block-body .settings-subs-body-actions {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    margin-top: 1.2rem;
  }

  .settings-block .settings-block-body .settings-payment-method-actions .button,
  .settings-block .settings-block-body .settings-subs-body-actions .button {
    margin-right: 0.8rem;
  }

  .settings-block .settings-block-body .table-wrapper {
    padding-bottom: 2.4rem;
  }

  .team-settings .settings-block-body .table-wrapper,
  .profile-details-wrapper .settings-block-body .table-wrapper,
  .profile-settings-wrapper .settings-block-body .table-wrapper {
    border-top: 0.1rem solid var(--border-color-primary);
    margin-left: -2.4rem;
    margin-right: -2.4rem;
    border-bottom-left-radius: 0.6rem;
    border-bottom-right-radius: 0.6rem;
  }

  .team-settings .settings-block-body .exclusions-block {
    width: calc(100% + 4.8rem);
    margin-left: -2.4rem;
    margin-right: -2.4rem;
    border: none;
    overflow: auto;
  }

  .team-settings .settings-block-body .exclusions-block:hover {
    cursor: default;
  }

  .team-settings .exclusions-head-text .input-text {
    background: var(--neutral-color);
  }

  .team-settings .settings-block-body .exclusions-block-body {
    overflow-y: hidden;
    max-height: unset;
  }

  .team-settings .settings-block-body .table-wrapper.is-empty,
  .profile-details-wrapper .settings-block-body .table-wrapper.is-empty,
  .profile-settings-wrapper .settings-block-body .table-wrapper.is-empty {
    border-top: none;
    margin-top: -2.4rem;
  }

  .profile-details-wrapper .settings-block-body .table-wrapper.has-x-scroll {
    margin-bottom: -2.4rem;
  }

  .team-settings .settings-block .table-options-wrapper,
  .profile-settings-wrapper .settings-block .table-options-wrapper {
    padding: 0 0 2rem;
    background: var(--neutral-color);
    border-bottom: none;
  }

  .team-settings .settings-block .table-options-wrapper .filter-section,
  .profile-settings-wrapper .settings-block .table-options-wrapper .filter-section {
    width: 100%;
  }

  .team-settings .settings-block .table-row .table-cell:first-child,
  .profile-settings-wrapper .settings-block .table-row .table-cell:first-child {
    padding-left: 2.4rem;
  }

  .team-settings .settings-block-body .body-content.for-email,
  .profile-settings-wrapper .settings-block-body .body-content.for-email {
    width: 50%;
  }

  .settings-block .settings-block-body .billing-payment-wrapper {
    display: -ms-grid;
    display: grid;
    -ms-grid-columns: 1fr 1.6rem 1fr 1.6rem 1fr;
    grid-template-columns: repeat(3, 1fr);
    grid-gap: 1.6rem;
    padding-bottom: 2.4rem;
    -webkit-box-align: start;
    -ms-flex-align: start;
    align-items: flex-start;
  }

  .settings-block .settings-block-body .billing-payment-card {
    border: 0.1rem solid var(--border-color-primary);
    border-radius: 0.4rem;
    padding: 1.6rem;
  }

  .settings-block .settings-block-body .billing-payment-card-header {
    margin-bottom: 1.6rem;
  }

  .settings-block .settings-block-body .billing-payment-block {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
  }

  .settings-block .settings-block-body .billing-payment-block:not(:last-of-type) {
    margin-bottom: 1.6rem;
  }

  .settings-block .billing-payment-block .billing-payment-content {
    margin-top: -0.2rem;
  }

  .settings-block .billing-payment-block .billing-payment-icon {
    height: 2rem;
    width: 2.6rem;
    margin-right: 0.8rem;
  }

  .settings-block .billing-payment-block .billing-payment-icon.bank-card {
    height: 2.6rem;
    width: auto;
  }

  .settings-block .billing-payment-block .billing-payment-item {
    margin-bottom: 0.2rem;
  }

  .settings-block .billing-payment-block .billing-payment-item.actions {
    margin-top: 0.8rem;
  }

  .settings-block .billing-payment-block .billing-payment-item.secondary {
    color: var(--text-color-secondary);
  }

  .settings-block .settings-block-body .billing-product-wrapper {
    display: -ms-grid;
    display: grid;
    -ms-grid-columns: 1fr 1.6rem 1fr 1.6rem 1fr;
    grid-template-columns: repeat(3, 1fr);
    grid-gap: 1.6rem;
    padding-bottom: 2.4rem;
  }

  .settings-block .settings-block-body .billing-product-card {
    border: 0.1rem solid var(--border-color-primary);
    border-radius: 0.4rem;
    padding: 1.6rem;
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-orient: vertical;
    -webkit-box-direction: normal;
    -ms-flex-direction: column;
    flex-direction: column;
  }

  .settings-block .settings-block-body .billing-product-card.is-purchased {
    border-color: var(--text-color-primary);
  }

  .settings-block .settings-block-body .billing-product-card-header {
    margin-bottom: 1.6rem;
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

  .settings-block .billing-product-card .billing-product-item {
    margin-bottom: 0.2rem;
    color: var(--text-color-secondary);
  }

  .settings-block .billing-product-card .billing-product-item:last-of-type {
    margin-bottom: 1.6rem;
  }

  .settings-block .billing-product-card.is-purchased .billing-product-item {
    color: var(--text-color-primary);
  }

  .settings-block .billing-product-item .billing-plan-price {
    font-weight: var(--font-bold);
    color: var(--text-color-secondary);
  }

  .settings-block .billing-product-card .billing-product-item.addons-pricing {
    margin-bottom: 0.4rem;
  }

  .settings-block .billing-product-card .billing-product-action {
    margin-top: auto;
  }

  .settings-block .settings-block-body .settings-input-group {
    margin-bottom: 2rem;
  }

  .settings-block .settings-block-body .input-label {
    margin-bottom: 0.8rem;
  }

  .settings-block .settings-block-body .input-desc-text {
    margin-top: -0.4rem;
    margin-bottom: 0.8rem;
  }

  .settings-block .settings-block-body .custom-date-block,
  .settings-block .settings-block-body .checkbox-group-wrapper {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    margin-left: 2rem;
  }

  .settings-block .settings-block-body .checkbox-group-wrapper .checkbox-group {
    margin: 0.6rem 1rem 1rem 0;
  }

  .settings-block .settings-block-body .progress {
    width: 100%;
    height: 0.7rem;
    border-radius: 30rem;
    margin-bottom: 0 !important;
  }

  .settings-block .settings-block-body .progress::-webkit-progress-bar {
    background-color: #e8ecf1;
  }

  .settings-block .settings-block-body .progress::-webkit-progress-value {
    background-color: #e67e22;
    border-radius: 30rem;
  }

  .settings-block .settings-block-body .progress::-moz-progress-bar {
    background-color: #e67e22;
  }

  .settings-block .settings-block-body .progress::-ms-fill {
    background-color: #e67e22;
    border: none;
  }

  .settings-block .settings-block-body .custom-date-block .input-text.static-left {
    width: 12rem;
    min-width: 12rem;
  }

  .settings-block .settings-block-body .input-text.static-left.time-input,
  .settings-block .settings-block-body .select-option.static-left.time-input {
    width: 8.6rem;
    min-width: 8.6rem;
  }

  .settings-block .settings-block-body .custom-date-block .static-input-group {
    margin-right: 1rem;
  }

  .settings-block .settings-block-body .select-option.role-disabled {
    padding-left: 1rem;
    cursor: default;
    background: var(--neutral-color);
  }

  .settings-block .settings-block-body .settings-company-logo-wrapper {
    width: 8rem;
    height: 8rem;
    background-position: center center;
    background-size: cover;
    background-repeat: no-repeat;
  }

  .settings-block .settings-block-body .settings-company-logo-wrapper.default {
    background-image: url(/images/image-placeholder.svg);
  }

  .settings-block .settings-block-body .profile-image-actions {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-orient: vertical;
    -webkit-box-direction: normal;
    -ms-flex-direction: column;
    flex-direction: column;
  }

  .settings-block .profile-image-actions .button:first-child {
    margin-bottom: 0.8rem;
  }

  .settings-block .settings-block-body .save-actions {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    margin-left: auto;
  }

  .settings-block .save-actions .button:first-child {
    margin-right: 0.8rem;
  }

  .settings-block .settings-block-body .single-line .expiry,
  .settings-block .settings-block-body .single-line .input-icon-group {
    width: 50%;
  }

  .settings-block .settings-block-body .input-text#settings-payment-card-info,
  .settings-block .settings-block-body .input-text#settings-update-password {
    border-bottom-color: transparent;
    z-index: 1;
    background: transparent;
  }

  .settings-block .settings-block-body .input-text#settings-payment-card-cvc {
    border-left-color: transparent;
    z-index: 1;
    background: transparent;
  }

  .settings-block .settings-block-body .input-text#settings-payment-card-info:focus,
  .settings-block .settings-block-body .input-text#settings-payment-card-cvc:focus {
    border-color: var(--border-color-hover);
    -webkit-box-shadow: none;
    box-shadow: none;
    outline: none;
  }

  .settings-block .settings-block-body .input-icon-group {
    position: relative;
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    background: var(--neutral-color);
  }

  .settings-block .settings-block-body .input-icon-group .payment-icons-wrapper {
    position: absolute;
    top: 1rem;
    right: 1rem;
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
  }

  .settings-block .settings-block-body .input-icon-group .payment-icons-wrapper.cvc {
    top: 0.4rem;
    right: 1rem;
  }

  .settings-block .settings-block-body .payment-icons-wrapper .payment-icon {
    margin-left: 0.4rem;
  }

  .settings-block .settings-block-body .payment-icons-wrapper .payment-icon img {
    height: 1.6rem;
  }

  .settings-block .settings-block-body .payment-card-type-icon {
    height: 1.8rem;
  }

  .settings-block .settings-block-body .payment-icons-wrapper.cvc .payment-icon img {
    height: 2.5rem;
  }

  .settings-block .settings-block-body .coupon-input-wrapper {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
  }

  .settings-block .settings-block-body .coupon-input-wrapper .button {
    height: 3.2rem;
    margin-left: 1rem;
  }

  .settings-block .settings-block-body .email-account-wrapper {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    padding-bottom: 1.6rem;
    border-bottom: 0.1rem solid var(--border-color-primary);
    margin-bottom: 1.6rem;
  }

  .settings-block .settings-block-body .email-account-wrapper:last-of-type {
    border-bottom: none;
  }

  .settings-block .settings-block-body .email-account-icon {
    width: 1.2rem;
    margin-right: 0.8rem;
  }

  .settings-block .settings-block-body .email-account-edit {
    margin-left: 0.8rem;
    font-size: 1.3rem;
    line-height: 0;
  }

  .settings-block .settings-block-body .email-account-default {
    color: var(--text-color-secondary);
  }

  .settings-block .settings-block-body .email-account-wrapper .toggle-block {
    margin-left: auto;
    margin-right: 2.4rem;
  }

  .settings-block .settings-block-body .email-account-button {
    margin-top: 0.8rem;
    width: 100%;
    -webkit-box-pack: center;
    -ms-flex-pack: center;
    justify-content: center;
  }

  .settings-block .settings-block-body .email-account-button-icon {
    width: 1.2rem;
    margin-right: 1.6rem;
  }

  .settings-block .settings-block-body .settings-textbox-wrapper {
    position: relative;
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
  }

  .settings-block .settings-block-body .settings-textbox-wrapper.with-actions {
    margin-bottom: 7.4rem;
  }

  .settings-block .settings-block-body .settings-textbox-wrapper .input-textarea {
    height: 16rem;
    padding-top: 4.8rem;
  }

  .settings-block .settings-block-body .settings-textbox-formatting {
    position: absolute;
    top: 0;
    border-bottom: 0.1rem solid var(--border-color-button);
    padding: 1.2rem 2rem;
    width: 100%;
  }

  .settings-block .settings-block-body .settings-textbox-actions {
    position: absolute;
    bottom: -5.8rem;
    border: 0.1rem solid var(--border-color-button);
    border-top: none;
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    -webkit-box-pack: justify;
    -ms-flex-pack: justify;
    justify-content: space-between;
    padding: 1.2rem 2rem;
    width: 100%;
  }

  .settings-block .settings-block-body .settings-textbox-actions .select-option {
    width: 10rem;
  }

  .settings-block .settings-block-body.for-notifications .checkbox-group {
    margin-top: 0;
    margin-bottom: 1.6rem;
    -webkit-box-align: unset;
    -ms-flex-align: unset;
    align-items: unset;
  }

  .settings-block .settings-block-body.for-notifications .checkbox-label {
    margin-top: -0.24rem;
  }

  .settings-block .settings-block-body.for-notifications .checkbox-label.for-campaign-notifications {
    margin-top: -1.24rem;
  }

  .settings-block .settings-block-body.for-notifications .offset {
    padding-left: 2rem;
    margin-top: -1rem;
  }

  .settings-block .settings-block-body.for-notifications .input-sub-group.offset {
    margin-bottom: 1.6rem;
  }

  .settings-block .settings-block-body.for-notifications .input-sub-group.for-campaign-notifications {
    margin-bottom: 2.8rem;
  }

  .settings-block .settings-block-body.for-notifications .campaign-notification-channel {
    width: 12rem;
  }

  .settings-block .settings-block-body.for-notifications .inline .single-line {
    margin-bottom: 1rem;
  }

  .settings-form-container {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-pack: center;
    -ms-flex-pack: center;
    justify-content: center;
    width: 100%;
    -webkit-box-flex: 1;
    -ms-flex: 1;
    flex: 1;
  }

  .settings-form-container .settings-form-inner .input-has-icon {
    position: relative;
    cursor: pointer;
  }

  .settings-form-container .settings-form-inner .input-has-icon img {
    position: absolute;
    right: 0.8rem;
    top: 50%;
    transform: translateY(-50%);
  }

  .settings-form-container .settings-form-inner {
    min-width: 647px;
    max-width: 720px;
  }

  .settings-form-container .settings-form-inner-wider {
    max-width: 1240px;
    width: 100%;
  }

  .settings-block .toggle-block.for-office-hours {
    margin-left: auto;
    margin-right: 2.5rem;
  }

  .settings-block .settings-block-body.for-notifications .single-line.office-hours {
    margin-bottom: 1.6rem;
    -webkit-box-pack: unset;
    -ms-flex-pack: unset;
    justify-content: unset;
  }

  .settings-block .settings-block-body.for-notifications .single-line.office-hours .delete-entry {
    margin-left: 0.8rem;
  }

  .settings-block .settings-block-body.for-notifications .add-office-hours {
    margin-top: -1rem;
  }

  .settings-block .settings-block-body.for-notifications .campaign-notification-time {
    width: 10.4rem;
  }

  .settings-block .single-line.office-hours .select-option {
    margin-right: 0.8rem;
    width: 12rem;
  }

  .settings-block .single-line.office-hours .static-input-group .input-text {
    width: 7.8rem;
    min-width: unset;
  }

  .settings-block .single-line.office-hours .static-input-group:first-of-type {
    margin-right: 0.8rem;
  }

  .settings-block .profile-img-wrapper {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: start;
    -ms-flex-align: start;
    align-items: flex-start;
    border-bottom: 0.1rem solid var(--border-color-primary);
    padding: 0 2.4rem 2.4rem;
    margin: 0 -2.4rem 0;
  }

  .settings-block .profile-img-wrapper .dropdown.call-numbers {
    margin-left: auto;
    margin-right: 0.8rem;
  }

  .settings-block .dropdown.call-numbers img {
    width: auto;
    max-width: unset;
  }

  .settings-block .profile-img-wrapper .profile-image {
    width: 12rem;
    border-radius: 0.4rem;
  }

  .settings-block .profile-actions-block {
    padding: 2.4rem;
    background: var(--background-color-primary);
    border-bottom: 0.1rem solid var(--border-color-primary);
    margin: 0 -2.4rem 2.4rem;
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
  }

  .settings-block .profile-actions-block .button {
    margin-right: 0.8rem;
  }

  .profile-details-wrapper .settings-block .table-wrapper {
    margin-top: 2.4rem;
  }

  .table-wrapper.not-table {
    padding-right: 0 !important;
  }

  .settings-block .user-info-block {
    margin-bottom: 1.4rem;
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
  }

  .settings-block .user-info-head {
    margin-right: auto;
  }

  .settings-block .user-info {
    color: var(--text-color-secondary);
  }

  .settings-block .user-info-divider {
    margin: 1.6rem -2.4rem;
    height: 0.1rem;
    background-color: var(--border-color-primary);
  }

  .settings-block .task-block,
  .settings-block .conversation-block,
  .settings-block .call-block {
    margin-top: 2.4rem;
  }

  .settings-block .task-block .task-details,
  .settings-block .conversation-block .conversation-details,
  .settings-block .call-block .call-details {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-pack: justify;
    -ms-flex-pack: justify;
    justify-content: space-between;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    margin-bottom: 0.8rem;
  }

  .settings-block .conversation-block .conversation-details {
    margin-bottom: 0.4rem;
  }

  .settings-block .call-block .call-recepient,
  .settings-block .call-block .call-status-wrapper {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
  }

  .settings-block .call-status-wrapper .call-status-label {
    height: 0.6rem;
    width: 0.6rem;
    border-radius: 50%;
    margin-left: 0.8rem;
    margin-right: 0.3rem;
  }

  .settings-block .call-status-wrapper.received {
    color: var(--accent-color);
  }

  .settings-block .call-status-wrapper.received .call-status-label {
    background: var(--accent-color);
  }

  .settings-block .call-status-wrapper.missed {
    color: var(--accent-color-two);
  }

  .settings-block .call-status-wrapper.missed .call-status-label {
    background: var(--accent-color-two);
  }

  .settings-block .right-content {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    -ms-flex-negative: 0;
    flex-shrink: 0;
    margin-left: 0.8rem;
  }

  .settings-block .right-content .dropdown-trigger.table-options {
    margin-left: 0.8rem;
  }

  .settings-block .task-block .task-desc,
  .settings-block .conversation-block .conversation-msg {
    line-height: 2.2rem;
  }

  .settings-block .task-block .task-date-info,
  .settings-block .conversation-block .message-date-info,
  .settings-block .call-block .call-date-info,
  .settings-block .activity-block .activity-time-duration {
    color: var(--text-color-secondary);
    font-size: 1.3rem;
  }

  .settings-block .task-block .task-owner,
  .settings-block .call-block .call-recepient-grp {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    margin-top: 0.8rem;
  }

  .settings-block .task-block .task-owner-avatar,
  .settings-block .call-block .call-recepient-avatar {
    border-radius: 5rem;
    height: 2.4rem;
    width: 2.4rem;
    margin-right: 0.6rem;
  }

  .settings-block .conversation-block .conversation-tag-wrapper {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    -ms-flex-wrap: wrap;
    flex-wrap: wrap;
  }

  .settings-block .conversation-block .conversation-tag {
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

  .settings-block .conversation-block .conversation-tag.add {
    height: 2.4rem;
    width: 2.4rem;
    padding: 0;
    -webkit-box-pack: center;
    -ms-flex-pack: center;
    justify-content: center;
    border-radius: 50px;
    font-size: 1rem;
  }

  .settings-block .conversation-block .conversation-tag:hover {
    background: var(--background-color-primary);
    cursor: pointer;
  }

  .settings-block .conversation-block .conversation-tag-text {
    color: var(--text-color-secondary);
  }

  .settings-block .conversation-block .conversation-tag-input {
    margin-bottom: 0;
    width: auto;
    margin: 0.4rem 0.6rem 0.4rem 0;
  }

  .settings-block .conversation-block .conversation-tag-input .input-text {
    margin-bottom: 0;
    width: auto;
    height: 2.6rem;
    border-radius: 5rem;
    font-size: 1.1rem;
    background: var(--background-color-primary);
  }

  .settings-block .conversation-block .conversation-tag-input .input-text:focus {
    background: var(--neutral-color);
  }

  .settings-block .conversation-block .conversation-tag-input .input-text::-webkit-input-placeholder {
    color: #999;
  }

  .settings-block .conversation-block .conversation-tag-input .input-text::-moz-placeholder {
    color: #999;
  }

  .settings-block .conversation-block .conversation-tag-input .input-text:-ms-input-placeholder {
    color: #999;
  }

  .settings-block .conversation-block .conversation-tag-input .input-text::-ms-input-placeholder {
    color: #999;
  }

  .settings-block .conversation-block .conversation-tag-input .input-text::placeholder {
    color: #999;
  }

  .settings-block .activity-block {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-orient: vertical;
    -webkit-box-direction: normal;
    -ms-flex-direction: column;
    flex-direction: column;
    color: var(--text-color-secondary);
  }

  .settings-block .activity-block:first-of-type {
    margin-top: 2.4rem;
  }

  .settings-block .activity-block .activity-block-head {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
  }

  .settings-block .activity-block .activity-avatar {
    width: 2.6rem;
    height: 2.6rem;
    border-radius: 50%;
    margin-right: 1.8rem;
  }

  .settings-block .activity-block .transaction-label,
  .settings-block .activity-block .campaign-label {
    width: 1.6rem;
    height: 1.6rem;
    border-radius: 50px;
    margin-right: 2rem;
    margin-left: 0.5rem;
    background: var(--accent-color);
    -ms-flex-negative: 0;
    flex-shrink: 0;
  }

  .settings-block .activity-block .campaign-label {
    background: #e67e22;
  }

  .settings-block .activity-block.exited .campaign-label {
    background: var(--border-color-button);
  }

  .settings-block .activity-block.exited .activity-name {
    color: var(--text-color-secondary);
  }

  .settings-block .activity-block .activity-details {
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

  .settings-block .activity-block .activity-name {
    font-weight: var(--font-bold);
    color: var(--text-color-primary);
  }

  .settings-block .activity-block .activity-block-content {
    margin-left: 1.23rem;
    padding: 0.4rem 0 3rem 3rem;
    border-left: 0.1rem solid var(--border-color-button);
  }

  .settings-block .activity-block:last-of-type .activity-block-content {
    border-color: transparent;
  }

  .settings-block .activity-block .activity-block-text {
    margin-top: 0.6rem;
    line-height: 2rem;
  }

  .settings-block .activity-block .activity-block-tags {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    -ms-flex-wrap: wrap;
    flex-wrap: wrap;
    margin-top: 0.4rem;
  }

  .settings-block .activity-block .activity-block-tag {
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
    border-radius: 50px;
    margin: 0.4rem 0.6rem 0.4rem 0;
    -webkit-transition: background-color 140ms ease-in-out 0s;
    -o-transition: background-color 140ms ease-in-out 0s;
    transition: background-color 140ms ease-in-out 0s;
  }

  .settings-block .activity-block .activity-block-tag.add {
    height: 2.4rem;
    width: 2.4rem;
    padding: 0;
    -webkit-box-pack: center;
    -ms-flex-pack: center;
    justify-content: center;
    border-radius: 50px;
    font-size: 1rem;
  }

  .settings-block .activity-block .activity-block-tag:hover {
    background: var(--neutral-color);
    cursor: pointer;
  }

  .settings-block .call-purpose-tag-wrapper {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -ms-flex-wrap: wrap;
    flex-wrap: wrap;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
  }

  .settings-block .call-purpose-tag {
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

  .settings-block .call-purpose-tag:hover {
    background: var(--neutral-color);
    cursor: pointer;
  }

  .settings-block .conversation-ext-detail {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    margin-top: 0.4rem;
    margin-bottom: 0.6rem;
  }

  .settings-block .conversation-ext-detail .ext-content {
    color: var(--text-color-secondary);
    margin-left: 0.6rem;
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
  }

  .settings-block .conversation-ext-detail .ext-content-child:not(:last-child) {
    margin-right: 0.2rem;
  }

  .settings-block .conversation-ext-detail .ext-content-child:not(:last-child)::after {
    content: ",";
  }

  .settings-title-container {
    margin-bottom: 3.2rem;
  }

  .settings-title-container .settings-form-title {
    margin-bottom: 1.4rem;
  }

  .settings-radio-custom {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    background: #fff;
    width: 100%;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    padding: 10px;
    border-radius: 6px;
    border: 1px solid #e0e0e0;
    cursor: pointer;
  }

  .settings-radio-custom.active {
    border: 2px inset #333333;
  }

  [type="radio"]:checked,
  [type="radio"]:not(:checked) {
    position: absolute;
    left: -9999px;
  }

  .settings-radio-content {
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
  }

  .settings-radio-content:before {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -ms-flex-negative: 0;
    flex-shrink: 0;
    content: "";
    background-color: #fff;
    width: 24px;
    height: 24px;
    border-radius: 50%;
    margin-right: 0.8rem;
    -webkit-transition: 0.25s ease;
    -o-transition: 0.25s ease;
    transition: 0.25s ease;
    -webkit-box-shadow: inset 0 0 0 0.1px #e0e0e0;
    box-shadow: inset 0 0 0 0.1px #e0e0e0;
    border: 1px solid #bdbdbd;
  }

  input:checked + .settings-radio-content:before {
    -webkit-box-shadow: inset 0 0 0 4px #fff;
    box-shadow: inset 0 0 0 4px #fff;
    background: #4f4f4f;
    border: 1px solid #4f4f4f;
  }

  .settings-form-title,
  .settings-tab-title {
    font-size: 1.6rem;
    font-weight: var(--font-bold);
    margin-bottom: 3.2rem;
  }

  .settings-tab-inner-flex {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-pack: justify;
    -ms-flex-pack: justify;
    justify-content: space-between;
    -webkit-box-align: start;
    -ms-flex-align: start;
    align-items: flex-start;
    margin: 0 auto;
  }

  .settings-tab-inner-flex-item {
    display: flex;
    justify-content: space-between;
    align-items: center;
    flex: 1;
  }

  .settings-tab-inner-flex-item a {
    margin-bottom: 0.8rem;
    font-weight: var(--font-bold);
    color: #000515;
  }

  .settings-tab-inner-left {
    max-width: 50%;
  }

  .settings-tab-inner-left .button .icon {
    padding-bottom: 0.4rem;
  }

  .settings-tab-inner-flex .button:not(.is-dark) {
    height: 4rem;
    padding-left: 1.6rem;
    padding-right: 1.6rem;
    font-weight: 600;
    border: 1px solid #bdbdbd;
    background: transparent !important;
  }

  .settings-tab-title {
    margin-bottom: 0.8rem;
  }

  .settings-tab-wrapper {
    width: 100%;
    position: relative;
  }

  .settings-tab-wrapper .close,
  .settings-closable-links ~ .close {
    height: 32px;
    width: 32px;
    position: absolute;
    right: 4px;
    top: 10px;
    z-index: 5;
    cursor: pointer;
  }

  .settings-tab-wrapper .close img {
    width: 24px;
    height: 24px;
  }

  .settings-tab-alert-content {
    background: #fff4eb;
    border: 0.1rem solid #e67e22;
    border-radius: 0.6rem;
    padding: 1.6rem;
    margin: 0 auto;
    margin-bottom: 3rem;
  }

  .settings-tab-alert-title {
    font-weight: var(--font-bold);
    font-size: 1.6rem;
    margin-bottom: 1rem;
  }

  .settings-tab-centered-btn-wrapper {
    -webkit-box-pack: center;
    -ms-flex-pack: center;
    justify-content: center;
    margin: 0px auto 5rem;
  }

  .settings-tab-centered-btn-wrapper .button {
    min-width: 20%;
  }

  .office-hours-block:not(:last-child) {
    margin-bottom: 3.2rem;
  }

  .checkbox-select-group.re-style {
    display: -ms-grid;
    display: grid;
    -ms-grid-columns: 2fr 0.8rem 2fr 0.8rem 2fr 0.8rem 2fr 0.8rem 2fr;
    grid-template-columns: repeat(5, 2fr);
    grid-gap: 0.8rem;
    width: 80%;
  }

  .settings-block .office-hours-block .custom-date-block {
    margin-left: 0;
    margin-top: 1.6rem;
    margin-bottom: 0.8rem;
  }

  .settings-form-container .input-group {
    margin-bottom: 3.2rem;
  }

  .settings-form-container .input-group.bt-space {
    margin-bottom: 4rem;
  }

  .settings-dual-input-group {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: start;
    -ms-flex-align: start;
    align-items: flex-start;
  }

  .settings-dual-input-group .input-group {
    -webkit-box-flex: 1;
    -ms-flex: 1;
    flex: 1;
  }

  .settings-dual-input-group .input-group .button {
    width: 100%;
    height: 4rem;
    font-weight: 600;
    border: 1px solid #bdbdbd;
    background: transparent;
  }

  .settings-dual-input-group .input-group .button.is-danger {
    border-color: #ff3860;
    color: #ff3860;
  }

  .settings-hint-line {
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
    margin-bottom: 32px;
    max-width: 420px;
  }

  .settings-reduced-text {
    max-width: 445px;
  }

  .settings-hint-line span::before {
    content: "";
    background: #333;
    display: block;
    height: 6px;
    width: 6px;
    border-radius: 50%;
    margin-right: 14px;
  }

  .settings-hint-line span {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    margin-bottom: 6px;
    font-size: 13px;
    font-weight: 300;
  }

  .settings-hint-line span.passed {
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

  .settings-hint-line span.passed::before {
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

  .settings-inner-footer {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    -webkit-box-pack: end;
    -ms-flex-pack: end;
    justify-content: flex-end;
    border-top: 1px solid #bdbdbd;
    padding-top: 3.2rem;
    margin-top: 3.2rem;
  }

  .settings-inner-footer.sp-btw {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-pack: justify;
    -ms-flex-pack: justify;
    justify-content: space-between;
  }

  .settings-inner-footer.sp-btw button.button.is-error {
    font-weight: var(--font-regular);
    color: var(--accent-color-two);
    border-color: var(--accent-color-two);
  }

  .settings-inner-footer .button:nth-child(1) {
    margin-right: 0.8rem;
    background: transparent;
    border: 1px solid #bdbdbd;
  }

  .settings-inner-footer .button {
    height: 4rem;
    font-weight: 600;
    padding-left: 2.4rem;
    padding-right: 2.4rem;
  }

  .settings-hint-line span {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    margin-bottom: 6px;
    font-size: 13px;
    font-weight: 300;
  }

  .settings-dual-input-group .static-input-group {
    margin-top: 2.4rem;
    margin-bottom: 0.8rem;
  }

  .settings-dual-input-group .input-group:last-child,
  .settings-dual-input-group .static-input-group:last-child {
    margin-left: 1rem;
  }

  .settings-misc-content-container {
    margin-top: 3.2rem;
    margin-bottom: 0.6rem;
    overflow: auto;
    height: 100%;
  }

  .settings-misc-content-container.no-scroll {
    overflow: unset;
  }

  .settings-misc-title-wrap {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 32px;
  }

  .settings-misc-title-wrap .settings-misc-title {
    margin: 0;
  }

  .grid-area-one {
    grid-area: left;
  }

  .grid-area-two {
    grid-area: right;
  }

  .grid-area-three {
    grid-area: line;
  }

  .settings-misc-content-container.grid {
    display: grid;
    column-gap: 72px;
    grid-template-areas:
      "left left left right right right"
      "line line line line line line";
    margin-top: 4rem;
  }

  .settings-misc-title {
    font-weight: var(--font-bold);
    margin-bottom: 2.4rem;
    font-size: 1.4rem;
  }

  .setting-misc-content-flex {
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

  .settings-tab-container.narrow {
    max-width: 630px;
    margin: 0 auto;
  }

  .settings-tab-container.max-content {
    max-width: 865px;
    margin: 0 auto;
  }

  .settings-tab-container.mx-width {
    max-width: 2406px;
    margin: 0 auto;
  }

  .settings-input-container {
    margin: 2.4rem 0;
    width: 100%;
  }

  .settings-input-container.retract {
    width: 100%;
    display: grid;
    grid-template-columns: 1fr 1fr;
    grid-gap: 16px;
  }

  .setting-misc-content-flex .settings-misc-left-header {
    font-weight: var(--font-bold);
    margin-bottom: 1.6rem;
  }

  .setting-misc-content-flex .settings-misc-left-value {
    font-weight: var(--font-regular);
    color: #666;
  }

  .settings-misc-content-container hr {
    background: #bdbdbd;
    height: 1px;
    margin-top: 5.5rem;
    margin-bottom: 5.5rem;
  }

  .setting-misc-content-flex .button {
    font-weight: var(--font-bold);
    border: 1px solid #bdbdbd;
    height: 4rem;
    padding-left: 2.4rem;
    padding-right: 2.4rem;
    background: transparent;
  }

  .settings-misc-toggle-left-content {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    color: #666;
  }

  .settings-misc-toggle-left-content .custom-tag {
    background: #fff;
    border: 1px solid var(--border-color-primary);
    padding-left: 8px;
    padding-right: 8px;
    color: #000515;
    font-weight: var(--font-bold);
    font-size: 1rem;
    margin-left: 1rem;
    border-radius: 3px;
  }

  .settings-misc-toggle-left-content.adjusted {
    padding-left: 3.2rem;
  }

  .settings-misc-toggle-left-content.adjusted label {
    padding-left: 1.2rem;
  }

  .settings-misc-toggle-left-content span {
    color: #999;
  }

  .settings-misc-close-btn-wrapper {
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
    margin-right: 1rem;
    position: absolute;
    right: -62px;
    top: 50%;
    -webkit-transform: translateY(-50%);
    -ms-transform: translateY(-50%);
    transform: translateY(-50%);
  }

  .settings-misc-toggle-left-content img {
    margin-right: 0.8rem;
    width: 28px;
  }

  .settings-misc-toggle-right-content a {
    color: #000515;
    font-weight: var(--font-bold);
  }

  .settings-misc-toggle-right-content {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    -webkit-box-pack: justify;
    -ms-flex-pack: justify;
    justify-content: space-between;
    min-width: 260px;
  }

  .settings-misc-status {
    padding-right: 16px;
    color: #27ae60;
  }

  .settings-misc-status a {
    color: #eb5757;
    display: inline-block;
  }

  .settings-misc-content-flex {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    padding: 12px 0;
    border-bottom: 1px solid #e0e0e0;
    max-width: 100%;
  }

  .settings-misc-content-flex:last-child {
    border-bottom: 1px solid transparent;
  }

  .settings-misc-content-value {
    display: -webkit-inline-box;
    display: -ms-inline-flexbox;
    display: inline-flex;
    padding: 4px 6px;
    border: 1px solid #e0e0e0;
    background: #fff;
    font-weight: var(--font-bold);
    border-radius: 4px;
    margin-left: 16px;
  }

  .settings-misc-content-value.success {
    color: #27ae60;
  }

  .settings-misc-content-value.danger {
    color: #ff3860;
  }

  .settings-misc-toggle-right-content.adjusted {
    padding-right: 0.8rem;
    min-width: unset;
    font-weight: var(--font-bold);
  }

  .settings-misc-toggle-right-content span {
    height: 24px;
    width: 1px;
    background: #bdbdbd;
    display: inline-block;
  }

  .settings-rand-toggle-wrapper {
    position: relative;
    height: 24px;
  }

  .settings-rand-toggle-wrapper .toggle {
    right: 0.4rem;
    top: 50%;
    -webkit-transform: translateY(-50%);
    -ms-transform: translateY(-50%);
    transform: translateY(-50%);
  }

  .settings-misc-toggle-container {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-pack: justify;
    -ms-flex-pack: justify;
    justify-content: space-between;
    border: 1px solid #bdbdbd;
    height: 4.5rem;
    border-radius: 0.5rem;
    padding: 0 0.8rem;
    margin: 1.6rem 0;
    background: #fff;
    max-width: 95%;
    position: relative;
  }

  .settings .custom-add-btn,
  .custom-add-btn {
    width: 100%;
    height: 4.5rem !important;
    border: 1px dashed #bdbdbd;
    background: transparent;
    font-weight: var(--font-bold);
    margin-top: 0.8rem;
    position: relative;
  }

  .settings-dual-input-group .custom-icon {
    left: 6px;
    top: 50%;
    -webkit-transform: translateY(-50%);
    -ms-transform: translateY(-50%);
    transform: translateY(-50%);
    position: absolute;
  }

  .settings-misc-inner-widget-item .widget-item-title {
    color: #828282;
    font-weight: var(--font-regular);
    font-size: 12px;
    display: block;
    margin-bottom: 0.8rem;
  }

  .settings-misc-inner-widget-item {
    padding: 1.6rem;
    -webkit-box-flex: 1;
    -ms-flex: 1;
    flex: 1;
  }

  .settings-misc-outer-widget-container {
    position: relative;
    margin-bottom: 1.6rem;
    max-width: 1320px;
    padding-right: 3rem;
  }

  .settings-misc-outer-widget-container.no-pr {
    padding-right: 0rem;
  }

  .settings-misc-inner-widget-item-footer {
    background-color: var(--background-color-primary);
    border: 0.1rem solid var(--border-color-button);
    border-bottom-left-radius: 0.6rem;
    border-bottom-right-radius: 0.6rem;
    padding: 1.4rem 2.5rem;
    width: 100%;
  }

  .settings-misc-widget-container {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: start;
    -ms-flex-align: start;
    align-items: flex-start;
    background: #fff;
    border-radius: 6px 6px 0 0;
    border: 0.1rem solid var(--border-color-button);
    border-bottom: 0;
    margin-bottom: 0;
    -ms-flex-wrap: wrap;
    flex-wrap: wrap;
    padding: 0 1rem;
  }

  .settings-misc-content-container .settings-misc-widget-container {
    padding: 0;
  }

  .settings-misc-content-container .settings-misc-widget-container .settings-misc-inner-widget-item {
    border: 1px solid #f5f5f5;
    white-space: nowrap;
  }

  .settings-misc-content-container .settings-misc-widget-container .settings-misc-inner-widget-item:last-child {
    border-top-right-radius: 6px;
  }

  .settings-misc-content-container .settings-misc-widget-container .settings-misc-inner-widget-item:nth-child(1) {
    border-top-left-radius: 6px;
  }

  .settings-misc-content-container .settings-misc-widget-container .settings-misc-inner-widget-item:nth-child(4) {
    border-top-right-radius: 6px;
  }

  /* .settings-misc-widget-container:hover {
  border: 2px solid #000515;
  width: max-content;
} */

  .settings-misc-widget-container:last-child {
    margin-bottom: 1.6rem;
  }

  .settings-misc-inner-widget-item .widget-item-val {
    color: #000515;
    font-weight: var(--font-bold);
    display: inline-block;
    max-width: 180px;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .settings-misc-inner-widget-item .widget-item-val.enabled {
    color: #27ae60;
  }

  .settings-misc-inner-widget-item .widget-item-val.disabled {
    opacity: 0.5;
  }

  .settings-misc-inner-widget-item .icon-btn {
    height: 32px;
    width: 32px;
    border: 0;
    background: transparent;
  }

  .settings-misc-inner-widget-item .icon-btn:first-child {
    margin-right: 0.8rem;
  }

  .settings-misc-inner-widget-item .icon-btn img {
    width: 16px;
  }

  .settings-misc-inner-widget-item .icon-btn:hover {
    background: #e7e7e7;
    border-radius: 4px;
    cursor: pointer;
  }

  .settings-dynamic-item {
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
    color: #424242;
    border-radius: 32px;
    padding: 4px 8px;
    height: 25px;
    font-size: 1.2rem;
    letter-spacing: 0;
    margin-right: 0.8rem;
    margin-bottom: 1rem;
    border: 0.1rem solid #000515;
    font-weight: var(--font-bold);
  }

  .settings-dynamic-item.permanent {
    border: 0.1rem solid var(--border-color-button);
  }

  .settings-dynamic-item .settings-dynamic-cancel {
    display: inline-block;
    vertical-align: middle;
  }

  .settings-dynamic-cancel {
    cursor: pointer;
    margin-left: 1rem;
    width: 16px;
    display: none;
  }

  .settings-dynamic-cancel-wrapper:hover svg {
    fill: rgb(222, 53, 11);
  }

  .settings-tag-fields {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -ms-flex-wrap: wrap;
    flex-wrap: wrap;
    min-height: 80px;
    margin: 0rem auto 0 auto;
    align-items: center;
  }

  .settings-dynamic-input {
    border: 0;
    padding: 0 1rem;
    height: 25px;
    font-family: "Atlas", sans-serif;
    font-size: 12px;
    -webkit-box-flex: 1;
    -ms-flex: 1;
    flex: 1;
    background-color: transparent !important;
  }

  .office-hours-block .remove-time-block {
    color: var(--accent-color-two);
  }

  .office-hours-block .remove-time-block:hover {
    color: var(--link-color-hover);
  }

  .delete-contacts-search-wrapper {
    padding: 2.4rem;
    font-size: 1.3rem;
    padding-left: 0;
  }

  .delete-contacts-search-wrapper .single-line {
    -webkit-box-pack: unset;
    -ms-flex-pack: unset;
    justify-content: unset;
  }

  .delete-contacts-search-wrapper .input-text {
    width: 40%;
    margin-right: 1rem;
  }

  .delete-contacts-search-wrapper .button {
    height: 4rem;
  }

  .widget.tab-content-wrapper {
    padding: 6rem 3rem 6.4rem;
    overflow: auto;
  }

  .selection span {
    color: #000515;
    font-weight: var(--font-bold);
  }

  .settings-closable-alert-block {
    display: block;
    width: 100%;
    border: 1px solid rgb(73 225 92 / 9%);
    background: rgb(73 225 92 / 9%);
    padding: 1.6rem 2rem;
    position: relative;
    /* display: flex;
  align-items: space-between; */
  }

  .settings-closable-alert-block p {
    max-width: 75%;
  }

  .settings-closable-links {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: end;
    -ms-flex-align: end;
    align-items: flex-end;
    padding-top: 2.6rem;
  }

  .settings-closable-links a {
    padding-right: 2.6rem;
    font-weight: var(--font-regular);
    font-size: 13px;
    color: #024e2d;
  }

  .settings-closable-alert-block h3 {
    max-width: 70%;
  }

  .button.is-rounded {
    border-radius: 290486px;
    padding-left: 2em;
    padding-right: 2em;
  }

  .button.has-push {
    margin-top: 0.5rem;
    margin-bottom: 0.8rem;
  }

  .react-tabs {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-orient: vertical;
    -webkit-box-direction: normal;
    -ms-flex-direction: column;
    flex-direction: column;
    -webkit-box-flex: 1;
    -ms-flex: 1;
    flex: 1;
  }

  .billing-flex-container {
    display: -ms-grid;
    display: grid;
    -ms-grid-columns: 1fr 16px 1fr 16px 1fr;
    grid-template-columns: repeat(3, 1fr);
    gap: 16px;
    -webkit-box-align: stretch;
    -ms-flex-align: stretch;
    align-items: stretch;
    -ms-flex-wrap: wrap;
    flex-wrap: wrap;
  }

  .billing-flex-container-ext {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-pack: justify;
    -ms-flex-pack: justify;
    justify-content: space-between;
  }

  .billing-title {
    font-weight: var(--font-bold);
    font-size: 1.4rem;
    color: #333;
    margin-bottom: 2.8rem;
    margin-top: 0.8rem;
  }

  .billing-item-card {
    background: #fff;
    border: 1px solid var(--border-color-primary);
    padding: 20px;
    border-radius: 8px;
    position: relative;
  }

  .billing-item-card .progress {
    height: 8px;
    width: 100%;
  }

  .billing-item-info {
    font-size: 1.5rem;
    display: inline-block;
    padding-bottom: 1rem;
  }

  .billing-item-info span {
    font-size: 1.8rem;
    font-weight: var(--font-bold);
  }

  .billing-flex-container .progress {
    width: 100%;
    height: 8px;
  }

  .billing-flex-item {
    width: 100%;
    background: #ffffff;
    border: 1px solid var(--border-color-primary);
    padding: 16px;
    display: block;
    border-radius: 8px;
    min-height: 123px;
  }

  .billing-flex-item.wider {
    width: 100%;
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: start;
    -ms-flex-align: start;
    align-items: flex-start;
    -ms-flex-wrap: wrap;
    flex-wrap: wrap;
    -webkit-box-orient: vertical;
    -webkit-box-direction: normal;
    -ms-flex-direction: column;
    flex-direction: column;
    -webkit-box-pack: justify;
    -ms-flex-pack: justify;
    justify-content: space-between;
  }

  .billing-flex-item.wider.fl-start {
    -webkit-box-pack: start;
    -ms-flex-pack: start;
    justify-content: flex-start;
  }

  .billing-flex-item.wider.fl-start .muted {
    color: #666;
  }

  .billing-flex-item.wider.row {
    -webkit-box-orient: horizontal;
    -webkit-box-direction: normal;
    -ms-flex-direction: row;
    flex-direction: row;
    -webkit-box-pack: start;
    -ms-flex-pack: start;
    justify-content: flex-start;
  }

  .billing-item-card .progress-label-item {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    margin-bottom: 3rem;
  }

  .billing-item-card .progress-label-item .progress-sq {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    color: #666;
  }

  .billing-item-card .progress-label-item .progress-sq:first-child {
    margin-right: 2.4rem;
  }

  .billing-item-card .btn-link {
    display: inline-block;
    margin: 0.6rem 0 0.4rem;
  }

  .billing-item-card .progress-label-item .progress-sq::before {
    content: "";
    display: block;
    height: 16px;
    width: 16px;
    border-radius: 2px;
    background: #f5f5f5;
    margin-right: 0.8rem;
  }

  .billing-item-card .progress-label-item .progress-sq.assigned::before {
    background: #1f8b24;
  }

  .billing-item-card .progress-label-item .progress-sq.available::before {
    background: #dbdbdb;
  }

  .billing-item-card .progress-label-item {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    margin-bottom: 2.4rem;
    padding-top: 0.6rem;
  }

  .billing-flex-item.wider img {
    margin-right: 16px;
  }

  .billing-flex-item.wider .billing-main-info {
    margin-bottom: 6px;
  }

  .billing-flex-item.expired,
  .billing-flex-item.expired:hover {
    border: 1px solid #eb5757;
  }

  .billing-flex-item:hover {
    border: 1px solid #000515;
    cursor: pointer;
  }

  .billing-main-info {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    color: #666;
  }

  .billing-flex-item.placeholder {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    background: transparent;
    -webkit-box-pack: center;
    -ms-flex-pack: center;
    justify-content: center;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    -webkit-box-orient: vertical;
    -webkit-box-direction: normal;
    -ms-flex-direction: column;
    flex-direction: column;
    border: 1px dashed #999999;
  }

  .billing-main-info b {
    color: #000515;
  }

  .billing-main-info.spaced {
    margin: 16px 0;
  }

  .billing-main-info img {
    width: 30px;
    margin-right: 8px;
  }

  .billing-main-footer {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-pack: justify;
    -ms-flex-pack: justify;
    justify-content: space-between;
    width: 100%;
    -webkit-box-align: end;
    -ms-flex-align: end;
    align-items: flex-end;
  }

  .billing-divider {
    margin: 4rem 0;
    height: 1px;
    background: #d1d1d0;
    width: 100%;
  }

  .billing-content-wrapper {
    padding-bottom: 4rem;
    overflow: hidden;
    width: 100%;
  }

  .billing-flex-lg-title {
    font-weight: var(--font-bold);
    font-size: 1.4rem;
    margin-bottom: 1rem;
  }

  .billing-flex-md-disc {
    color: #000515;
    margin-bottom: 2rem;
  }

  .billing-item-left {
    width: 335px;
  }

  .billing-item-right {
    width: calc(100% - 374px);
  }

  .billing-count span {
    font-size: 1.8rem;
    font-weight: var(--font-bold);
    color: #1f8b24;
  }

  .billing-item-sm-items .sm-title {
    font-weight: var(--font-bold);
    margin-bottom: 1.4rem;
    font-size: 1.4rem;
  }

  .billing-item-sm-items .sm-text-content {
    color: #666;
    margin-bottom: 1.4rem;
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
  }

  .billing-item-sm-items .sm-text-content .check-img {
    width: 14px;
  }

  .billing-item-sm-items .sm-text-content span.block {
    color: #000515;
  }

  .billing-item-sm-items .sm-links a:not(:last-child) {
    display: inline-block;
    margin-right: 1.2rem;
  }

  .billing-item-sm-items {
    display: -ms-grid;
    display: grid;
    -ms-grid-columns: 1fr 18px 1fr 18px 1fr;
    grid-template-columns: repeat(3, 1fr);
    row-gap: 52px;
    -webkit-column-gap: 18px;
    -moz-column-gap: 18px;
    column-gap: 18px;
  }

  .billing-count span.danger {
    color: #eb5757;
  }

  .billing-item-sm-item-card {
    background: #fff;
    border: 1px solid #000515;
    padding: 16px;
    border-radius: 8px;
  }

  .billing-item-sm-item-card .sm-text-content {
    margin-bottom: 0;
  }

  .billing-divider {
    height: 1px;
    background: #e4e4e4;
  }

  .billing-product-card-header {
    margin-bottom: 1.6rem;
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

  .billing-product-item:last-of-type {
    margin-bottom: 1.6rem;
    margin-top: 0.6rem;
  }

  .billing-flex-item .billing-product-item {
    margin-bottom: 0.2rem;
    color: var(--text-color-secondary);
  }

  .billing-flex-item .billing-product-item:last-of-type {
    margin-bottom: 1.6rem;
  }

  .billing-flex-item.is-purchased .billing-product-item:last-of-type {
    color: var(--text-color-primary);
  }

  .billing-flex-item.is-purchased .billing-product-item {
    color: var(--text-color-primary);
  }

  .billing-flex-item .billing-flex-text {
    line-height: 1.6;
  }

  .btn-icon-clickable {
    cursor: pointer;
  }

  .btn-icon-clickable:hover {
    background: #f5f5f5;
  }

  section.billing-settings-container {
    padding-left: 3rem;
    padding-right: 3rem;
    -webkit-box-flex: 1;
    -ms-flex: 1;
    flex: 1;
    overflow: auto;
    padding-bottom: 60px;
  }

  section.billing-settings-container .options-title {
    font-size: 2.4rem;
    font-weight: var(--font-bold);
    margin-bottom: 2.4rem;
  }

  .billing-step-container {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    position: relative;
    height: 41px;
    margin: 1.6rem 3rem 2rem;
  }

  .billing-step-item {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    -webkit-box-pack: center;
    -ms-flex-pack: center;
    justify-content: center;
    width: 50%;
    height: 41px;
    text-align: center;
    position: relative;
    border: 2px solid #e0e0e0;
  }

  .billing-step-item span {
    display: inline-block;
    padding-left: 14px;
    font-size: 13px;
    color: #333;
  }

  .billing-step-item:first-child {
    border: 2px solid #e0e0e0;
    border-top-left-radius: 66px;
    border-bottom-left-radius: 66px;
    border-right: 0;
  }

  .billing-step-item.is-checked {
    border-color: #000515;
    background: #f5f5f5;
    font-weight: var(--font-bold);
  }

  .billing-step-item.is-checked span {
    color: #000515;
  }

  .billing-step-item:first-child img.img-not-checked,
  .billing-step-item:nth-child(2) img.img-not-checked {
    left: 99%;
    height: 41px;
    position: absolute;
    display: initial;
    z-index: 7;
  }

  .img-is-checked {
    display: none;
  }

  .billing-step-item.is-checked img.img-not-checked {
    display: none;
  }

  .billing-step-item.is-checked img.img-is-checked {
    left: 99%;
    height: 41px;
    position: absolute;
    display: initial;
    z-index: 7;
  }

  .billing-step-item:last-child {
    border-top-right-radius: 66px;
    border-bottom-right-radius: 66px;
    border-left: 0;
  }

  /* 
.billing-step-item:nth-child(2) {
  border-left: 0;
  border-right: 0;
} */

  .transparent-angle {
    display: none;
  }

  .billing-step-item.is-checked img.transparent-angle {
    top: -2px;
    left: -1%;
    height: 41px;
    z-index: 9;
    display: initial;
    position: absolute;
  }

  .c-progress-bar {
    height: 8px;
    overflow: hidden;
    border-radius: 6px;
    background: #dbdbdb;
    position: relative;
    margin-bottom: 1.4rem;
  }

  .c-progress-bar-meter {
    width: 90%;
    height: 100%;
    -webkit-transition: all linear 0.3s;
    -o-transition: all linear 0.3s;
    transition: all linear 0.3s;
    background-color: #1f8b24;
  }

  .widget-assign-card {
    background: var(--neutral-color);
    border: 1px solid #e4e4e4;
    padding: 2.4rem;
    border-radius: 8px;
    display: inline-block;
    min-width: 100%;
  }

  .widget-assign-head-info {
    display: flex;
    align-items: center;
    position: relative;
  }

  .widget-assign-head-info .avatar-container {
    margin-right: 1.6rem;
  }

  .widget-assign-head-info .text-muted {
    color: #333;
  }

  .widget-flex-container-item {
    flex: 1;
  }

  .widget-flex-container-item .button.positioned {
    position: absolute;
    right: 0;
    top: 0;
  }

  .info-text-colored {
    padding: 1rem;
    border: 0.1rem solid #e67e22;
    border-radius: 5px;
    background: #fff4eb;
  }

  .widget-assign-card-container {
    display: -ms-grid;
    display: grid;
    -ms-grid-columns: 50% 16px 50%;
    grid-template-columns: repeat(2, 50%);
    gap: 16px;
    margin-top: 0.8rem;
  }

  .settings-misc-content-container.loading .settings-misc-toggle-container {
    display: none;
  }

  .settings-misc-content-container .loading-wrapper {
    display: none;
  }

  .settings-misc-content-container.loading .loading-wrapper {
    display: flex;
    justify-content: center;
    align-items: center;
    background: #eee;
    height: 120px;
    border-radius: 10px;
  }

  .settings-misc-content-container .loading-wrapper img {
    height: 26px;
    display: flex;
  }

  .settings-toggle-wrapper {
    display: flex;
    justify-content: space-between;
    align-items: center;
    width: 100%;
  }

  .settings-widget-divider {
    margin: 2.6rem 0 2rem 0;
    width: 100%;
  }

  .del-btn-icon {
    width: 1.4rem;
  }

  a.button.disabled {
    cursor: not-allowed;
  }

  a.button.is-dark.disabled {
    background: #0005157a !important;
    color: rgba(255, 255, 255, 0.493) !important;
    background: #000515;
  }

  a.button.is-dark.disabled .upgrade-container {
    opacity: 1 !important;
  }

  .input-group.disabled div.upgrade-box {
    opacity: 1;
    position: sticky;
    top: 0;
    z-index: 3;
    cursor: initial;
    border: 2px solid #000515;
    border-radius: 7px;
    margin: 8px auto 16px;
    background-color: #fff;
  }

  .upgrade-box {
    padding: 16px;
  }

  div.upgrade-box h3 {
    font-weight: var(--font-bold);
    font-size: 1.4rem;
    margin-bottom: 0.4rem;
    color: #000515;
    opacity: 1;
    display: flex;
    align-items: center;
  }

  .input-group.disabled div.upgrade-box p {
    margin-bottom: 1.3rem;
    opacity: 1;
  }

  .input-group.disabled div.upgrade-box h3 span {
    opacity: 1 !important;
  }

  .input-group.disabled div.upgrade-box h3 img {
    width: 18px;
    margin-right: 8px;
  }

  .input-group.disabled .upgrade-box .button.is-success {
    background-color: #6ece9d !important;
    font-weight: var(--font-bold);
    color: #000515;
    opacity: 1;
    cursor: pointer;
  }

  .react-tags__selected {
    flex-wrap: wrap;
  }

  .navigation-menu .control.has-icons-left .icon {
    padding-top: 3px;
    width: 3rem;
  }

  .settings-misc-content-container div {
    overflow: unset !important;
  }

  .workspace-loader {
    height: 100vh;
    overflow: hidden;
    background: white;
    width: 100%;
    position: fixed;
    display: flex;
    justify-content: center;
    align-items: center;
    top: 0;
    left: 0;
    z-index: 667778;
    font-size: 1.4rem;
    text-align: center;
  }

  .workspace-loader img.spinner {
    width: 48px;
  }

  .workspace-loader-inner {
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
  }

  .workspace-loader-progress-bar span {
    height: 100%;
    background-color: #e67e22;
    display: block;
    border-radius: 6px;
    transition: all 0.3s linear;
  }

  .rm-scroll {
    overflow: unset !important;
  }

  .off-set .off-set-label {
    padding-left: 24px;
  }

  .off-set .level:first-child {
    margin-bottom: 0px;
  }

  .off-set .level:nth-child(2) .level-left .level-item:last-child {
    display: none;
  }

  .off-set .level:not(:first-child) {
    margin-left: 34px;
  }

  .off-set .off-set-link {
    color: #000515;
    font-weight: var(--font-bold);
  }

  .off-set-title {
    font-weight: var(--font-bold);
    font-size: 1.4rem;
    margin: 2rem 0;
  }

  .skeleton-space {
    padding-left: 3rem;
  }
  /**
 * ==============================================
 * Dot Carousel
 * ==============================================
 */
  .dot-carousel {
    position: relative;
    left: -9999px;
    width: 9px;
    height: 9px;
    border-radius: 4.5px;
    background-color: #52545a;
    color: #52545a;
    box-shadow: 9984px 0 0 0 #52545a, 9999px 0 0 0 #52545a, 10014px 0 0 0 #52545a;
    animation: dotCarousel 1.5s infinite linear;
  }

  @keyframes dotCarousel {
    0% {
      box-shadow: 9984px 0 0 -1px #52545a, 9999px 0 0 1px #52545a, 10014px 0 0 -1px #52545a;
    }
    50% {
      box-shadow: 10014px 0 0 -1px #52545a, 9984px 0 0 -1px #52545a, 9999px 0 0 1px #52545a;
    }
    100% {
      box-shadow: 9999px 0 0 1px #52545a, 10014px 0 0 -1px #52545a, 9984px 0 0 -1px #52545a;
    }
  }
`;
