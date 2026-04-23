import css from "styled-jsx/css";

export default css.global`
  /*
* Prefixed by https://autoprefixer.github.io
* PostCSS: v8.3.6,
* Autoprefixer: v10.3.1
* Browsers: last 4 version
*/

  /*Rules Page Styles*/
  .dashboard-body {
    -webkit-box-orient: vertical;
    -webkit-box-direction: normal;
    -ms-flex-direction: column;
    flex-direction: column;
  }

  .rule-block-wrapper-lg {
    /* background-color: #ffffff; */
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
    margin: 0.3rem 0.3rem 0.3rem 0;
  }

  .rule-builder * {
    font-family: "Atlas", sans-serif;
  }

  i,
  .fa,
  .fas,
  .fa-solid {
    font-family: "Font Awesome 5 Free" !important;
  }

  .rules-block-wrapper {
    max-width: 1240px;
  }

  .rule-block {
    min-width: 100%;
    margin-bottom: 1.4rem;
  }

  .rule-block .rule-block-head {
    font-size: 1.3rem;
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
  }

  .rule-block .rule-block-head .rule-details {
    width: 72%;
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
  }

  .rule-block.sm .rule-block-head .rule-details {
    width: 68%;
  }

  .rule-block .rule-block-head .rule-details .rule-name {
    display: inline-block;
    width: auto;
    max-width: 60%;
    white-space: nowrap;
    overflow: hidden;
    -o-text-overflow: ellipsis;
    text-overflow: ellipsis;
    margin-right: 0.4rem;
  }

  .rule-block.sm .rule-block-head .rule-details .rule-name {
    max-width: 54%;
  }

  .rule-block .rule-block-footer {
    background-color: var(--background-color-dark);
    color: var(--neutral-color);
    border-radius: 0.6rem;
    padding: 1.2rem 1.6rem;
  }

  .rule-block .rule-block-footer .rule-snippet-wrapper {
    width: 64%;
  }

  .rule-block.sm .rule-block-footer .rule-snippet-wrapper {
    width: 76%;
  }

  .rule-block .rule-block-footer .rule-snippet-wrapper .rule-snippet {
    width: 100%;
    white-space: nowrap;
    overflow: hidden;
    -o-text-overflow: ellipsis;
    text-overflow: ellipsis;
    display: inline-block;
    font-size: 1.3rem;
  }

  .rule-block .rule-block-footer .toggle-block,
  .rule-block.sm .rule-block-footer .toggle-block {
    margin-right: 2.5rem;
  }

  .rule-block .rule-block-footer .button.is-link {
    color: #f3f3f5;
    background: #495461;
    border-color: transparent;
    height: auto;
    border-radius: 3px;
  }

  .rule-block .rule-block-footer .button.is-link:hover {
    background: #515e6d;
  }

  .rule-block .rule-block-footer .button.is-outlined {
    color: #f3f3f5;
    background: transparent;
    border: 0.2rem solid #495461;
  }

  .rule-block .rule-block-footer .button.is-outlined:hover {
    color: #f3f3f5;
    border-color: #515e6d;
  }

  /* ==== Disabled Item Block Styles ==== */
  .rule-block.disabled .rule-block-head {
    color: var(--text-color-secondary);
  }

  .rule-block.disabled .rule-snippet-wrapper .rule-snippet {
    color: var(--text-color-secondary);
  }

  .rule-block.disabled .button[disabled] {
    cursor: default;
  }

  .rule-block.disabled .button[disabled]:hover {
    color: var(--text-color-primary);
    border-color: var(--border-color-button);
  }

  .rule-block.disabled .button.is-link[disabled]:hover {
    color: var(--neutral-color);
    border-color: transparent;
  }

  .node-block .rule-builder-wrapper .button.filter:not(.clone-btn) {
    margin-bottom: 1rem;
  }

  .rule-builder-wrapper {
    padding: 2.4rem 6rem 30rem 6rem;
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
    max-width: 1240px;
    margin: 0 auto;
    overflow-y: auto;
  }

  .rule-builder-wrapper.has-existing-rule {
    background: var(--background-color-primary);
  }

  .rule-builder-wrapper .unlink-template-notification {
    margin: 0 0 2.4rem;
  }

  .rule-builder-wrapper .button:not(.clone-btn) {
    margin-right: 0.8rem;
    border-radius: 6666px;
    height: 3rem;
    background: #f5f5f5;
  }

  .rule-builder-wrapper .rules-add-link {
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

  .rule-builder-wrapper .rules-add-link:hover {
    color: var(--text-color-primary);
  }

  .rule-builder-wrapper .head-node-wrapper {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
  }

  .rule-builder-wrapper .head-node-wrapper .button {
    height: 3rem;
  }

  .rule-builder-wrapper .node-block .button.filter:not(.clone-btn) {
    margin-bottom: 1rem;
  }

  .rule-builder-wrapper .button.plus-btn {
    padding-left: 0;
    padding-right: 0;
    width: 3rem;
  }

  .rule-builder-wrapper .decision-node-wrapper {
    padding: 2.4rem 0 0;
    position: relative;
  }

  .rule-builder-wrapper .decision-node-wrapper .dropdown .button {
    border: 1px solid #000515;
    height: 3rem;
  }

  .rule-builder-wrapper .nested-node-wrapper {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    background: var(--neutral-color);
    border: 0.1rem solid #000515;
    border-radius: 0.6rem;
    padding: 1.6rem;
    -ms-flex-wrap: wrap;
    flex-wrap: wrap;
  }

  .rule-builder-wrapper .nested-node-wrapper .custom-btn-filter {
    height: 30px;
  }

  .rule-builder-wrapper .nested-node-wrapper .button:not(.clone-btn) {
    margin-bottom: 0.8rem;
    height: 3rem;
  }

  .rule-builder-wrapper .action-node-wrapper {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-orient: vertical;
    -webkit-box-direction: normal;
    -ms-flex-direction: column;
    flex-direction: column;
    background: var(--background-color-primary);
    border: 0.1rem solid #000515;
    border-radius: 0.6rem;
    padding: 1.6rem;
  }

  .rule-builder-wrapper .action-node-top {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    align-items: center;
  }

  .rule-builder-wrapper .node-block .action-node-top {
    margin-bottom: 1.6rem;
  }

  .rule-builder-wrapper .action-node-child {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
  }

  .rule-builder-wrapper .action-node-bottom {
    margin-top: 0.8rem;
  }

  .rule-builder-wrapper .input-text.sm-input {
    width: 4rem;
    height: 3rem;
    text-align: center;
    margin-right: 0.8rem;
  }

  .rule-builder-wrapper .input-text.lg-input {
    width: 18rem;
    height: 3rem;
    margin-right: 0.8rem;
  }

  .rule-builder-wrapper .select-option {
    padding-right: 0rem;
    padding-left: 1.4rem;
    height: 3rem;
    margin-right: 0.8rem;
  }

  .rule-builder-wrapper .select-option.sm {
    width: 14rem;
  }

  .rule-builder-wrapper .select-option.lg {
    width: 24rem;
  }

  .rule-builder-wrapper .conversation-content-input {
    margin-bottom: 0;
  }

  .rule-builder-wrapper .rules-tag-wrapper {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
  }

  .rule-builder-wrapper .rules-tag {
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

  .rule-builder-wrapper .rules-tag:hover {
    background: var(--background-color-primary);
    cursor: pointer;
  }

  .rule-builder-wrapper .rules-template-wrapper {
    background: var(--neutral-color);
    border: 0.1rem solid var(--border-color-primary);
    width: auto;
    padding: 1.4rem;
    font-size: 1.3rem;
    border-radius: 0.4rem;
    margin: 1.2rem 0 0;
  }

  .rule-builder-wrapper .campaign-notification-wrapper {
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

  .rule-builder-wrapper .campaign-notification-wrapper .button {
    margin-left: auto;
  }

  .rule-builder-wrapper .template-subject-title {
    font-weight: var(--font-bold);
  }

  .rule-builder-wrapper .template-body {
    margin-top: 1.6rem;
  }

  .rule-builder-wrapper .template-variable {
    font-style: italic;
  }

  .rule-builder-wrapper .email-details-input {
    border: 0px solid transparent;
  }

  .rule-builder-wrapper .decision-node-wrapper .nested-node-wrapper,
  .rule-builder-wrapper .decision-node-wrapper .action-node-wrapper {
    margin-left: 24px;
    margin-top: 24px;
  }

  .rule-builder-wrapper .decision-node-wrapper .decision-node-wrapper {
    margin-left: 24px;
  }

  .decision-node-wrapper .dropdown::after {
    content: "";
    display: block;
    width: 1px;
    background-color: #000;
    position: absolute;
    top: 30px;
    left: 50%;
    height: 24px;
  }

  .action-node-wrapper .dropdown::after,
  .nested-node-wrapper .dropdown::after {
    display: none;
  }

  .decision-node-wrapper.last .dropdown::after {
    display: none;
  }

  /* rule builder added css */

  .rule-builder-wrapper .select-option {
    padding-left: 0 !important;
  }

  .rule-builder .node-block--action {
    flex-wrap: nowrap;
  }

  .rule-builder-wrapper .action-node-child {
    align-items: center;
  }

  .rule-builder .node-header--action {
    min-height: 40px;
    align-items: center;
    align-self: flex-start;
  }

  .rule-builder .node-block--action form:first-of-type {
    width: 100%;
    width: -webkit-fill-available;
  }

  .rule-builder .fr-box.fr-basic.fr-top {
    padding-top: 0;
  }

  .rule-builder .email-details-input-group {
    background-color: #fff;
    border-radius: 8px 8px 0 0;
    border-top: 1px solid #e0e0e0;
    border-left: 1px solid #e0e0e0;
    border-right: 1px solid #e0e0e0;
  }

  .rule-builder .email-details-input-group label.email-to {
    font-weight: var(--font-bold);
    margin-right: 1rem;
    min-width: 50px;
    max-width: 50px;
    display: block;
    background: #f5f5f5;
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    -webkit-box-pack: center;
    -ms-flex-pack: center;
    justify-content: center;
    height: 3rem;
    border-radius: 3px;
  }

  .rule-builder .email-details-wrapper {
    background-color: #ffffff;
    border-top-left-radius: 8px;
    border-top-right-radius: 8px;
    border-top: 1px solid #e0e0e0;
    border-left: 1px solid #e0e0e0;
    border-right: 1px solid #e0e0e0;
  }

  .rule-builder .email-details-input-group,
  .rule-builder .sms-details-input-group {
    display: flex;
    margin-left: 10px;
    border-bottom: 1px solid #e0e0e0;
    margin-right: 10px;
    padding: 8px 0;
    border-left: 0px solid #e0e0e0;
    border-right: 0px solid #e0e0e0;
    border-top: 0;
  }

  .rule-builder span.fr-placeholder {
    padding-left: 10px !important;
    padding-top: 10px !important;
  }

  .rule-builder .fr-box.fr-basic.fr-top .fr-wrapper {
    border: 0 !important;
    border-top-left-radius: 0.8rem;
    border-top-right-radius: 0.8rem;
  }

  .rule-builder .input-group.email-input .fr-box.fr-basic .fr-wrapper {
    border: 0 !important;
  }

  .rule-builder .fr-box.fr-basic.fr-top {
    padding-bottom: 0px;
  }

  .rule-builder .input-group.sms-input .xter-parts-wrapper {
    position: sticky;
    bottom: 0;
    right: 0;
    background: var(--neutral-color);
    z-index: 7;
    margin: 0;
    padding: 0 2.4rem 0 1.6rem;
    width: fit-content;
    margin-left: auto;
    display: flex;
  }

  .rule-builder p.parts-wrapper {
    padding-left: 8px;
  }

  .rule-builder .level.textarea-actions {
    border-bottom-left-radius: 0.8rem;
    border-bottom-right-radius: 0.8rem;
    padding: 1.2rem 2rem 1.2rem;
    background-color: #fff;
    width: 100%;
    position: relative;
    z-index: 998;
    border-left: 1px solid #e0e0e0;
    border-right: 1px solid #e0e0e0;
    border-bottom: 1px solid #e0e0e0;
  }

  .rule-builder .options-icon-wrapper {
    height: 3.1rem;
    width: 3.1rem;
    border-radius: 0.4rem;
    display: flex;
    align-items: center;
    justify-content: center;
    transition: all 140ms ease-in-out 0s;
  }

  .rule-builder .options-icon-wrapper:hover {
    background: var(--background-color-primary);
  }

  .rule-builder .input-group.email-input .error-text,
  .rule-builder .input-group.sms-input .error-text {
    position: sticky;
    width: 100%;
    bottom: 0;
    padding: 1rem 2rem !important;
    background: #fff0f0;
  }

  .rule-builder .input-group.sms-input {
    border-left: 1px solid #e0e0e0;
    border-right: 1px solid #e0e0e0;
    border-top: 1px solid #e0e0e0;
    background: #fff;
    border-top-left-radius: 0.8rem;
    border-top-right-radius: 0.8rem;
  }

  .rule-builder .email-details-wrapper ~ .input-group.sms-input {
    border-radius: 0 !important;
    border-top: 1px !important;
  }

  .rule-builder .input-group.email-input {
    border-left: 1px solid #e0e0e0;
    border-right: 1px solid #e0e0e0;
    background-color: #ffffff;
  }

  .rule-builder-wrapper .input-text.sm-input {
    height: 3rem;
  }

  .rule-builder-wrapper .input-group .select-option {
    height: 3rem;
  }

  .rule-builder-wrapper .select-option div div:nth-child(2) div:nth-child(2) {
    padding: 3px !important;
  }

  .rule-builder .fr-box.fr-basic.fr-bottom {
    width: 100% !important;
  }

  .rule-builder .additional-recipient-options {
    margin-left: auto;
    font-weight: var(--font-bold);
  }

  .rule-builder .additional-recipient-option {
    margin-left: 1rem;
    color: var(--text-color-secondary);
    min-width: 45px;
    display: inline-flex;
    height: 3rem;
    justify-content: center;
    align-items: center;
    cursor: pointer;
    border-radius: 3px;
  }

  .rule-builder .additional-recipient-option:hover {
    background: #f5f5f5;
    text-decoration: none;
  }

  .fr-element.fr-view {
    min-height: 50px !important;
    padding: 10px !important;
    padding-bottom: 52px !important;
  }

  .email-details-group .fr-element.fr-view {
    padding: 0px !important;
  }

  .dropdown-menu.merge-variables.is-opened .dropdown-menu .dropdown-menu-body {
    max-height: 21px;
  }

  .rule-builder .dropdown-menu.merge-variables .dropdown-item:not(.inline):last-child {
    padding: 1rem 1.4rem;
  }

  .rule-builder .node-block {
    display: block;
  }

  .node-block form input[type="checkbox"] ~ label.checkbox-label {
    margin: 0 8px;
  }

  .node-block form input[type="checkbox"] {
    margin-left: 8px;
  }

  .rule-builder label.email-cc {
    background-color: #f5f5f5;
    font-weight: var(--font-bold);
    margin-right: 1rem;
    min-width: 50px;
    background: #f5f5f5;
    max-width: 50px;
    display: block;
    display: flex;
    align-items: center;
    justify-content: center;
    height: 3rem;
    border-radius: 3px;
  }

  .rule-builder-wrapper,
  .table-wrapper {
    overflow: visible !important;
  }

  .rule-builder .relay-modal-body.form-body {
    max-height: unset !important;
    padding: 0 !important;
    overflow: visible !important;
  }

  .rule-builder .email-details-wrapper .fr-element.fr-view.fr-element-scroll-visible {
    min-height: 50px !important;
  }

  .rule-builder .node-header--if {
    width: 100%;
  }

  .expression-builder .filter__remove,
  .rule-builder .filter__remove {
    position: relative;
    visibility: visible;
    transform: translate(16px, -4px);
  }

  .expression-builder .button:not(.is-small) {
    height: 3rem;
  }

  .rule-builder .if-button:hover {
    width: auto;
  }

  .rule-builder .rule-node__children {
    min-width: 8.7rem;
    padding: 0 3rem;
    width: 870px;
    z-index: 333;
  }

  .node-button i {
    margin-left: 0.4rem;
  }

  .fr-toolbar.fr-desktop.fr-bottom.fr-basic.fr-sticky-off,
  .fr-toolbar.fr-desktop.fr-bottom.fr-basic.fr-sticky-on {
    position: absolute !important;
    bottom: -6px;
    width: 100%;
    left: 0;
    border-radius: 0;
    border-left: 0;
    border-right: 0;
    z-index: 997;
    background-color: #fff;
  }

  .fr-modal .fr-command.fr-btn,
  .fr-popup .fr-command.fr-btn,
  .fr-toolbar .fr-command.fr-btn:last-child {
    display: none;
  }

  .filter-container {
    margin-bottom: 0.8rem;
  }

  .expression-builder .filter-edit__component {
    height: auto;
  }

  .expression-builder .attribute-selector__resource,
  .rule-builder .attribute-selector__resource {
    text-transform: capitalize;
    font-weight: 800;
    color: #000;
    font-size: 1.25rem;
  }

  .rule-node__children .node-block {
    position: relative;
  }

  .rule-node__children .node-block:not(:last-child)::before {
    content: "";
    width: 1px;
    position: absolute;
    background: black;
    top: 100%;
    left: 15px;
  }

  .rule-node__children
    div:not(.node-block):not(:last-child):not(.button):not(.node-header):not(.filter__attribute-value):not(.attribute-selector__attribute) {
    position: relative;
  }

  .rule-node__children
    div:not(.node-block):not(:last-child):not(.button):not(.node-header):not(.filter__attribute-value):not(.attribute-selector__attribute)::before {
    background: #000000;
    width: 1px;
    position: absolute;
    height: 100%;
    content: "";
    top: 30px;
    left: 15px;
  }

  .node-block.node-block--action:last-child:before {
    display: none;
  }

  .rule-node__children .node-block:first-child::after {
    background: #000000;
    width: 1px;
    position: absolute;
    height: 25px;
    content: "";
    top: -25px;
    left: 15px;
  }

  .rule-builder .rule-node__children .node-block--if:first-child:not(:last-child)::before {
    background: #ffffff;
    content: "";
    height: calc(100% + 50px);
    width: 1px;
    top: -25px;
    left: 15px;
    position: absolute;
    z-index: 0;
    border-top: 25px solid black;
    border-bottom: 25px solid black;
  }

  .rule-builder .node-block:before,
  .rule-builder .node-header--connected::before {
    border-left: 0px solid #000515 !important;
  }

  .node-block--action div::after,
  .node-block--action div::before,
  .node-block--if div::before,
  .node-block--if::after {
    display: none;
  }

  .expression-builder .popover__inner,
  .rule-builder .popover__inner {
    position: fixed !important;
  }

  .node-block.node-block--action {
    background: #f5f5f5;
  }

  .expression-builder .filter,
  .rule-builder .filter {
    z-index: 1;
  }
`;
