import css from "styled-jsx/css";

export default css.global`
  /*
* Prefixed by https://autoprefixer.github.io
* PostCSS: v8.3.6,
* Autoprefixer: v10.3.1
* Browsers: last 4 version
*/

  /* ==== Form Section Body Styles ==== */
  input,
  select,
  textarea {
    font-weight: var(--font-regular);
  }

  .form-link:link,
  .form-link:visited {
    color: var(--primary-color);
    -webkit-transition: color 140ms ease-in-out 0s;
    -o-transition: color 140ms ease-in-out 0s;
    transition: color 140ms ease-in-out 0s;
  }

  .form-link.is-danger:link,
  .form-link.is-danger:visited {
    color: var(--accent-color-two);
  }

  .form-link:hover,
  .form-link:active,
  .form-link.is-danger:hover,
  .form-link.is-danger:active {
    color: var(--link-color-hover);
  }

  .form-link.addition {
    font-size: 1.3rem;
    font-weight: var(--font-bold);
    padding-top: 8px;
    display: block;
  }

  .form-body .input-group {
    margin-bottom: 2.9rem;
    width: 100%;
    position: relative;
    text-align: left;
  }

  .form-body .input-half-container {
    width: 100%;
    position: relative;
  }

  .form-body .input-half-container .input-group {
    width: 50%;
  }

  .form-body .input-group.nested {
    padding-left: 16px;
    margin-bottom: 4rem;
  }

  .input-group .search-icon-input {
    width: 24px;
    position: absolute;
    right: 20px;
    top: 50%;
    transform: translateY(-50%);
  }

  .form-body .input-group.disabled p,
.form-body .input-group.disabled span:not(.tagged),
/* .form-body .input-group.disabled label, */
.form-body .input-group.disabled div,
.form-body .input-group.disabled .input-sub-group,
.form-body .input-group.disabled .input-label:not(.header),
.input-group.disabled .checkbox-label,
.form-body .input-group.disabled .input-info-text {
    opacity: 0.8;
    cursor: not-allowed;
  }

  .input-group.disabled .input-label:not(.header),
  .input-group.disabled .left-text:not(header),
  .form-body .input-group.disabled .input-info-text {
    opacity: 0.5 !important;
  }

  .form-body .input-group .input-info {
    font-size: 1.2rem;
    margin-top: 1rem;
    display: block;
  }

  .form-body .input-group.underlined {
    border-bottom: 1px solid var(--border-color-primary);
  }

  .form-body .input-btn-container .button {
    min-width: 30%;
  }

  .input-group .input-sub-group {
    margin: 2rem 0 1.2rem;
    width: 100%;
  }

  .input-group .input-sub-group.top-sp-sm {
    margin: 1rem 0 1.2rem;
  }

  .input-group .input-sub-group.halfed {
    margin-top: 1rem;
  }

  .input-group .input-sub-group.offset {
    padding-left: 2.7rem;
  }

  .form-body .dual-line {
    display: grid;
    grid-gap: 0px 16px;
    grid-template-columns: 1fr 1fr;
    align-items: flex-start;
  }

  .form-body .dual-line .input-group input {
    border: 1px solid var(--border-color-primary) !important;
    border-radius: 4px !important;
  }

  .form-body .dual-line .input-group:nth-child(2) {
    align-self: flex-start !important;
  }

  .form-body .dual-line .input-group input:focus {
    border: 2px solid #000515 !important;
  }

  .form-body .dual-line .input-group input.is-danger {
    border: 1px solid #f14668 !important;
  }

  .form-body .dual-line .input-group input.is-danger:focus {
    border-width: 2px;
  }

  .form-body .input-group.reset input {
    border: 1px solid var(--border-color-primary) !important;
    border-radius: 4px;
  }

  .form-body .input-group.reset input:focus {
    border: 2px solid #000515 !important;
  }

  .form-body .input-group.reset input:focus {
    border: 1px solid #f14668 !important;
  }

  .form-body .input-group.reset input.is-danger {
    border: 1px solid #f14668 !important;
  }

  .form-body .input-group.reset input.is-danger:focus {
    border: 2px solid #f14668 !important;
  }

  .input-section-toggle {
    margin: 2.4rem 0;
  }

  .input-group .toggle.disabled {
    opacity: 0.4;
  }

  .input-group .input-sub-group.is-top {
    margin-top: 0;
  }

  .input-group .input-sub-group.sm-top {
    margin-top: 0.6rem;
  }

  .input-group .input-sub-group-child {
    margin-bottom: 2rem;
  }

  .input-group .input-sub-group-child .static-input-text {
    border: 0.1rem solid var(--border-color-primary);
    border-radius: 0.4rem;
    padding: 0.8rem 1.6rem;
    background: #f3f3f5;
    display: block;
  }

  .input-group .input-sub-group-child:last-of-type {
    margin-bottom: 0.5rem;
  }

  .input-group .input-sub-group .radio-input-item input[type="radio"] {
    visibility: hidden;
    position: absolute;
    left: -5000px;
  }

  .input-group .input-sub-group-flexed {
    display: -webkit-inline-box;
    display: -ms-inline-flexbox;
    display: inline-flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    -ms-flex-wrap: wrap;
    flex-wrap: wrap;
  }

  .input-group .input-sub-group-flexed .radio-input-item:not(:last-child) {
    margin-right: 1rem;
  }

  .input-group .input-sub-group .radio-input-item label {
    display: -webkit-inline-box;
    display: -ms-inline-flexbox;
    display: inline-flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    border: 0.1rem solid var(--border-color-primary);
    border-radius: 0.4rem;
    height: 3.4rem;
    cursor: pointer;
    -webkit-transition: all 0.3s linear;
    -o-transition: all 0.3s linear;
    transition: all 0.3s linear;
  }

  .input-group .input-sub-group .radio-input-item input[type="radio"]:checked + label {
    border-color: var(--text-color-primary);
    background: var(--background-color-primary);
  }

  .input-group .input-sub-group .radio-input-item input[type="radio"]:disabled + label {
    opacity: 0.5;
    cursor: not-allowed;
  }

  .input-group .input-sub-group .radio-input-item label .radio-inner-label {
    padding: 0 1rem;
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

  .input-group .input-sub-group .radio-input-item label .radio-logo {
    padding: 0 0 0 1rem;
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

  .input-group .input-sub-group .radio-input-item label img {
    width: 2.4rem;
  }

  .input-group .input-info-text {
    line-height: 1.8;
    padding-bottom: 1.6rem;
    width: 80%;
  }

  .input-group .input-desc-text {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    margin-top: 0.6rem;
  }

  .input-group .input-disc-tag {
    font-size: 1.1rem;
    padding: 0.2rem 0.8rem;
    border: 0.1rem solid var(--border-color-button);
    border-radius: 5rem;
    background-color: var(--background-color-primary);
    margin-left: 1rem;
    white-space: nowrap;
  }

  .input-group .input-disc-tag.no-margin {
    margin-left: 0rem;
    display: inline-block;
  }

  .input-group .input-desc-text.non-flex {
    display: block;
    margin-top: 0.6rem;
    font-size: 1.2rem;
  }

  .has-spinner,
  .has-icon {
    position: relative;
  }

  .has-spinner .input-text,
  .has-icon .input-text {
    padding-right: 3.2rem !important;
  }

  .has-spinner .lds-ring {
    position: absolute;
    right: 1.6rem;
    top: 0.9rem;
    width: 12px;
    height: 12px;
    margin-left: 0.2rem;
  }

  .has-spinner.inline .lds-ring {
    position: relative;
    width: 18px;
    height: 18px;
    margin-left: 0;
    margin-right: 0.4rem;
    top: unset;
    right: unset;
  }

  .has-spinner .lds-ring div {
    width: 13px;
    height: 13px;
    margin: 3px;
  }

  .has-icon .input-icon-alt {
    position: absolute;
    right: 0.7rem;
    top: 0.7rem;
    width: 2rem;
    height: 2rem;
    font-size: 1.4rem;
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    -webkit-box-pack: center;
    -ms-flex-pack: center;
    justify-content: center;
    color: var(--text-color-primary);
    cursor: pointer;
  }

  .custom-fields-wrapper {
    position: relative;
    padding: 1.2rem;
    border: 0.1rem solid var(--border-color-primary);
    border-radius: 0.4rem;
    background-color: var(--background-color-primary);
  }

  .custom-fields-wrapper .input-group .for-search-pattern div:nth-child(3) {
    width: 288px;
    height: 4rem;
  }

  .custom-fields-wrapper .input-group:nth-child(2) {
    margin-bottom: 0;
  }

  .custom-fields-wrapper .input-group .for-search-pattern .h-2 {
    width: 16px;
  }

  .custom-fields-wrapper div.delete-entry {
    position: absolute;
    top: 1rem;
    right: 1rem;
    min-width: 2.2rem;
    min-height: 2.2rem;
    width: 2.2rem;
    height: 2.2rem;
    background-position: center center;
  }

  .custom-fields-wrapper .input-group {
    margin-bottom: 2.4rem;
  }

  .custom-fields-wrapper .input-group:last-child {
    margin-bottom: 0;
  }

  .custom-fields-wrapper .input-sub-group {
    margin-top: 0;
  }

  .customer-card {
    border: 0.1rem solid var(--border-color-primary);
    background: var(--neutral-color);
    -webkit-transition: all 140ms ease-in-out 0s;
    -o-transition: all 140ms ease-in-out 0s;
    transition: all 140ms ease-in-out 0s;
    border-radius: 0.4rem;
    padding: 1rem 2rem;
    height: auto;
    min-height: 7.4rem;
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -ms-flex-negative: 0;
    flex-shrink: 0;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    margin-bottom: 2rem;
    width: 100%;
    position: relative;
    cursor: default;
  }

  .customer-card:hover {
    background: var(--background-color-primary);
  }

  .customer-avatar {
    margin-right: 1.6rem;
    height: 3rem;
    width: 3rem;
  }

  .customer-avatar {
    margin-right: 1.6rem;
    height: 4.8rem;
    width: 4.8rem;
    border-radius: 5rem;
    font-size: 1.8rem;
    line-height: 1.8rem;
  }

  .customer-details {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-orient: vertical;
    -webkit-box-direction: normal;
    -ms-flex-direction: column;
    flex-direction: column;
  }

  .customer-title {
    font-size: 1.3rem;
    font-weight: var(--font-bold);
    width: 32rem;
    max-width: 40rem;
    white-space: nowrap;
    overflow: hidden;
    -o-text-overflow: ellipsis;
    text-overflow: ellipsis;
  }

  .relay-modal .relay-modal-body .customer-card .checkbox-group,
  .slideout.profile-details .customer-card .checkbox-group {
    margin: 0.6rem 0 0;
  }

  .customer-info {
    font-size: 1.3rem;
    margin-top: 0.2rem;
    margin-right: 0;
    color: var(--text-color-secondary);
    width: 30rem;
    max-width: 38rem;
    white-space: nowrap;
    overflow: hidden;
    -o-text-overflow: ellipsis;
    text-overflow: ellipsis;
    line-height: 2;
  }

  .customer-card div.delete-entry {
    position: absolute;
    top: 1rem;
    right: 1rem;
    min-width: 2.2rem;
    min-height: 2.2rem;
    width: 2.2rem;
    height: 2.2rem;
    background-position: center center;
  }

  .customer-card .delete-entry {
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

  .customer-card:hover .delete-entry {
    display: block;
  }

  /*Label Styles*/
  .input-group .input-label {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    margin-bottom: 0.8rem;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    position: relative;
    font-weight: var(--font-bold);
  }

  .input-group .input-label-no-bold {
    font-weight: var(--font-regular);
  }

  .input-group .input-label-no-bold.m-top {
    margin-top: 8px;
    display: block;
  }

  .input-group.disabled .input-label-no-bold.m-top,
  .input-group.disabled .slideout-nested-text {
    opacity: 0.5;
  }

  .input-group .input-label.has-sub {
    margin-bottom: 1rem;
  }

  .input-group .custom-br {
    display: block;
  }

  .input-group .label-text-tag {
    position: absolute;
    right: 0;
    top: 50%;
    -webkit-transform: translateY(-50%);
    -ms-transform: translateY(-50%);
    transform: translateY(-50%);
    font-size: 1.1rem;
    padding: 0.2rem 1rem;
    border: 0.1rem solid #d87218;
    background-color: #f6e9de;
    color: #000515;
    font-weight: var(--font-bold);
    border-radius: 5rem;
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
  }

  .input-group .close-btn {
    display: block;
    margin-left: 1rem;
    min-width: 2rem;
    min-height: 2rem;
    width: 2rem;
    height: 2rem;
    background: url("/images/cancel.svg") no-repeat center;
    background-size: contain;
    margin-right: -0.2rem;
    cursor: pointer;
    /* filter: invert(42%) sepia(7%) saturate(423%) hue-rotate(173deg)
    brightness(90%) contrast(87%); */
    -webkit-transition: -webkit-filter 140ms ease-in-out 0s;
    transition: -webkit-filter 140ms ease-in-out 0s;
    -o-transition: filter 140ms ease-in-out 0s;
    transition: filter 140ms ease-in-out 0s;
    transition: filter 140ms ease-in-out 0s, -webkit-filter 140ms ease-in-out 0s;
  }

  .input-group .close-btn.smaller {
    min-width: 1.7rem;
    min-height: 1.7rem;
    width: 1.7rem;
    height: 1.7rem;
  }

  .input-group .label-text-flexed {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    -webkit-box-pack: justify;
    -ms-flex-pack: justify;
    justify-content: space-between;
    width: 100%;
  }

  .input-group a.label-text-link {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    color: #f3f3f5;
    font-size: 1.1rem;
    font-weight: var(--font-regular);
  }

  .input-group .input-label.section-label {
    padding: 0.2rem 1.2rem;
    background: var(--background-color-primary);
    border: 0.1rem solid var(--border-color-primary);
    border-radius: 5rem;
    display: -webkit-inline-box;
    display: -ms-inline-flexbox;
    display: inline-flex;
  }

  .input-group .input-label.disabled {
    display: block;
  }

  .input-group .input-label .required {
    color: var(--text-color-secondary);
  }

  .input-group .input-label + .input-sub-group {
    margin-top: 0;
  }

  .input-group .input-label .label-text {
    font-weight: var(--font-bold);
    margin-right: 0.6rem;
    font-size: 1.3rem;
  }

  .input-group .input-label .label-text-description {
    display: block;
    max-width: 95%;
    font-weight: var(--font-regular);
    font-size: 1.1rem;
    color: #666;
  }

  .dark-mode .input-group .input-label .label-text {
    color: #fff;
  }

  .input-group .input-label .label-text-flex {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    margin-top: 0.3rem;
  }

  .input-group .input-label .label-text-flex .tooltip-group {
    margin-left: 0.8rem;
    -webkit-transform: translateY(-0.3rem);
    -ms-transform: translateY(-0.3rem);
    transform: translateY(-0.3rem);
  }

  /*Tooltip Styles*/
  .tooltip-wrapper {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
  }

  .tooltip-label {
    margin-right: 0.4rem;
  }

  .tooltip-group {
    position: relative;
    display: -webkit-box;
    display: -ms-flexbox;
    display: inline-flex;
  }

  .tooltip-group .tooltip-icon:hover {
    cursor: pointer;
  }

  .tooltip-group .tooltip-content {
    display: none;
  }

  .tooltip-group .tooltip-content-ext {
    position: absolute;
    left: -0.6rem;
    top: 2rem;
    z-index: 100;
    width: 1rem;
    height: 1rem;
    margin-right: auto;
    margin-left: auto;
    border-left: 0.1rem solid var(--border-color-button);
    border-top: 0.1rem solid var(--border-color-button);
    background: var(--background-color-primary);
    -webkit-transform: rotate(-45deg);
    -ms-transform: rotate(-45deg);
    transform: rotate(-45deg);
  }

  .tooltip-group.is-up .tooltip-content-ext {
    top: 4rem;
  }

  .tooltip-group.is-left .tooltip-content-ext {
    top: 4rem;
    left: 50%;
    right: -50%;
    -webkit-transform: rotate(135deg);
    -ms-transform: rotate(135deg);
    transform: rotate(135deg);
  }

  .tooltip-group.is-down .tooltip-content-ext {
    top: -0.5rem;
    left: 50%;
    right: 50%;
    -webkit-transform: rotate(45deg);
    -ms-transform: rotate(45deg);
    transform: rotate(45deg);
  }

  .tooltip-group.is-down.is-short .tooltip-content-ext {
    left: -2rem;
  }

  .tooltip-group:hover .tooltip-content {
    position: absolute;
    top: -1.4rem;
    left: 3rem;
    visibility: visible;
    opacity: 1;
    display: block;
    text-align: left;
    border: 0.1rem solid var(--border-color-button);
    background: var(--background-color-primary);
    border-radius: 0.2rem;
    color: var(--text-color-primary);
    font-weight: var(--font-regular);
    width: 25rem;
    padding: 1.5rem;
    z-index: 100;
    -webkit-box-shadow: 1px 1px 3px 1px rgba(158, 158, 179, 0.09);
    box-shadow: 1px 1px 3px 1px rgba(158, 158, 179, 0.09);
  }

  .tooltip-group.centered:hover .tooltip-content {
    top: 3rem;
    left: 50%;
    -webkit-transform: translateX(-50%);
    -ms-transform: translateX(-50%);
    transform: translateX(-50%);
  }

  .tooltip-group.centered.slim .tooltip-content {
    width: 18rem;
  }

  .tooltip-group.centered {
    margin-right: 0 !important;
    margin-left: 0.8rem !important;
  }

  .tooltip-group.centered .tooltip-content-ext {
    top: -0.3rem;
    left: 50%;
    -webkit-transform: rotate(45deg) translateX(-50%);
    -ms-transform: rotate(45deg) translateX(-50%);
    transform: rotate(45deg) translateX(-50%);
  }

  .tooltip-group.is-short:hover .tooltip-content {
    width: 22rem;
  }

  .tooltip-group.is-up:hover .tooltip-content {
    top: -3.4rem;
  }

  .tooltip-group.is-left:hover .tooltip-content {
    top: -3.4rem;
    left: unset;
    right: 3rem;
  }

  .tooltip-group.is-down:hover .tooltip-content {
    top: 3.4rem;
    left: -14.3rem;
    white-space: normal;
    text-align: left;
  }

  .tooltip-group.is-down.is-short:hover .tooltip-content {
    left: -3.3rem;
  }

  .has-tooltip {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
  }

  .has-tooltip .tooltip-group {
    margin-left: 0.8rem;
  }

  /*Input Types Styles*/
  .input-group .single-line {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: start;
    -ms-flex-align: start;
    align-items: flex-start;
    -webkit-box-pack: justify;
    -ms-flex-pack: justify;
    justify-content: space-between;
  }

  .input-label.single-line {
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    -webkit-box-pack: justify;
    -ms-flex-pack: justify;
    justify-content: space-between;
  }

  .input-label.single-line .right-text,
  .input-group .single-line .right-text {
    margin-left: auto;
  }

  .single-line .single-line-child {
    width: 48%;
  }

  .single-line .single-line-child:nth-child(1) {
    margin-right: 0.8rem;
  }

  .single-line .single-line-child:nth-child(2) {
    margin-left: 0.8rem;
  }

  .single-line.trio .single-line-child {
    width: 32%;
  }

  .single-line.trio .single-line-child:nth-child(1) {
    margin-right: 0.8rem;
  }

  .single-line.trio .single-line-child:nth-child(2) {
    margin-left: 0.8rem;
    margin-right: 0.8rem;
  }

  .single-line.trio .single-line-child:nth-child(3) {
    margin-left: 0.8rem;
  }

  .single-line.recurring-frequency-group .input-text {
    width: 16%;
    text-align: center;
    margin-right: 0.8rem;
  }

  .single-line-child.item-name {
    width: 68%;
  }

  .single-line-child.item-amount {
    width: 28%;
  }

  .single-line .delete-entry {
    -ms-flex-item-align: end;
    align-self: flex-end;
    margin-bottom: 0.6rem;
    margin-left: 0.8rem;
  }

  .input-group .select-option {
    width: 100%;
    height: 4rem;
    /* padding-left: 1rem; */
    color: var(--text-color-primary);
    -webkit-appearance: none;
    -moz-appearance: none;
    border-color: var(--border-color-primary);
    border-radius: 0.4rem;
    -webkit-transition: border-color 140ms ease-in-out 0s;
    -o-transition: border-color 140ms ease-in-out 0s;
    transition: border-color 140ms ease-in-out 0s;
    font-family: "Atlas", sans-serif;
    font-size: 1.3rem;
    background: #fff;
    text-align: left;
  }

  .input-group .select-option.is-danger {
    border-color: #f14668;
  }

  .dark-mode .input-group .select-option {
    background: #1b2127 !important;
    border-color: #32363c !important;
    color: #fff;
  }

  .dark-mode a {
    color: #fff;
  }

  .dark-mode a.is-green {
    color: #6ece9d;
  }

  .input-group .range-wrapper {
    width: 100%;
  }

  .input-group .input-range {
    -webkit-appearance: none;
    -moz-appearance: none;
    appearance: none;
    width: 100%;
    height: 0.4rem;
    background: var(--border-color-primary);
    outline: none;
  }

  .input-group .input-range::-webkit-slider-thumb {
    -webkit-appearance: none;
    appearance: none;
    width: 1.6rem;
    height: 1.6rem;
    border: 0.1rem solid var(--primary-color);
    border-radius: 5rem;
    background: var(--neutral-color);
    cursor: pointer;
  }

  .input-group .input-range::-moz-range-thumb {
    width: 1.6rem;
    height: 1.6rem;
    border: 0.1rem solid var(--primary-color);
    border-radius: 5rem;
    background: var(--neutral-color);
    cursor: pointer;
  }

  .input-group .input-text {
    width: 100%;
    height: 4rem;
    color: var(--text-color-primary);
    -webkit-appearance: none;
    -moz-appearance: textfield;
    padding: 0 1rem;
    border: 0.1rem solid var(--border-color-primary);
    border-radius: 0.4rem;
    -webkit-transition: border-color 140ms ease-in-out 0s;
    -o-transition: border-color 140ms ease-in-out 0s;
    transition: border-color 140ms ease-in-out 0s;
    font-family: "Atlas", sans-serif;
    font-size: 1.3rem;
    background: #fff;
  }

  .input-group .input-text.is-danger {
    width: 100%;
    height: 4rem;
    border-color: #f14668 !important;
  }

  .input-group .input-text[disabled],
  .input-group .input-textarea[disabled] {
    background: none;
  }

  .input-group .input-text[disabled]:hover,
  .input-group .input-textarea[disabled]:hover {
    border-color: var(--border-color-primary);
    cursor: default;
  }

  .input-text.inline-input {
    font-size: 1.3rem;
    text-align: center;
    width: 4rem;
    height: 1.8rem;
    border-color: transparent;
    padding-left: 0.4rem;
    padding-right: 0.4rem;
    margin-right: 0.4rem;
    background: transparent;
    border: none;
    border-bottom: 0.1rem dashed var(--border-color-primary);
    border-radius: 0;
  }

  .input-text.inline-input:focus,
  .input-text.inline-input:active,
  .input-group .input-text.inline-input:focus,
  .input-group .input-text.inline-input:active {
    border-color: transparent;
    border-bottom-color: var(--border-color-hover);
    outline: none;
    background: transparent;
  }

  .input-group .verification-input {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
  }

  .input-group-dual {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: start;
    -ms-flex-align: start;
    align-items: flex-start;
    width: 100%;
  }

  .input-group.stretch {
    -webkit-box-flex: 1;
    -ms-flex: 1;
    flex: 1;
  }

  .input-group.stretch:not(:last-child) {
    margin-right: 1.6rem;
  }

  .input-group .verification-input .mid-line {
    height: 0.2rem;
    -ms-flex-negative: 0;
    flex-shrink: 0;
    width: 1rem;
    margin: 0 0.8rem;
    background-color: var(--border-color-primary);
  }

  .input-group .verification-input .input-text {
    height: 5.6rem;
    font-size: 2.4rem;
    width: 6.1rem;
    text-align: center;
  }

  .input-group .verification-input .input-text:not(:last-child) {
    border-radius: 0;
    border-right: 0;
  }

  .input-group .verification-input .input-text:last-child {
    border-top-left-radius: 0;
    border-bottom-left-radius: 0;
  }

  .input-group .verification-input .input-text:first-child {
    border-radius: 0.4rem 0 0 0.4rem;
  }

  .input-group .verification-input .input-text:focus {
    border: 2px solid #000515;
  }

  .input-group .checkbox:hover {
    cursor: default;
  }

  .input-group .input-textarea {
    width: 100%;
    height: 7.2rem;
    color: var(--text-color-primary);
    -webkit-appearance: none;
    -moz-appearance: none;
    padding: 1rem;
    border: 0.1rem solid var(--border-color-primary);
    border-radius: 0.4rem;
    -webkit-transition: border-color 140ms ease-in-out 0s;
    -o-transition: border-color 140ms ease-in-out 0s;
    transition: border-color 140ms ease-in-out 0s;
  }

  .input-group .input-textarea.is-danger {
    border-color: #f14668;
  }

  .input-group .input-textarea.is-danger:focus {
    border: 2px solid #f14668;
  }

  .input-group .input-text::-webkit-input-placeholder .input-group .input-textarea::-webkit-input-placeholder {
    color: var(--text-color-secondary);
  }

  .input-group .input-text::-moz-placeholder .input-group .input-textarea::-moz-placeholder {
    color: var(--text-color-secondary);
  }

  .input-group .input-text:-ms-input-placeholder .input-group .input-textarea:-ms-input-placeholder {
    color: var(--text-color-secondary);
  }

  .input-group .input-text::-ms-input-placeholder .input-group .input-textarea::-ms-input-placeholder {
    color: var(--text-color-secondary);
  }

  .input-group .input-text::placeholder .input-group .input-textarea::placeholder {
    color: var(--text-color-secondary);
  }

  .input-group .select-option:focus,
  .input-group .input-text:focus {
    border: 2px solid var(--background-color-dark);
    background: var(--neutral-color);
    -webkit-box-shadow: none;
    box-shadow: none;
    outline: none;
    border-right-width: 2px !important;
    border-left-width: 2px !important;
  }

  .input-group .select-option.is-danger:focus,
  .input-group .input-text.is-danger:focus {
    border: 2px solid #f14668;
  }

  .input-group .input-textarea:focus {
    border: 2px solid var(--background-color-dark);
    -webkit-box-shadow: none;
    box-shadow: none;
    outline: none;
  }

  .input.search-field {
    -webkit-box-shadow: none;
    box-shadow: none;
    background-color: var(--neutral-color);
    border-color: var(--border-color-primary);
    border-radius: 0.2rem;
    font-size: 1.3rem;
    height: 3.4rem;
    border-radius: 0.6rem;
    padding: 0.2rem 1rem 0.4rem 3.2rem !important;
    -webkit-transition: background-color 140ms ease-in-out 0s, border-color 140ms ease-in-out 0s;
    -o-transition: background-color 140ms ease-in-out 0s, border-color 140ms ease-in-out 0s;
    transition: background-color 140ms ease-in-out 0s, border-color 140ms ease-in-out 0s;
  }

  .input.search-field::-webkit-input-placeholder {
    color: #999;
  }

  .input.search-field::-moz-placeholder {
    color: #999;
  }

  .input.search-field:-ms-input-placeholder {
    color: #999;
  }

  .input.search-field::-ms-input-placeholder {
    color: #999;
  }

  .input.search-field::placeholder {
    color: #999;
  }

  .search-icon {
    top: 0.3rem !important;
    margin-left: 0.5em;
    color: #62676dd4 !important;
    font-size: 1.2rem !important;
  }

  .input.search-field:focus,
  .input.search-field:active {
    border: 2px solid var(--background-color-dark);
    -webkit-box-shadow: none;
    box-shadow: none;
    background-color: var(--neutral-color) !important;
  }

  .input-group .is-dashed,
  .input-group + .input-variant-btn .is-dashed {
    height: 3.4rem;
    width: 100%;
    border-radius: 77799px;
    font-weight: var(--font-bold);
    font-size: 1.1rem;
    color: #000515;
    border: 1px solid #ddd;
  }

  .input-group .is-dashed:hover,
  .input-group + .input-variant-btn .is-dashed:focus .input-group .is-dashed:focus,
  .input-group + .input-variant-btn .is-dashed:hover {
    border-color: #000515;
    color: var(--text-color-primary);
    -webkit-box-shadow: none;
    box-shadow: none;
  }

  .input-group .static-input-group {
    display: flex;
    -ms-flex-wrap: wrap;
    flex-wrap: wrap;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: flex-start;
  }

  .input-group .static-input-group.full-width {
    width: 100%;
  }

  .input-group .static-input-group.small {
    -ms-flex-wrap: nowrap;
    flex-wrap: nowrap;
  }

  .single-line-child .static-input-group {
    -ms-flex-wrap: nowrap;
    flex-wrap: nowrap;
  }

  .input-group .static-input-group.slide-down,
  .input-group .input-sub-group.slide-down {
    margin-top: 1rem;
    margin-bottom: 0;
  }

  .input-group .static-input-group .static-input-text {
    margin-left: 1rem;
  }

  .input-group .static-content {
    height: 4rem;
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    min-width: 4rem;
    -webkit-box-pack: center;
    -ms-flex-pack: center;
    justify-content: center;
    padding: 0 1rem;
    color: var(--text-color-primary);
    background: var(--background-color-primary);
    border: 0.1rem solid var(--border-color-primary);
    -webkit-transition: border-color 140ms ease-in-out 0s;
    -o-transition: border-color 140ms ease-in-out 0s;
    transition: border-color 140ms ease-in-out 0s;
  }

  .input-group .static-content.input-text {
    height: 3.4rem;
    width: 4rem;
  }

  .input-group .static-content.left {
    border-right-color: transparent;
    border-top-left-radius: 0.4rem;
    border-bottom-left-radius: 0.4rem;
  }

  .input-group .static-content.right {
    border-left-color: transparent;
    border-top-right-radius: 0.4rem;
    border-bottom-right-radius: 0.4rem;
  }

  .input-group .input-text.static-left,
  .input-group .select-option.static-left {
    min-width: 15rem;
    width: auto;
    -webkit-box-flex: 1;
    -ms-flex-positive: 1;
    flex-grow: 1;
    border-top-left-radius: 0;
    border-bottom-left-radius: 0;
    border-left-width: 0.5px;
  }

  .input-group .static-input-group.small .input-text.static-left,
  .input-group .static-input-group.small .input-text.static-right {
    min-width: 7rem;
    max-width: 14rem;
  }

  .input-group .input-text.static-right,
  .input-group .select-option.static-right {
    width: 5rem;
    text-align: center;
    border-right-width: 0.5px;
    border-top-right-radius: 0;
    border-bottom-right-radius: 0;
  }

  .input-group .static-input-group.full-width .input-text {
    width: 70%;
    text-align: left;
  }

  .input-group .static-input-group.full-width .static-content {
    width: 30%;
  }

  .input-group .static-input-group.full-width .select-option.content-right {
    width: 30%;
    background: #f5f5f5;
    border-bottom-left-radius: 0;
    border-top-left-radius: 0;
  }

  .single-line-child .input-text.static-right {
    width: 100%;
  }

  .input-group .counter-input-group {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
  }

  .input-group .counter-input-group .counter-action {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    -webkit-box-pack: center;
    -ms-flex-pack: center;
    justify-content: center;
    border: 0.1rem solid var(--border-color-button);
    background: var(--neutral-color);
    border-radius: 50%;
    height: 3.4rem;
    width: 3.4rem;
    -webkit-transition: all 140ms ease-in-out 0s;
    -o-transition: all 140ms ease-in-out 0s;
    transition: all 140ms ease-in-out 0s;
  }

  .input-group .counter-input-group .counter-action:hover {
    background: var(--background-color-grey);
    border-color: var(--text-color-primary);
    cursor: pointer;
  }

  .input-group .counter-input-group .counter-input {
    margin: 0 0.8rem;
    text-align: center;
    -webkit-box-flex: 1;
    -ms-flex: 1;
    flex: 1;
  }

  .input-group .file-label {
    width: 100%;
    color: var(--text-color-primary);
  }

  .input-group .file-label .file-cta {
    background-color: var(--background-color-primary);
    color: var(--text-color-primary);
    border-top-right-radius: 0.4rem;
    border-bottom-right-radius: 0.4rem;
  }

  .input-group .file-label .file-cta,
  .input-group .file-label .file-name {
    border-color: var(--border-color-primary);
    height: 3.4rem;
  }

  .input-group .file-label .file-name {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    color: var(--text-color-secondary);
    border-top-left-radius: 0.4rem;
    border-bottom-left-radius: 0.4rem;
  }

  .input-group .file-label:active .file-cta,
  .input-group .file-label:active .file-name {
    border-color: var(--border-color-hover);
  }

  .input-group .checkbox-group {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    margin-top: 0.6rem;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
  }

  .input-group .checkbox-group.multiline {
    margin-top: 0;
    margin-bottom: 1.2rem;
  }

  .input-group .checkbox-group .checkbox-label {
    margin-left: 0.6rem;
    margin-top: 0rem;
    cursor: pointer;
  }

  .input-group .checkbox-group .input-text {
    margin-left: 0.7rem;
    width: 50%;
  }

  .input-group .checkbox-group .checkbox-label.disabled,
  .input-group .radio-button-group .radio-button-label.disabled {
    cursor: default;
  }

  .input-group .radio-button-group {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -ms-flex-wrap: wrap;
    flex-wrap: wrap;
    line-height: 1.7;
  }

  .input-group .radio-button-group .radio-button,
  .input-group .radio-button-group .check-button {
    margin-right: 0.7rem;
  }

  .input-group .radio-button-group .radio-button-label,
  .input-group .radio-button-group .check-button-label {
    margin-top: -1px;
    cursor: pointer;
  }

  .input-group .radio-button-group .radio-button-wrapper {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    margin-top: 0.5rem;
  }

  .input-group .radio-button-group .radio-button-wrapper:not(:last-of-type) {
    margin-right: 1.2rem;
  }

  .input-group .radio-button-group.y-axis {
    -webkit-box-orient: vertical;
    -webkit-box-direction: normal;
    -ms-flex-direction: column;
    flex-direction: column;
    margin-top: 0.9rem;
  }

  .input-group .radio-button-group.y-axis .radio-button-wrapper .input-text {
    width: 50%;
  }

  .input-group .radio-button-group.y-axis .radio-button-wrapper:not(:first-of-type) {
    margin-top: 2rem;
  }

  .input-group .for-search-pattern {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    justify-content: space-between;
  }

  .input-group .for-search-pattern.is-stacked {
    -webkit-box-orient: vertical;
    -webkit-box-direction: normal;
    -ms-flex-direction: column;
    flex-direction: column;
  }

  .input-group .for-search-pattern .select-option {
    border-top-right-radius: 0;
    border-bottom-right-radius: 0;
    width: 60%;
  }

  .input-group .for-search-pattern.sm .select-option {
    width: 32%;
  }

  .input-group .for-search-pattern.is-stacked .select-option {
    width: 100%;
    border-radius: 0.4rem;
    margin-bottom: 0.8rem;
  }

  .input-group .for-search-pattern .select-option > div {
    min-width: unset;
    border-top-right-radius: 0;
    border-bottom-right-radius: 0;
  }

  .input-group .for-search-pattern .input-text {
    /* border-top-left-radius: 0;
  border-bottom-left-radius: 0;
  border-left-color: transparent; */
    width: 100%;
  }

  .input-group .for-search-pattern div:nth-child(3) {
    width: 61%;
  }

  .slideout.profile-details .input-group .for-search-pattern div:nth-child(3) {
    width: 100%;
  }

  .input-group .for-search-pattern .input-text-wrapper {
    width: 60%;
  }
  /* 
.input-group .for-search-pattern.sm .input-text-wrapper {
  width: 60%;
} */

  .input-group .for-search-pattern.sm div:nth-child(3) {
    width: 237px;
  }

  .input-group .for-search-pattern.is-stacked .input-text {
    width: 100%;
    border-radius: 0.4rem;
    border-left-color: var(--border-color-primary);
  }

  .input-group .for-search-pattern.is-stacked .input-text-wrapper {
    width: 100%;
  }

  .input-group .for-search-pattern .input-text:active,
  .input-group .for-search-pattern .input-text:focus {
    border: 2px solid #000515;
  }

  /*Input Error State Styles*/
  .input-group .input-text.has-error,
  .input-group .input-text.has-error:focus,
  .input-group .input-text.has-error:active,
  .input-group .input-textarea.has-error,
  .input-group .input-textarea.has-error:focus,
  .input-group .input-textarea.has-error:active,
  .input-group .select-option.has-error,
  .input-group .select-option.has-error:focus,
  .input-group .select-option.has-error:active {
    border-color: var(--accent-color-two);
  }

  .input-group .error-text,
  .error-text {
    margin-top: 0.4rem;
    color: var(--accent-color-two);
    font-size: 1.3rem;
    width: 100%;
  }

  .input-group .input-text.has-warning,
  .input-group .input-text.has-warning:focus,
  .input-group .input-text.has-warning:active,
  .input-group .input-textarea.has-warning,
  .input-group .input-textarea.has-warning:focus,
  .input-group .input-textarea.has-warning:active,
  .input-group .select-option.has-warning,
  .input-group .select-option.has-warning:focus,
  .input-group .select-option.has-warning:active {
    border-color: #dc9c47;
  }

  .input-group .warning-text {
    margin-top: 0.4rem;
    color: #dc9c47;
    font-size: 1.3rem;
  }

  .input-group .feedback-text {
    font-size: 1.3rem;
    margin-top: 0.4rem;
    display: inline-block;
  }

  .error-toast {
    color: var(--accent-color-two);
    background: #ffeded;
    padding: 1.2rem;
    border-radius: 0.4rem;
    margin-bottom: 0.8rem;
    width: 100%;
  }

  /*Form Input Section Tabs Styles*/
  .input-group .radio-tab-group {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    margin-bottom: 2rem;
  }

  .input-group .radio-tab-group .radio-tab {
    display: none;
  }

  .input-group .radio-tab-group .radio-tab-label {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-flex: 1;
    -ms-flex-positive: 1;
    flex-grow: 1;
    -webkit-box-pack: center;
    -ms-flex-pack: center;
    justify-content: center;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    cursor: pointer;
    height: 3.4rem;
    font-size: 1.3rem;
    background: var(--neutral-color);
    border: 0.1rem solid var(--border-color-button);
    border-left-width: 0;
    -webkit-transition: background-color 140ms ease-in-out 0s, border-color 140ms ease-in-out 0s;
    -o-transition: background-color 140ms ease-in-out 0s, border-color 140ms ease-in-out 0s;
    transition: background-color 140ms ease-in-out 0s, border-color 140ms ease-in-out 0s;
  }

  .radio-tab-group.double .radio-tab-label {
    width: 50%;
  }

  .input-group .radio-tab-group .radio-tab-label:first-of-type {
    border-left-width: 0.1rem;
  }

  .input-group .radio-tab-group .radio-tab:checked + .radio-tab-label {
    border-color: transparent;
    background: var(--text-color-primary);
    color: var(--neutral-color);
  }

  /*Radio select Styles*/
  .input-group .radio-select-group {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -ms-flex-wrap: wrap;
    flex-wrap: wrap;
    -webkit-box-pack: justify;
    -ms-flex-pack: justify;
    justify-content: space-between;
  }

  .input-group .radio-select-group .static-input-group {
    -ms-flex-wrap: nowrap;
    flex-wrap: nowrap;
  }

  .input-group .radio-select-group .static-input-group .input-text {
    padding-left: 1rem;
    padding-right: 1rem;
    text-align: center;
    border-right-width: 0;
  }

  .input-group .radio-select-group .radio-select {
    display: none;
  }

  .input-group .radio-select-group .radio-select-label {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    width: -webkit-fit-content;
    width: fit-content;
    width: -moz-fit-content;
    font-size: 1.3rem;
    -webkit-box-pack: center;
    -ms-flex-pack: center;
    justify-content: center;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    padding: 0 0.8rem;
    cursor: pointer;
    height: 3.4rem;
    background: var(--background-color-primary);
    border: 0.1rem solid var(--border-color-button);
    -webkit-transition: border-color 140ms ease-in-out 0s, color 140ms ease-in-out 0s;
    -o-transition: border-color 140ms ease-in-out 0s, color 140ms ease-in-out 0s;
    transition: border-color 140ms ease-in-out 0s, color 140ms ease-in-out 0s;
  }

  .input-group .radio-select-group .radio-select:checked + .radio-select-label {
    border-color: var(--border-color-hover);
    color: var(--primary-color);
  }

  .input-group .radio-select-group .radio-select:checked + .static-input-group .radio-select-label {
    border-color: var(--border-color-hover);
    color: var(--primary-color);
  }

  .input-group .radio-select-group .radio-select:checked + .static-input-group .input-text {
    border-color: var(--border-color-hover);
  }

  /*Radio Color Select Styles*/
  .input-group .radio-color-group {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
  }

  .input-group .radio-color-group .radio-color {
    display: none;
  }

  .input-group .radio-color-group .radio-color-label {
    height: 2rem;
    width: 2rem;
    border-radius: 0.2rem;
    margin-right: 1rem;
    -webkit-transition: color 140ms ease-in-out 0s;
    -o-transition: color 140ms ease-in-out 0s;
    transition: color 140ms ease-in-out 0s;
  }

  .input-group .radio-color-group .radio-color:checked + .radio-color-label::before {
    display: inline-block;
    font-style: normal;
    font-variant: normal;
    text-rendering: auto;
    -webkit-font-smoothing: antialiased;
  }

  .input-group .radio-color-group .radio-color:checked + .radio-color-label::after {
    font-family: "Font Awesome 5 Free";
    content: "\f0c8";
    font-weight: 900;
    font-size: 1.38rem;
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-pack: center;
    -ms-flex-pack: center;
    justify-content: center;
    color: var(--neutral-color);
  }

  .input-group .radio-color-group .radio-color-label[for="theme-color-one"] {
    background-color: var(--theme-color-one);
  }

  .input-group .radio-color-group .radio-color-label[for="theme-color-two"] {
    background-color: var(--theme-color-two);
  }

  .input-group .radio-color-group .radio-color-label[for="theme-color-three"] {
    background-color: var(--theme-color-three);
  }

  .input-group .radio-color-group .radio-color-label[for="theme-color-four"] {
    background-color: var(--theme-color-four);
  }

  .input-group .radio-color-group .radio-color-label[for="theme-color-five"] {
    background-color: var(--theme-color-five);
  }

  .input-group .radio-color-group .radio-color-label[for="theme-color-six"] {
    background-color: var(--theme-color-six);
  }

  .input-group .radio-color-group .radio-color-label[for="theme-color-seven"] {
    background-color: var(--theme-color-seven);
  }

  .input-group .radio-color-group .radio-color-label[for="theme-color-eight"] {
    background-color: var(--theme-color-eight);
  }

  .input-group .radio-color-group .radio-color-label[for="theme-color-nine"] {
    background-color: var(--theme-color-nine);
  }

  .input-group .radio-color-group .radio-color-label[for="theme-color-ten"] {
    background-color: var(--theme-color-ten);
  }

  /*Amount Block Styles*/
  .input-group .amount-block {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-pack: justify;
    -ms-flex-pack: justify;
    justify-content: space-between;
    width: 100%;
    -ms-flex-wrap: wrap;
    flex-wrap: wrap;
  }

  .amount-block .amount-entry {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    width: 48%;
  }

  .amount-block .amount-entry {
    margin: 0.5rem 0;
  }

  .amount-block .amount-entry .static-input-group.small .input-text.static-left {
    min-width: 8rem;
    width: 8rem;
  }

  .amount-block .amount-entry.first .static-input-group.small {
    width: 100%;
  }

  .amount-block .amount-entry.first .static-input-group.small .input-text.static-left {
    width: auto;
    -webkit-box-flex: 1;
    -ms-flex-positive: 1;
    flex-grow: 1;
    max-width: unset;
  }

  .amount-block .amount-entry.addition .static-input-group.small .input-text.static-left {
    max-width: 70%;
    width: auto;
    max-width: unset;
  }

  .input-group .designation-block,
  .input-group .additional-fee-block {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-pack: justify;
    -ms-flex-pack: justify;
    justify-content: space-between;
    width: 100%;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    margin: 0.5rem 0;
  }

  .input-group.item-input .input-sub-group:first-of-type {
    margin-top: 0;
  }

  .input-group .item-input-block {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-pack: space-evenly;
    -ms-flex-pack: space-evenly;
    justify-content: space-evenly;
    width: 100%;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    margin-bottom: 0.8rem;
  }

  .input-group .item-input-block .for-item-name {
    width: -webkit-fill-available;
    width: -moz-available;
    width: fill-available;
  }

  .input-group .item-input-block .for-quantity {
    width: 5.6rem;
    margin-left: 1.6rem;
    text-align: right;
  }

  .input-group .item-input-block .for-amount {
    width: 12.6rem;
    margin-left: 1.6rem;
  }

  .input-group .item-input-block .for-amount-input {
    text-align: right;
  }

  .input-group .variables-input-block {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-pack: justify;
    -ms-flex-pack: justify;
    justify-content: space-between;
    width: 100%;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    margin-bottom: 0.8rem;
  }

  .input-group.item-input .input-sub-group-child {
    width: calc(100% - 3rem);
  }

  .input-group.item-input .input-sub-group-child.single-line .right-text {
    margin-left: auto;
  }

  .input-group .designation-entry {
    width: 40%;
  }

  .input-group .designation-desc {
    width: 50%;
  }

  .input-group .additional-fee-block .input-text {
    width: 93%;
  }

  .input-group .invoice-reminder-msg {
    width: calc(100% - 3rem);
  }

  .delete-entry {
    margin-left: auto;
    min-width: 2.2rem;
    min-height: 2.2rem;
    width: 2.2rem;
    height: 2.2rem;
    background: url(/images/delete.svg) no-repeat center;
    -webkit-filter: invert(42%) sepia(7%) saturate(423%) hue-rotate(173deg) brightness(90%) contrast(87%);
    filter: invert(42%) sepia(7%) saturate(423%) hue-rotate(173deg) brightness(90%) contrast(87%);
    -webkit-transition: -webkit-filter 140ms ease-in-out 0s;
    transition: -webkit-filter 140ms ease-in-out 0s;
    -o-transition: filter 140ms ease-in-out 0s;
    transition: filter 140ms ease-in-out 0s;
    transition: filter 140ms ease-in-out 0s, -webkit-filter 140ms ease-in-out 0s;
  }

  .designation-block .delete-entry {
    margin-left: 0;
  }

  .input-group .item-input-block .delete-entry,
  .input-group .recurring-frequency-group .delete-entry {
    margin-left: 0.8rem;
  }

  .delete-entry:hover {
    -webkit-filter: unset;
    filter: unset;
    cursor: pointer;
  }

  /*Modify Slide-down Styles*/
  .input-slide-down {
    border: 0.1rem solid var(--border-color-primary);
    border-radius: 0.4rem;
    padding-bottom: 1.6rem;
    margin-bottom: 3rem;
  }

  .input-slide-down.disabled {
    opacity: 0.6;
  }

  .input-slide-down .slide-down-header {
    border-bottom: 0.1rem solid var(--border-color-primary);
    border-top-left-radius: 0.4rem;
    border-top-right-radius: 0.4rem;
    background: var(--background-color-primary);
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    padding: 1.6rem;
    -webkit-box-pack: justify;
    -ms-flex-pack: justify;
    justify-content: space-between;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
  }

  .input-slide-down .slide-down-header .toggle-block {
    padding: 0 2.58rem 0 0;
    margin: 0;
  }

  .input-slide-down .slide-down-header .slide-down-header-text {
    font-size: 1.3rem;
    padding: 0.2rem 1rem;
    border: 0.1rem solid var(--border-color-primary);
    background: var(--background-color-primary);
    border-radius: 50px;
  }

  .input-slide-down .slide-down-body {
    padding: 1.6rem 1.6rem 0;
  }

  .input-slide-down .slide-down-body .select-option {
    margin-bottom: 1.4rem;
  }

  .input-slide-down .slide-down-body .input-group {
    margin-bottom: 1.4rem;
  }

  .input-slide-down .slide-down-body .options-group {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    margin-bottom: 1.4rem;
  }

  .input-slide-down .slide-down-body .options-group:last-of-type {
    margin-bottom: 0.6rem;
  }

  .input-slide-down .slide-down-body .options-group .input-text {
    width: 94%;
  }

  .input-slide-down .slide-down-body .options-group .checkbox-group {
    margin-top: 0;
    margin-left: 2rem;
    margin-bottom: 0.2rem;
  }

  .input-slide-down .slide-down-body .editor-actions-group {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    margin-bottom: 0.6rem;
  }

  .input-slide-down .slide-down-body .editor-actions-group .editor-action {
    margin-right: 1rem;
  }

  .input-slide-down .slide-down-body .editor-actions-group .editor-action-icon {
    width: 1.2rem;
  }

  .input-slide-down .slide-down-body .reminder-block .static-input-group {
    margin-bottom: 0.6rem;
  }

  .input-slide-down .slide-down-body .reminder-block .static-input-group .select-option {
    width: 18rem;
    margin-bottom: 0;
    margin-left: 1.2rem;
  }

  .input-slide-down .slide-down-footer {
    margin-top: 1.6rem;
    padding: 0 1.6rem;
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
  }

  .input-slide-down .slide-down-footer .button {
    margin-top: 0;
    -webkit-box-flex: 1;
    -ms-flex-positive: 1;
    flex-grow: 1;
    height: 3.4rem;
  }

  .input-slide-down .slide-down-footer .cancel.button {
    width: 0;
    margin-left: 1.2rem;
    color: var(--text-color-secondary);
  }

  .input-slide-down .slide-down-footer .cancel.button:hover,
  .input-slide-down .slide-down-footer .cancel.button:focus {
    border-color: var(--primary-color);
    color: var(--primary-color);
  }

  .input-slide-down .slide-down-footer .remove.button {
    width: 0;
    margin-left: 1.2rem;
    color: var(--accent-color-two);
    border-color: rgba(235, 87, 87, 0.5);
    border-radius: 66px;
  }

  .input-slide-down .slide-down-footer .remove.button:hover,
  .input-slide-down .slide-down-footer .remove.button:focus {
    border-color: var(--accent-color-two);
  }

  .input-group .availability-time-block {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    margin-bottom: 1rem;
  }

  .input-group .availability-time-block .separator {
    margin: 0 1.2rem;
    width: 1.2rem;
    background: var(--border-color-primary);
  }

  .input-group .availability-time-block .input-text.static-left {
    min-width: 7rem;
    width: 7rem;
    -webkit-box-flex: 0;
    -ms-flex-positive: 0;
    flex-grow: 0;
    border-left-width: 0.5px;
  }

  .team-event.input-group .availability-time-block .input-text.static-left {
    min-width: 8rem;
    width: 8rem;
    -webkit-box-flex: 0;
    -ms-flex-positive: 0;
    flex-grow: 0;
    border-left-width: 0.5px;
  }

  .team-event.input-group .availability-time-block .input-text.static-left.date {
    min-width: 12rem;
    width: 12rem;
  }

  .input-group .availability-time-block .delete-time-block {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-orient: vertical;
    -webkit-box-direction: normal;
    -ms-flex-direction: column;
    flex-direction: column;
    padding: 0.2rem 0.1rem 0.2rem 0.2rem;
    margin-left: 1rem;
    border: 0.1rem solid var(--border-color-button);
    border-radius: 50px;
    background: var(--background-color-primary);
    cursor: pointer;
  }

  .input-group .availability-time-block .delete-time-block img {
    -webkit-transform: rotate(-45deg);
    -ms-transform: rotate(-45deg);
    transform: rotate(-45deg);
    width: 2rem;
  }

  .input-group .availability-time-block .toggle-block {
    margin-left: 2rem;
  }

  .input-group .feature-key-block {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    width: 100%;
  }

  .input-group .feature-key-block .feature-key {
    width: 56%;
    margin-right: 0.8rem;
  }

  .input-group .feature-key-block .feature-key-value {
    width: 32%;
    margin-right: 0.8rem;
  }

  .form-body .input-group .error {
    border-color: var(--accent-color-two) !important;
  }

  .conversation-content-input {
    border: 0.1rem solid var(--border-color-primary);
    background-color: var(--neutral-color);
    border-radius: 0.4rem;
    margin-bottom: 1rem;
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-orient: vertical;
    -webkit-box-direction: normal;
    -ms-flex-direction: column;
    flex-direction: column;
    height: auto;
    z-index: 2;
    -ms-flex-negative: 0;
    flex-shrink: 0;
    -webkit-box-shadow: 0px 3px 6px 1px rgba(94, 107, 123, 0.15);
    box-shadow: 0px 3px 6px 1px rgba(94, 107, 123, 0.15);
  }

  .conversation-content-input.is-dark {
    background-color: var(--background-color-dark);
    border-color: var(--background-color-dark);
  }

  .conversation-content-input.for-max {
    position: absolute;
    bottom: 3.2rem;
    right: 3.2rem;
    margin: 0;
    width: 54rem;
  }

  .conversation-content-input.is-dark .email-details-wrapper {
    border-bottom: 0.1rem solid #3e4a57;
    background: var(--background-color-dark);
    border-top-left-radius: 0.4rem;
    border-top-right-radius: 0.4rem;
    color: var(--neutral-color);
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    font-size: 1.1rem;
  }

  .conversation-content-input .email-details-wrapper {
    border-bottom: 0.1rem solid var(--border-color-primary);
    background: var(--neutral-color);
    border-top-left-radius: 0.6rem;
    border-top-right-radius: 0.6rem;
    color: var(--text-color-primary);
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    font-size: 1.1rem;
  }

  .conversation-content-input .email-details-wrapper .email-details-group {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-orient: vertical;
    -webkit-box-direction: normal;
    -ms-flex-direction: column;
    flex-direction: column;
    width: 100%;
  }

  .conversation-content-input .email-details-wrapper .email-details-input-group {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    padding: 0 !important;
  }

  .email-details-input-group .tag-block,
  .email-details-input-group .tag-block {
    border-radius: 2px;
    color: rgb(51, 51, 51);
    font-size: 85%;
    overflow: hidden;
    padding: 3px 0px 3px 6px;
    text-overflow: ellipsis;
    white-space: nowrap;
    box-sizing: border-box;
    background-color: rgb(230, 230, 230);
    border-color: rgb(230, 230, 230);
    position: relative;
    margin-bottom: 0;
  }

  .email-details-input-group .tag-block .tag-close-icon,
  .sms-details-input-group .tag-block .tag-close-icon {
    display: block;
  }

  span.close-btn-wrapper {
    height: 100%;
    display: flex;
    height: 24px;
    width: 24px;
    justify-content: center;
    align-items: center;
    margin-left: 3px;
  }

  span.close-btn-wrapper:hover {
    background-color: rgb(255, 189, 173);
    color: rgb(222, 53, 11);
    cursor: pointer;
  }

  span.close-btn-wrapper:hover svg path {
    fill: rgb(222, 53, 11);
  }

  .conversation-content-input .email-details-wrapper .email-details-input-group:not(:last-of-type) {
    border-bottom: 1px solid #e0e0e0;
  }

  .conversation-content-input .email-details-wrapper .email-details-input-group {
    margin-left: 2rem;
    width: calc(100% - 4rem);
  }

  .conversation-content-input .email-details-wrapper .email-details-input-group.input-group {
    transform: translateX(-2rem);
  }

  .conversation-content-input .email-details-wrapper .email-details-input-group label {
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

  .conversation-content-input.is-dark .email-details-wrapper .email-details-input {
    border-color: transparent;
    height: 2rem;
    width: 100%;
    background: transparent;
    color: var(--neutral-color);
  }

  .conversation-content-input .email-details-wrapper .email-details-input:active,
  .conversation-content-input .email-details-wrapper .email-details-input:focus {
    -webkit-box-shadow: none;
    box-shadow: none;
    outline: none;
  }

  .conversation-content-input .email-details-wrapper .recipient-tag {
    font-size: 1.1rem;
    color: var(--neutral-color);
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    height: 2rem;
    padding: 0 0.8rem;
    border: 0.1rem solid #495461;
    background: #4d5864;
    font-weight: var(--font-bold);
    border-radius: 5rem;
    margin: 0.4rem 0.6rem 0.4rem 0;
    -webkit-transition: background-color 140ms ease-in-out 0s;
    -o-transition: background-color 140ms ease-in-out 0s;
    transition: background-color 140ms ease-in-out 0s;
  }

  .conversation-content-input .email-details-wrapper .recipient-tag:hover {
    cursor: pointer;
    background: #373c42;
  }

  .conversation-content-input .email-details-wrapper .additional-recipient-options {
    margin-left: auto;
    font-weight: var(--font-bold);
  }

  .conversation-content-input .email-details-wrapper .additional-recipient-option {
    margin-left: 1rem;
    color: var(--text-color-secondary);
    max-width: 45px;
    min-width: 45px;
    display: -webkit-inline-box;
    display: -ms-inline-flexbox;
    display: inline-flex;
    height: 3rem;
    -webkit-box-pack: center;
    -ms-flex-pack: center;
    justify-content: center;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    cursor: pointer;
    border-radius: 3px;
  }

  .conversation-content-input .email-details-wrapper .additional-recipient-option:hover {
    background: #f5f5f5;
    text-decoration: none;
  }

  .conversation-content-input .input-group {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    background-color: transparent;
    margin-bottom: 0;
  }

  .conversation-content-input .input-group.email-input {
    height: 18rem;
    position: relative;
  }

  .conversation-content-input .input-group.email-input .error-text,
  .conversation-content-input .input-group.sms-input .error-text {
    position: sticky;
    width: 100%;
    bottom: 0;
    padding: 1rem 2rem !important;
    background: #fff0f0;
    z-index: 4;
  }

  .conversation-content-input.is-dark .input-group.email-input .error-text,
  .conversation-content-input.is-dark .input-group.sms-input .error-text {
    background: #293645;
    color: #ffb0b0;
  }

  .conversation-content-input .input-group.sms-input,
  .conversation-content-wrapper .input-group.sms-input {
    height: 16.4rem;
    overflow: auto;
    -webkit-box-orient: vertical;
    -webkit-box-direction: normal;
    -ms-flex-direction: column;
    flex-direction: column;
    position: relative;
  }

  .conversation-content-input .input-group.sms-input .fr-box.fr-basic.fr-top {
    padding-left: 16px !important;
  }

  .conversation-content-input .input-group.sms-input .input-textarea {
    -webkit-box-flex: 1;
    -ms-flex-positive: 1;
    flex-grow: 1;
  }

  .conversation-content-input .xter-parts-wrapper {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    font-size: 1.3rem;
    margin-right: 0.8rem;
    width: 24rem;
    -webkit-box-pack: end;
    -ms-flex-pack: end;
    justify-content: flex-end;
  }

  .conversation-content-input .input-group.sms-input .xter-parts-wrapper {
    position: sticky;
    bottom: 0;
    right: 0;
    background: var(--neutral-color);
    border-top-left-radius: 3rem;
    z-index: 7;
    margin: 0;
    padding: 0 2.4rem 0 1.6rem;
    width: fit-content;
    margin-left: auto;
  }

  .conversation-content-input.is-dark .input-group.sms-input .xter-parts-wrapper {
    background: var(--background-color-dark);
    color: var(--neutral-color);
  }

  .conversation-content-input .xter-wrapper {
    margin-right: 0.8rem;
  }

  .conversation-content-input .xter-parts-wrapper .has-exceeded {
    color: var(--accent-color-two);
  }

  .conversation-content-input.is-dark .xter-parts-wrapper .has-exceeded {
    color: #ffb0b0;
  }

  .conversation-content-input .input-group .fr-wrapper {
    height: auto;
    overflow: unset;
  }

  .conversation-content-input .fr-box.fr-basic .fr-wrapper {
    border: unset;
    height: unset !important;
  }

  .conversation-content-input .input-textarea {
    border: none;
    border-top-left-radius: 0.4rem;
    border-top-right-radius: 0.4rem;
    -webkit-box-shadow: none;
    box-shadow: none;
    color: var(--text-color-primary);
    font-size: 1.3rem;
    padding: 1.2rem 2rem 4rem;
    height: auto;
    resize: none;
    line-height: 2rem;
  }

  .conversation-content-input.for-max .input-textarea {
    height: 24rem;
    resize: none;
    margin-top: 0.2rem;
    margin-right: 0.2rem;
  }

  .conversation-content-input.is-dark .input-textarea {
    background-color: var(--background-color-dark);
    color: var(--neutral-color);
  }

  .conversation-content-input.is-dark .input-textarea::-webkit-scrollbar-track {
    background: transparent;
  }

  .conversation-content-input.is-dark .input-textarea::-webkit-scrollbar-thumb {
    background: #3e4a57;
  }

  .conversation-input-tab {
    display: none;
  }

  .conversation-input-tab.is-active {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-orient: vertical;
    -webkit-box-direction: normal;
    -ms-flex-direction: column;
    flex-direction: column;
  }

  .conversation-content-input .tabs {
    font-size: 1.2rem;
    margin: 0.4rem 0 0;
    padding-left: 2rem;
    -ms-flex-negative: 0;
    flex-shrink: 0;
    border-bottom: 0.1rem solid var(--border-color-primary);
  }

  .conversation-content-input.is-dark .tabs {
    border-bottom-color: transparent;
  }

  .conversation-content-input .tabs ul {
    border-bottom-color: transparent;
  }

  .conversation-content-input .tabs a {
    border-bottom-color: transparent;
    color: #637282;
    padding: 0.8rem 0.2rem;
    margin-right: 1.2rem;
  }

  .conversation-content-input.is-dark .tabs a {
    color: #959596;
  }

  .conversation-content-input .tabs a:hover {
    border-bottom-color: transparent;
    color: var(--primary-color);
  }

  .conversation-content-input .tabs .is-active a {
    border-bottom-color: var(--primary-color);
    color: var(--primary-color);
  }

  .conversation-content-input.is-dark .tabs a:hover {
    border-bottom-color: transparent;
    color: var(--neutral-color);
  }

  .conversation-content-input.is-dark .tabs .is-active a {
    border-bottom-color: var(--neutral-color);
    color: var(--neutral-color);
  }

  .conversation-content-input .textarea-actions {
    border-top: none;
    border-bottom-left-radius: 0.4rem;
    border-bottom-right-radius: 0.4rem;
    padding: 1.2rem 2rem 1.2rem;
    background-color: #ffffff;
    width: 100%;
    z-index: 44;
    position: relative;
  }

  .conversation-content-input .fr-box.fr-basic .fr-element {
    padding-bottom: 8rem;
    white-space: normal;
  }

  .conversation-content-input .fr-toolbar::after {
    height: 5rem;
    bottom: -5rem;
    position: absolute;
    left: 0;
    width: 100%;
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    background: white;
    z-index: 1;
    border-top: 0.1rem solid var(--border-color-primary);
  }

  .conversation-content-input .fr-toolbar {
    bottom: 0 !important;
    display: block;
  }

  .conversation-content-input.is-dark .textarea-actions {
    background-color: var(--background-color-dark);
    border-top-color: transparent;
  }

  .conversation-content-input.is-dark .textarea-actions .qtip:before {
    background: #293645;
    border-color: transparent;
    color: var(--neutral-color);
  }

  .conversation-content-input.minimized .textarea-actions {
    border-top: none;
    border-radius: 0.4rem;
  }

  .conversation-content-input.is-dark .textarea-actions .button.is-link:hover {
    background: #515e6d;
  }

  .conversation-content-input.is-dark .textarea-actions .button.is-link {
    color: #f3f3f5;
    background: #495461;
    border-color: transparent;
  }

  .conversation-content-input.is-dark .textarea-actions .button.is-outlined:hover {
    color: #f3f3f5;
    border-color: #515e6d;
  }

  .conversation-content-input.is-dark .textarea-actions .button.is-outlined {
    color: #f3f3f5;
    background: transparent;
    border: 0.2rem solid #495461;
  }

  .conversation-content-input .button[disabled] {
    cursor: default;
  }

  .conversation-content-input.minimized .compose-text {
    font-size: 1.3rem;
    color: var(--neutral-color);
  }

  .conversation-content-input .textarea-actions .options-icon-wrapper {
    height: 3.1rem;
    width: 3.1rem;
    border-radius: 0.4rem;
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    -webkit-box-pack: center;
    -ms-flex-pack: center;
    justify-content: center;
    -webkit-transition: all 140ms ease-in-out 0s;
    -o-transition: all 140ms ease-in-out 0s;
    transition: all 140ms ease-in-out 0s;
  }

  .conversation-content-input .textarea-actions .qtip:before {
    font-size: 1.3rem;
    width: -webkit-max-content;
    width: -moz-max-content;
    width: max-content;
    padding: 10px 16px;
  }

  .conversation-content-input .textarea-actions .qtip:after {
    display: none;
  }

  .conversation-content-input .textarea-actions .options-icon {
    font-size: 1.6rem;
    color: #afb3b7;
  }

  .conversation-content-input .textarea-actions .options-icon.has-badge::after {
    content: attr(data-count);
    position: absolute;
    background: #e42f2f;
    color: var(--neutral-color);
    font-weight: var(--font-regular);
    font-size: 1.3rem;
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    padding-top: 0.2rem;
    -webkit-box-pack: center;
    -ms-flex-pack: center;
    justify-content: center;
    height: 2.2rem;
    width: 2.2rem;
    top: -0.4rem;
    right: -0.4rem;
    border-radius: 5rem;
    border: 0.2rem solid var(--background-color-secondary);
  }

  .conversation-content-input .textarea-actions .options-icon-wrapper:hover {
    background: var(--background-color-primary);
    cursor: pointer;
  }

  .conversation-content-input.is-dark .textarea-actions .options-icon-wrapper:hover,
  .conversation-content-input.is-dark .textarea-actions .options-icon-wrapper.is-toggled {
    background: #4d5864;
    cursor: pointer;
  }

  .conversation-content-input .textarea-actions .options-icon-wrapper:hover .options-icon {
    color: var(--text-color-secondary);
  }

  .conversation-content-input.is-dark .textarea-actions .options-icon-wrapper:hover .options-icon {
    color: #f3f3f5;
  }

  .conversation-content-input.is-dark .textarea-actions .options-icon-wrapper.is-toggled .options-icon {
    color: var(--neutral-color);
  }

  .conversation-content-input .textarea-actions .save-confirm {
    font-family: monospace;
    font-size: 1.6rem;
  }

  .selected-flag:focus {
    outline: none;
  }

  .fr-toolbar .fr-btn-grp {
    margin: 0 !important;
    float: left !important;
  }

  .intl-tel-input {
    margin-bottom: 0 !important;
  }

  .intl-tel-input.allow-dropdown .flag-container {
    width: 0 !important;
  }

  .intl-tel-input.allow-dropdown input {
    width: 100% !important;
  }

  .requirement-row {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    margin-bottom: 0.8rem;
  }

  .requirement-row svg {
    visibility: hidden;
    right: 1rem;
    height: 1.6rem;
    width: 1.6rem;
    margin-right: 0.6rem;
  }

  .requirement-row.has-passed svg {
    visibility: visible;
  }

  .requirement-row.has-failed svg {
    visibility: visible;
  }

  .requirement-row .path {
    stroke-dasharray: 1000;
    stroke-dashoffset: 0;
  }

  .requirement-row .path.check {
    stroke-dashoffset: 900;
  }

  .requirement-row .requirement-text {
    color: var(--text-color-secondary);
  }

  .requirement-row.has-passed .requirement-text {
    color: var(--accent-color);
  }

  .requirement-row.has-failed .requirement-text {
    color: var(--accent-color-two);
  }

  .input-group .single-line .expiry,
  .input-group .single-line .input-icon-group {
    width: 50%;
  }

  .input-group div {
    font-size: 13px !important;
  }

  .input-group .input-text#payment-card-info {
    background: transparent;
    padding-left: 4.5rem;
  }

  .input-group .input-text#payment-card-cvc {
    border-left-color: transparent;
    z-index: 1;
    background: transparent;
  }

  .input-group .select-option#payment-country {
    border-bottom-left-radius: 0;
    border-bottom-right-radius: 0;
  }

  .input-group .input-text#payment-zip {
    border-radius: 0;
    border-top-color: transparent;
  }

  .input-group .input-text#payment-address {
    border-top-left-radius: 0;
    border-top-right-radius: 0;
    border-top-color: transparent;
  }

  .input-group .input-text#payment-city,
  .input-group .input-text#payment-state {
    border-top-color: transparent;
    border-left-color: transparent;
    border-radius: 0;
  }

  .input-group .single-line .input-text#payment-city {
    width: 50%;
    border-radius: 0;
  }

  .input-group .single-line .input-text#payment-zip,
  .input-group .single-line .input-text#payment-state {
    width: 25%;
  }

  .input-group .input-text#payment-card-info:focus,
  .input-group .input-text#payment-card-cvc:focus,
  .input-group .input-text#payment-zip:focus,
  .input-group .input-text#payment-city:focus,
  .input-group .input-text#payment-state:focus,
  .input-group .input-text#payment-address:focus {
    border-color: #000515;
    -webkit-box-shadow: none;
    box-shadow: none;
    outline: none;
    background: var(--neutral-color);
  }

  .input-group .input-icon-group {
    position: relative;
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    background: var(--neutral-color);
  }

  .input-group .input-icon-group .payment-icons-wrapper {
    position: absolute;
    top: 0.9rem;
    left: 1rem;
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
  }

  .input-group .input-icon-group .payment-icons-wrapper.cvc {
    top: 0.4rem;
    right: 1rem;
  }

  .input-group .payment-icons-wrapper .payment-icon {
    margin-left: 0.4rem;
  }

  .input-group .payment-icons-wrapper .payment-icon img {
    vertical-align: middle;
  }

  .input-group .payment-icons-wrapper .payment-icon img {
    height: 1.6rem;
  }

  .input-group .payment-icons-wrapper.cvc .payment-icon img {
    height: 2.5rem;
  }

  .input-group .card-info-field {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-pack: justify;
    -ms-flex-pack: justify;
    justify-content: space-between;
  }

  .input-group .card-info-field .input-icon-group {
    margin-right: 0;
  }

  .input-group .card-info-field #card-expiry,
  .input-group .card-info-field #card-cvc {
    width: 100%;
  }

  .StripeElement {
    padding-left: 1rem;
    padding-top: 0.85rem;
    height: 3.4rem;
    color: var(--text-color-primary);
    border: 0.1rem solid var(--border-color-primary);
    -webkit-transition: border-color 140ms ease-in-out 0s;
    -o-transition: border-color 140ms ease-in-out 0s;
    transition: border-color 140ms ease-in-out 0s;
  }

  .StripeElement--focus {
    border-color: var(--border-color-hover);
  }

  .StripeElement--invalid {
    border-color: var(--accent-color-two);
  }

  .control.has-icons-left .icon,
  .control.has-icons-right .icon {
    width: 3.25em;
    padding-top: 6px;
  }

  [type="radio"]:checked,
  [type="radio"]:not(:checked) {
    position: absolute;
    left: -9999px;
  }

  .radio-button-label:before {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -ms-flex-negative: 0;
    flex-shrink: 0;
    content: "";
    background-color: #fff;
    width: 20px;
    height: 20px;
    border-radius: 50%;
    margin-right: 0.8rem;
    -webkit-transition: 0.25s ease;
    -o-transition: 0.25s ease;
    transition: 0.25s ease;
    -webkit-box-shadow: inset 0 0 0 0.1px #e0e0e0;
    box-shadow: inset 0 0 0 0.1px #e0e0e0;
    border: 1px solid #bdbdbd;
  }

  input:checked + .radio-button-label:before {
    -webkit-box-shadow: inset 0 0 0 4px #fff;
    box-shadow: inset 0 0 0 4px #fff;
    background: #4f4f4f;
    border: 1px solid #4f4f4f;
  }

  .radio-button-label {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    cursor: pointer;
  }

  .radio-button-wrapper.disabled {
    opacity: 0.5;
  }

  .radio-button-wrapper.disabled:hover {
    cursor: not-allowed !important;
  }

  p.filters-section.has-text {
    background: #fff4eb;
    border: 0.1rem solid #e67e22;
    border-radius: 0.6rem;
    padding: 1rem 1.6rem;
    margin-top: 2rem;
  }

  p.filters-section.has-text.mt-0 {
    margin-top: 0rem;
  }

  p.filters-section.has-text.mb-3 {
    margin-bottom: 1.6rem;
  }

  .input-group-container-custom {
    margin-left: 0.8rem;
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    width: 48%;
    -webkit-box-pack: justify;
    -ms-flex-pack: justify;
    justify-content: space-between;
  }

  .card-info-field-fl {
    width: 48%;
    margin-right: 0.8rem;
  }

  .input-group-container-custom-inner:first-child {
    width: 48%;
    margin-right: 0.8rem;
  }

  .input-group-container-custom-inner:nth-child(2) {
    width: 46%;
    margin-left: 0.8rem;
  }

  .input-group .muted {
    color: var(--text-color-secondary);
  }

  .input-group .help {
    font-size: 1.3rem;
  }

  .input-group .help.is-danger {
    color: var(--accent-color-two);
  }

  .input-group span.tagged {
    background: var(--background-color-primary);
    border: 0.1rem solid var(--border-color-button);
    color: var(--text-color-primary);
    border-radius: 5rem;
    padding: 0.2rem 0.4rem;
    margin-bottom: 0.5rem;
    font-size: 12px;
    font-weight: var(--font-bold);
  }

  .button[type="submit"].is-dark,
  .button[type="button"].is-dark {
    color: #fff !important;
    background: var(--background-color-dark);
  }

  .buy-numbers-field-group.basic .react-tags__search input {
    width: 62% !important;
    border: 1px solid var(--border-color-primary);
    padding: 1rem;
    box-shadow: none;
    border-radius: 5px;
  }

  .relay-modal .buy-numbers-field-group .react-tags__search .react-tags__search-input {
    border: none !important;
    padding: 0rem;
  }

  .buy-numbers-field-group.basic .react-tags__search input:disabled {
    display: none !important;
  }

  .buy-numbers-field-group.basic .react-tags__search input:focus {
    border: 2px solid #000515;
  }

  .buy-numbers-field-group.basic .input-group {
    width: 100% !important;
    flex: unset !important;
    padding-right: 0 !important;
  }

  .buy-numbers-field-group.basic .react-tags__search {
    width: 100%;
  }

  span[area-live="polite"] ~ div ~ span[area-live="polite"] ~ div:hover {
    border-color: #000515 !important;
  }

  .h-2 {
    height: 8px;
  }

  .intl-tel-input .country-list {
    max-width: 345px;
  }

  .intl-tel-input .country-list .country {
    text-overflow: ellipsis;
    overflow: hidden;
    max-width: 335px;
  }

  .form-body.is-marginless.is-paddingless.edit-variable {
    overflow: unset;
  }

  button#moreMisc-5 {
    display: none;
  }
`;
