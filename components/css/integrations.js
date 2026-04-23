import css from "styled-jsx/css";

export default css.global`
  /* ==== Integrations Block Styles ==== */
  .integrations-content-wrapper {
    background-color: var(--neutral-color);
    overflow: unset;
    display: flex;
    flex-direction: row;
    flex-grow: 1;
    height: calc(100% - 5.3rem);
  }

  .integrations-content-wrapper.for-details {
    overflow-x: hidden;
    overflow-y: auto;
    padding: 2.4rem 2.4rem 0 3rem;
    margin-right: 0.3rem;
  }

  .integrations-content-wrapper.for-details::-webkit-scrollbar {
    width: 1.2rem;
    height: 1.2rem;
  }

  .integration-category-sidebar {
    width: 24%;
    border-right: 0.1rem solid var(--border-color-primary);
    display: flex;
    flex-direction: column;
  }

  .integration-category-sidebar .integration-search-wrapper {
    padding: 2.4rem 1.6rem;
    border-bottom: 0.1rem solid var(--border-color-primary);
  }

  .integration-category-sidebar .search-field {
    width: 100%;
    height: 3.2rem;
    padding: 0.8rem 1rem 1.2rem 3.5rem !important;
    background-color: var(--neutral-color);
    border-color: var(--border-color-button);
    font-size: 1.2rem;
    box-shadow: none;
    transition: border-color 140ms ease-in-out 0s;
  }

  .integration-category-sidebar .search-icon {
    top: 0.2rem !important;
    margin-left: 0.5em;
    color: #62676dd4 !important;
    font-size: 1.2rem !important;
  }

  .integration-category-sidebar .search-field::placeholder {
    color: #999;
  }

  .integration-category-sidebar .search-field:focus,
  .integration-category-sidebar .search-field:active {
    border-color: var(--border-color-hover);
    box-shadow: none;
  }

  .integration-category-sidebar .integration-category-list-wrapper {
    padding: 1.6rem 1.6rem 2.4rem 3.2rem;
    width: 100%;
    font-size: 1.3rem;
    overflow-y: auto;
  }

  .integration-category-sidebar .integration-category-list {
    list-style-type: none;
    margin: 0;
    width: 100%;
  }

  .integration-category-sidebar .category-list-heading {
    font-family: var(--font-bold);
    font-size: 1.4rem;
    color: var(--text-color-primary);
    margin-bottom: 0.4rem;
  }

  .integration-category-sidebar .category-list-item {
    display: flex;
  }

  .integration-category-sidebar .category-list-item a {
    color: var(--text-color-secondary);
    width: 100%;
    padding: 0.6rem 0;
  }

  .integration-category-sidebar .category-list-item.is-active a,
  .integration-category-sidebar .category-list-item a:hover,
  .integration-category-sidebar .category-list-item a:active {
    color: var(--primary-color);
  }

  .integration-block-container {
    width: 76%;
    overflow-y: auto;
  }

  .integration-block-container.is-fullwidth {
    width: 100%;
  }

  .integration-block-container::-webkit-scrollbar {
    width: 1.2rem;
    height: 1.2rem;
  }

  .integration-block-wrapper {
    display: grid;
    grid-gap: 2.4rem;
    padding: 2.4rem 2.4rem 6.4rem;
    grid-template-columns: repeat(auto-fill, minmax(23.6rem, 1fr));
    grid-auto-rows: 20.2rem;
  }

  .integration-block {
    background: var(--background-color-primary);
    border: 0.1rem solid var(--border-color-primary);
    border-radius: 0.4rem;
    padding-top: 4.8rem;
    font-size: 1.3rem;
    display: flex;
    flex-direction: column;
    justify-content: flex-end;
  }

  .integration-block-content {
    background: var(--neutral-color);
    border-top: 0.1rem solid var(--border-color-primary);
    border-bottom-left-radius: 0.4rem;
    border-bottom-right-radius: 0.4rem;
    display: flex;
    flex-direction: column;
    align-items: center;
    padding-bottom: 1.4rem;
  }

  .integration-block-content .integration-logo-wrapper {
    height: 8rem;
    width: 8rem;
    display: flex;
    align-items: center;
    justify-content: center;
    background: var(--neutral-color);
    border: 0.1rem solid var(--border-color-primary);
    border-radius: 5rem;
    margin-top: -4rem;
  }

  .integration-block-content .integration-logo {
    height: 4rem;
    width: 4rem;
  }

  .integration-block-content .integration-name {
    font-family: var(--font-bold);
    font-size: 1.4rem;
    margin-top: 1.6rem;
  }

  .integration-block-content .integration-category {
    color: var(--text-color-secondary);
    margin-top: 0.2rem;
    margin-bottom: 2.2rem;
  }

  /* ==== Integrations Details Styles ==== */
  .integration-details-wrapper {
    width: 100%;
    max-width: 128rem;
    display: grid;
    grid-gap: 2.4rem;
    grid-template-columns: repeat(12, 1fr);
    grid-template-areas: "integration-desc integration-block";
  }

  .integration-details-container {
    grid-area: integration-desc;
    grid-column: 1 / span 9;
    padding-bottom: 5.6rem;
  }

  .integration-details-block {
    background: var(--background-color-primary);
    border: 0.1rem solid var(--border-color-primary);
    background: var(--neutral-color);
    border-radius: 0.4rem;
    font-size: 1.3rem;
    margin-bottom: 2.4rem;
  }

  .integration-details-block.for-screenshots {
    /*grid-area: integration-shots;*/
    /*grid-column: 1 / span 9;*/
  }

  .integration-details-wrapper .integration-block-container {
    grid-area: integration-block;
    grid-column: 10 / span 3;
    width: 100%;
    overflow-y: unset;
  }

  .integration-details-wrapper .integration-block-wrapper {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: flex-start;
    width: 100%;
    padding: 0;
    position: sticky;
    top: 0;
  }

  .integration-details-wrapper .integration-block {
    width: 100%;
  }

  .integration-details-wrapper .integration-terms-links {
    margin-top: 1.2rem;
    font-size: 1.3rem;
  }

  .integration-details-header {
    display: flex;
    align-items: center;
    background: var(--background-color-primary);
    border-bottom: 0.1rem solid var(--border-color-primary);
    border-top-left-radius: 0.4rem;
    border-top-right-radius: 0.4rem;
    height: 4.8rem;
    padding: 0 2.4rem;
  }

  .integration-details-header .header-text {
    font-size: 1.3rem;
    font-family: var(--font-bold);
    display: flex;
    align-items: center;
    padding: 0.2rem 1.2rem;
    border-radius: 5rem;
    border: 0.1rem solid var(--border-color-primary);
    background-color: var(--background-color-primary);
  }

  .integration-details-body {
    border-bottom-left-radius: 0.4rem;
    border-bottom-right-radius: 0.4rem;
    padding: 2.4rem;
  }

  .integration-details-body .integration-details-heading {
    font-family: var(--font-bold);
  }

  .integration-details-body .integration-details-heading:not(:last-child) {
    margin-bottom: 0.8rem;
  }

  .integration-details-body .integration-details-list {
    margin-left: 3.2rem;
    list-style: disc;
    list-style-position: outside;
  }

  .integration-details-body .integration-details-list-item {
    margin-bottom: 0.8rem;
  }

  .integration-details-body .integration-details-paragraph {
    line-height: 2.2rem;
  }

  .integration-details-body .integration-details-list:not(:last-child),
  .integration-details-body .integration-details-paragraph:not(:last-child) {
    margin-bottom: 2.4rem;
  }

  .integration-details-body .integration-screenshot {
    border-radius: 0.4rem;
    border: 0.1rem solid var(--border-color-primary);
    width: 100%;
  }

  .integration-details-body .integration-screenshot:not(:last-child) {
    margin-bottom: 2.4rem;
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
    display: flex;
    align-items: center;
    justify-content: space-between;
    height: 4rem;
    border-bottom: 0.1rem solid var(--border-color-primary);
  }

  .settings-block.payment-right
    .settings-block-body
    .order-summary-row.for-card,
  .settings-block.payment-right
    .settings-block-body
    .account-details-row:last-of-type {
    margin-bottom: 1.6rem;
    border-bottom: none;
  }

  .settings-block.payment-right .settings-block-body .account-details-column {
    display: flex;
    align-items: center;
  }

  .settings-block.payment-right
    .settings-block-body
    .account-details-column
    *:last-child {
    margin-left: 0.4rem;
  }

  .settings-block.payment-right
    .settings-block-body
    .settings-input-group
    + .order-summary-row.for-card {
    margin-bottom: 0;
    height: auto;
    padding-top: 1rem;
  }

  .settings-block.payment-right
    .settings-block-body
    .order-summary-row.for-card
    + .input-sub-group {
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

  .settings-block.payment-right
    .settings-block-body
    .subscription-action:not(:last-child) {
    margin-bottom: 1rem;
  }

  .settings-block .settings-block-body .settings-addition-link {
    display: flex;
    font-size: 1.3rem;
  }

  .settings-block .settings-block-body .payment-action-link {
    margin-top: 0.8rem;
    display: flex;
    font-size: 1.3rem;
  }

  .settings-block .settings-block-body .settings-group {
    width: 100%;
    display: flex;
  }

  .settings-block.payment-left .settings-block-body .settings-group {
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

  .settings-block .settings-block-body .body-content.right {
    padding-left: 3.2rem;
    padding-right: 0;
    width: 50%;
  }

  .settings-block .settings-block-body .settings-subs-wrapper {
    display: flex;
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
    font-family: var(--font-bold);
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
    display: flex;
    margin-top: 1.2rem;
  }

  .settings-block .settings-block-body .settings-payment-method-actions .button,
  .settings-block .settings-block-body .settings-subs-body-actions .button {
    margin-right: 0.8rem;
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
    display: flex;
    align-items: center;
    margin-left: 2rem;
  }

  .settings-block .settings-block-body .checkbox-group-wrapper .checkbox-group {
    margin: 0.6rem 1rem 1rem 0;
  }

  .settings-block
    .settings-block-body
    .custom-date-block
    .input-text.static-left {
    width: 12rem;
    min-width: 12rem;
  }

  .settings-block .settings-block-body .input-text.static-left.time-input {
    width: 8.6rem;
    min-width: 8.6rem;
  }

  .settings-block .settings-block-body .custom-date-block .static-input-group {
    margin-right: 1rem;
  }

  .settings-block .settings-block-body .settings-company-logo-wrapper {
    width: 8rem;
    height: 8rem;
    background-position: center center;
    background-size: cover;
    background-repeat: no-repeat;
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

  .settings-block .settings-block-body .input-text#settings-payment-card-cvc,
  .settings-block .settings-block-body .input-text#settings-re-enter-password {
    border-left-color: transparent;
    z-index: 1;
    background: transparent;
  }

  .settings-block .settings-block-body .input-text#settings-payment-zip,
  .settings-block .settings-block-body .input-text#settings-payment-address,
  .settings-block .settings-block-body .input-text#settings-org-address,
  .settings-block .settings-block-body .input-text#settings-org-city {
    border-top-color: transparent;
  }

  .settings-block .settings-block-body .input-text#settings-payment-city,
  .settings-block .settings-block-body .input-text#settings-payment-state,
  .settings-block .settings-block-body .input-text#settings-org-state {
    border-top-color: transparent;
    border-left-color: transparent;
  }

  .settings-block
    .settings-block-body
    .single-line
    .input-text#settings-payment-city {
    width: 50%;
  }

  .settings-block
    .settings-block-body
    .single-line
    .input-text#settings-payment-zip,
  .settings-block
    .settings-block-body
    .single-line
    .input-text#settings-payment-state {
    width: 25%;
  }

  .settings-block
    .settings-block-body
    .input-text#settings-payment-card-info:focus,
  .settings-block
    .settings-block-body
    .input-text#settings-payment-card-cvc:focus,
  .settings-block .settings-block-body .input-text#settings-payment-zip:focus,
  .settings-block .settings-block-body .input-text#settings-payment-city:focus,
  .settings-block .settings-block-body .input-text#settings-payment-state:focus,
  .settings-block
    .settings-block-body
    .input-text#settings-payment-address:focus,
  .settings-block .settings-block-body .input-text#settings-org-city:focus,
  .settings-block .settings-block-body .input-text#settings-org-state:focus,
  .settings-block .settings-block-body .input-text#settings-org-address:focus,
  .settings-block
    .settings-block-body
    .input-text#settings-update-password:focus,
  .settings-block
    .settings-block-body
    .input-text#settings-re-enter-password:focus {
    border-color: var(--border-color-hover);
    box-shadow: none;
    outline: none;
  }

  .settings-block .settings-block-body .input-icon-group {
    position: relative;
    display: flex;
    background: var(--neutral-color);
  }

  .settings-block
    .settings-block-body
    .input-icon-group
    .payment-icons-wrapper {
    position: absolute;
    top: 1rem;
    right: 1rem;
    display: flex;
    align-items: center;
  }

  .settings-block
    .settings-block-body
    .input-icon-group
    .payment-icons-wrapper.cvc {
    top: 0.4rem;
    right: 1rem;
  }

  .settings-block .settings-block-body .payment-icons-wrapper .payment-icon {
    margin-left: 0.4rem;
  }

  .settings-block
    .settings-block-body
    .payment-icons-wrapper
    .payment-icon
    img {
    height: 1.6rem;
  }

  .settings-block .settings-block-body .payment-card-type-icon {
    height: 1.8rem;
  }

  .settings-block
    .settings-block-body
    .payment-icons-wrapper.cvc
    .payment-icon
    img {
    height: 2.5rem;
  }

  .settings-block .settings-block-body .coupon-input-wrapper {
    display: flex;
    align-items: center;
  }

  .settings-block .settings-block-body .coupon-input-wrapper .button {
    height: 3.2rem;
    margin-left: 1rem;
  }

  .settings-block .settings-block-body .email-account-wrapper {
    display: flex;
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
    justify-content: flex-start;
  }

  .settings-block .settings-block-body .email-account-button-icon {
    width: 1.2rem;
    margin-left: 32%;
    margin-right: 1.6rem;
  }

  .settings-block .settings-block-body .settings-textbox-wrapper {
    position: relative;
    display: flex;
  }

  .settings-block .settings-block-body .settings-textbox-wrapper.with-actions {
    margin-bottom: 7.4rem;
  }

  .settings-block
    .settings-block-body
    .settings-textbox-wrapper
    .input-textarea {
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
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 1.2rem 2rem;
    width: 100%;
  }

  .settings-block
    .settings-block-body
    .settings-textbox-actions
    .select-option {
    width: 10rem;
  }

  .settings-block .settings-block-body.for-notifications .checkbox-group {
    margin-top: 0;
    margin-bottom: 1.6rem;
    align-items: unset;
  }

  .settings-block .settings-block-body.for-notifications .checkbox-label {
    margin-top: -0.24rem;
  }

  .settings-block
    .settings-block-body.for-notifications
    .checkbox-label.for-campaign-notifications {
    margin-top: -1.24rem;
  }

  .settings-block .settings-block-body.for-notifications .offset {
    padding-left: 2rem;
    margin-top: -1rem;
  }

  .settings-block
    .settings-block-body.for-notifications
    .input-sub-group.offset {
    margin-bottom: 1.6rem;
  }

  .settings-block
    .settings-block-body.for-notifications
    .input-sub-group.for-campaign-notifications {
    margin-bottom: 2.8rem;
  }

  .settings-block
    .settings-block-body.for-notifications
    .campaign-notification-channel {
    width: 12rem;
  }

  .settings-block .settings-block-body.for-notifications .inline .single-line {
    margin-bottom: 1rem;
  }

  .settings-block .toggle-block.for-office-hours {
    margin-left: auto;
    margin-right: 2.5rem;
  }

  .settings-block
    .settings-block-body.for-notifications
    .single-line.office-hours {
    margin-bottom: 1.6rem;
    justify-content: unset;
  }

  .settings-block
    .settings-block-body.for-notifications
    .single-line.office-hours
    .delete-entry {
    margin-left: 0.8rem;
  }

  .settings-block .settings-block-body.for-notifications .add-office-hours {
    margin-top: -1rem;
  }

  .settings-block
    .settings-block-body.for-notifications
    .campaign-notification-time {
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

  .delete-contacts-search-wrapper {
    padding: 2.4rem;
    font-size: 1.3rem;
    border-bottom: 0.1rem solid var(--border-color-primary);
  }

  .delete-contacts-search-wrapper .single-line {
    justify-content: unset;
  }

  .delete-contacts-search-wrapper .input-text {
    width: 40%;
    margin-right: 1rem;
  }

  .delete-contacts-search-wrapper .button {
    height: 3.3rem;
  }
`;
