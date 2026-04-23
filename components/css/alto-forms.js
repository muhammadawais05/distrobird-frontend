import css from "styled-jsx/css";

/* ==== Form Section Body Styles ==== */
/* These styles affect auth and onboarding, do not remove */

export default css.global`
  /*
* Prefixed by https://autoprefixer.github.io
* PostCSS: v8.3.6,
* Autoprefixer: v10.3.1
* Browsers: last 4 version
*/

  /* ==== Form Section Body Styles ==== */
  .form-link:link,
  .form-link:visited {
    color: var(--primary-color);
    -webkit-transition: color 140ms ease-in-out 0s;
    -o-transition: color 140ms ease-in-out 0s;
    transition: color 140ms ease-in-out 0s;
  }

  .form-link:hover,
  .form-link:active {
    color: var(--link-color-hover);
  }

  .form-link.addition {
    font-size: 1.15rem;
  }

  .input-group {
    margin-bottom: 2rem;
    width: 100%;
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
  }

  .input-group .input-sub-group {
    margin: 1rem 0;
    width: 100%;
  }

  .input-group .input-sub-group-child {
    margin-bottom: 1.4rem;
  }

  .input-group .input-sub-group-child:last-of-type {
    margin-bottom: 0.5rem;
  }

  .input-group .input-info-text {
    line-height: 1.8;
    margin-bottom: 1rem;
  }

  .input-group .input-desc-text {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    margin-top: 0.6rem;
  }

  /*Label Styles*/
  .input-group .input-label {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    margin-bottom: 0.6rem;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
  }

  .input-group .input-label .required {
    color: var(--text-color-secondary);
  }

  .input-group .input-label .label-text {
    font-weight: var(--font-bold);
    margin-right: 0.6rem;
  }

  /*Tooltip Styles*/
  .input-group .tooltip-group,
  .tooltip-group {
    position: relative;
  }

  .input-group .tooltip-group .tooltip-icon,
  .tooltip-group .tooltip-icon {
    margin-top: 0rem;
  }

  .input-group .tooltip-group .tooltip-icon:hover,
  .tooltip-group .tooltip-icon:hover {
    cursor: pointer;
  }

  .input-group .tooltip-group .tooltip-content,
  .tooltip-group .tooltip-content {
    display: none;
  }

  .tooltip-group {
    position: relative;
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
  }

  .tooltip-group.is-down:hover .tooltip-content {
    top: 3.4rem;
    left: -14.3rem;
  }

  .tooltip-group:hover .tooltip-content {
    position: absolute;
    top: -1.4rem;
    left: 3rem;
    visibility: visible;
    opacity: 1;
    display: block;
    border: 0.1rem solid var(--border-color-button);
    background: var(--background-color-primary);
    border-radius: 0.2rem;
    color: var(--text-color-primary);
    font-weight: var(--font-regular);
    width: 30rem;
    padding: 1.5rem;
    z-index: 100;
    -webkit-box-shadow: 1px 1px 3px 1px rgb(158 158 179 / 9%);
    box-shadow: 1px 1px 3px 1px rgb(158 158 179 / 9%);
    font-size: 1.3rem;
    line-height: 1.9rem;
  }

  .tooltip-group.is-down .tooltip-content-ext {
    top: -0.5rem;
    left: 50%;
    right: 50%;
    -webkit-transform: rotate(45deg);
    -ms-transform: rotate(45deg);
    transform: rotate(45deg);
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

  .input-group .tooltip-group .tooltip-content.opened,
  .tooltip-group .tooltip-content.opened {
    position: absolute;
    top: -1.6rem;
    left: 3.4rem;
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-orient: vertical;
    -webkit-box-direction: normal;
    -ms-flex-direction: column;
    flex-direction: column;
    border: 0.1rem solid var(--border-color-button);
    background: var(--background-color-secondary);
    border-radius: 0.2rem;
    color: var(--text-color-primary);
    font-size: 1.1rem;
    width: 30rem;
    padding: 1.5rem;
    z-index: 100;
    -webkit-box-shadow: 1px 1px 3px 1px rgba(158, 158, 179, 0.09);
    box-shadow: 1px 1px 3px 1px rgba(158, 158, 179, 0.09);
  }

  /*Input Types Styles*/
  .input-group .single-line {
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

  .single-line .single-line-child {
    width: 48%;
  }

  .single-line.recurring-frequency-group .input-text {
    width: 25%;
    margin-right: 1.6rem;
  }

  .input-group .select-option {
    width: 100%;
    height: 3.4rem;
    color: var(--text-color-primary);
    border-radius: 0.6rem;
    background: url(images/select.svg) no-repeat right 0.6em center;
    -webkit-appearance: none;
    -moz-appearance: none;
    padding-right: 1.6rem;
    padding-left: 1rem;
    border-color: var(--border-color-button);
    -webkit-transition: all 140ms ease-in-out 0s;
    -o-transition: all 140ms ease-in-out 0s;
    transition: all 140ms ease-in-out 0s;
  }

  .input-group .select-option:not(:last-child) {
    /*margin-bottom: 1.4rem;*/
  }

  .input-group .input-text {
    width: 100%;
    height: 3.4rem;
    color: var(--text-color-primary);
    -webkit-appearance: none;
    -moz-appearance: none;
    padding: 0 1rem;
    border: 0.1rem solid var(--border-color-button);
    border-radius: 0.6rem;
    -webkit-transition: all 140ms ease-in-out 0s;
    -o-transition: all 140ms ease-in-out 0s;
    transition: all 140ms ease-in-out 0s;
  }

  .input-group .input-text[disabled],
  .input-group .input-textarea[disabled] {
    background: none;
  }

  .input-group .input-text[disabled]:hover,
  .input-group .input-textarea[disabled]:hover {
    border-color: var(--border-color-button);
    cursor: default;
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
    border: 0.1rem solid var(--border-color-button);
    border-radius: 0.6rem;
    -webkit-transition: all 140ms ease-in-out 0s;
    -o-transition: all 140ms ease-in-out 0s;
    transition: all 140ms ease-in-out 0s;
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
    border: 2px solid #000515;
    outline: none;
  }

  .input-group .input-textarea:focus {
    border-color: var(--border-color-hover);
    outline: none;
  }

  .input-group .is-dashed {
    height: 3.4rem;
    width: 100%;
    font-size: 1.1rem;
    color: var(--text-color-secondary);
    border: 1px dashed var(--border-color-button);
  }

  .input-group .is-dashed:hover,
  .input-group .is-dashed:focus {
    border-color: var(--primary-color);
    color: var(--primary-color);
    -webkit-box-shadow: none;
    box-shadow: none;
  }

  .input-group .static-input-group {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -ms-flex-wrap: wrap;
    flex-wrap: wrap;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
  }

  .input-group .static-input-group.small {
    -ms-flex-wrap: nowrap;
    flex-wrap: nowrap;
  }

  .single-line-child .static-input-group {
    -ms-flex-wrap: nowrap;
    flex-wrap: nowrap;
  }

  .input-group .static-input-group.slide-down {
    margin-top: 0.6rem;
  }

  .input-group .static-input-group .static-input-text {
    margin-left: 1rem;
  }

  .input-group .static-content {
    height: 3.4rem;
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    min-width: 5.2rem;
    -webkit-box-pack: center;
    -ms-flex-pack: center;
    justify-content: center;
    padding: 0 1rem;
    color: var(--text-color-primary);
    background: var(--background-color-primary);
    border: 0.1rem solid var(--border-color-button);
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
    border-top-left-radius: 0.6rem;
    border-bottom-left-radius: 0.6rem;
  }

  .input-group .static-content.right {
    border-left-color: transparent;
    border-top-right-radius: 0.6rem;
    border-bottom-right-radius: 0.6rem;
  }

  .input-group .input-text.static-left {
    width: calc(100% - 5.2rem);
    -webkit-box-flex: 1;
    -ms-flex-positive: 1;
    flex-grow: 1;
    border-left-width: 0.5px;
    border-top-left-radius: 0;
    border-bottom-left-radius: 0;
    z-index: 1;
  }

  .input-group .static-input-group.small .input-text.static-left,
  .input-group .static-input-group.small .input-text.static-right {
    min-width: 7rem;
    width: 7rem;
    -webkit-box-flex: 0;
    -ms-flex-positive: 0;
    flex-grow: 0;
  }

  .input-group .input-text.static-right {
    width: 5rem;
    text-align: center;
    border-right-width: 0.5px;
    border-top-right-radius: 0;
    border-bottom-right-radius: 0;
    z-index: 1;
  }

  .single-line-child .input-text.static-right {
    width: 100%;
  }

  .input-group .file-label {
    width: 100%;
    color: var(--text-color-primary);
  }

  .input-group .file-label .file-cta {
    background-color: var(--background-color-primary);
    color: var(--text-color-primary);
  }

  .input-group .file-label .file-cta,
  .input-group .file-label .file-name {
    border-color: var(--border-color-button);
    border-radius: 0;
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
  }

  .input-group .file-label:active .file-cta,
  .input-group .file-label:active .file-name {
    border-color: var(--border-color-hover);
  }

  .input-group .checkbox-group {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    margin-top: 0.6rem;
  }

  .input-group .checkbox-group:not(:first-of-type) {
    /*margin-top: 1.4rem;*/
  }

  .input-group .checkbox-group.multiline {
    margin-top: 0;
    margin-bottom: 1.2rem;
  }

  .input-group .checkbox-group .checkbox-label {
    margin-left: 0.7rem;
    margin-top: -0.1rem;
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
  }

  .input-group .radio-button-group .radio-button {
    margin-right: 0.7rem;
  }

  .input-group .radio-button-group .radio-button-label {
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
  }

  .input-group .radio-button-group .radio-button-wrapper:not(:last-of-type) {
    margin-right: 1.2rem;
  }

  .input-group .radio-button-group.y-axis {
    -webkit-box-orient: vertical;
    -webkit-box-direction: normal;
    -ms-flex-direction: column;
    flex-direction: column;
  }

  .input-group .radio-button-group.y-axis .radio-button-wrapper .input-text {
    width: 50%;
  }

  .input-group .radio-button-group.y-axis .radio-button-wrapper:not(:first-of-type) {
    margin-top: 1rem;
  }

  /*Input Error State Styles*/
  .input-group .input-text.has-error,
  .input-group .input-text.has-error:focus,
  .input-group .input-text.has-error:active {
    border-color: var(--accent-color-two);
  }

  .input-group .error-text {
    margin-top: 0.4rem;
    color: var(--accent-color-two);
    background: #ffeded;
    padding: 0.8rem 1rem;
    font-size: 1.15rem;
  }

  .create-event-type-form .error-toast-wrapper {
    position: absolute;
    top: 2rem;
    width: 100%;
  }

  .create-event-type-form .error-toast {
    position: relative;
    width: 40rem;
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    margin: 0 auto;
    padding: 2rem 3.6rem 2rem 2rem;
    border: 0.1rem solid var(--accent-color-two);
    background-color: #ffeded;
    color: var(--accent-color-two);
  }

  .create-event-type-form .error-toast .close-error-toast {
    position: absolute;
    right: 1rem;
    font-size: 1.8rem;
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    cursor: pointer;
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
    font-size: 1.15rem;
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
    font-size: 1.15rem;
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
  }

  .amount-block .amount-entry.addition .static-input-group.small .input-text.static-left {
    max-width: 70%;
    width: auto;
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

  .input-group .designation-entry {
    width: 40%;
  }

  .input-group .designation-desc {
    width: 50%;
  }

  .input-group .additional-fee-block .input-text {
    width: 93%;
  }

  .delete-entry {
    margin-left: auto;
    min-width: 2.2rem;
    min-height: 2.2rem;
    width: 2.2rem;
    height: 2.2rem;
    background: url(images/delete.svg) no-repeat center;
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

  .delete-entry:hover {
    -webkit-filter: unset;
    filter: unset;
    cursor: pointer;
  }

  /*Input Error State Styles*/
  .input-group .input-text.has-error,
  .input-group .input-text.has-error:focus,
  .input-group .input-text.has-error:active {
    border-color: var(--accent-color-two);
  }

  .input-group .error-text {
    margin-top: 0.3rem;
    color: var(--accent-color-two);
  }

  .error-toast-wrapper {
    position: absolute;
    top: 2rem;
    width: 100%;
  }

  .error-toast {
    position: relative;
    width: 40rem;
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    margin: 0 auto;
    padding: 2rem 3.6rem 2rem 2rem;
    border: 0.1rem solid var(--accent-color-two);
    background-color: #fff6f6;
    color: var(--accent-color-two);
  }

  .error-toast .close-error-toast {
    position: absolute;
    right: 1rem;
    font-size: 1.8rem;
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    cursor: pointer;
  }

  /*Modify Slide-down Styles*/
  .input-group .input-slide-down {
    border: 0.1rem solid var(--border-color-button);
    padding-bottom: 1.6rem;
    margin-bottom: 0.5rem;
  }

  .input-group .input-slide-down .slide-down-header {
    border-bottom: 0.1rem solid var(--border-color-button);
    background: var(--background-color-primary);
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    padding: 1em 1.6rem;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
  }

  .input-group .input-slide-down .slide-down-header .slide-down-header-text {
    font-size: 1rem;
    padding: 0.2em 1rem;
    border: 0.1rem solid var(--border-color-button);
    background: var(--background-color-secondary);
    border-radius: 50px;
  }

  .input-group .input-slide-down .slide-down-body {
    padding: 1em 1.6em 0;
  }

  .input-group .input-slide-down .slide-down-body .select-option {
    margin-bottom: 1.4rem;
    background-position: right 0.6em center;
  }

  .input-group .input-slide-down .slide-down-body .input-group {
    margin-bottom: 1.4rem;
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
    background: var(--border-color-button);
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

  .input-group .input-slide-down .slide-down-body .options-group {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    margin-bottom: 1.4rem;
  }

  .input-group .input-slide-down .slide-down-body .options-group:last-of-type {
    margin-bottom: 0.6rem;
  }

  .input-group .input-slide-down .slide-down-body .options-group .input-text {
    width: 90%;
  }

  .input-group .input-slide-down .slide-down-body .options-group .checkbox-group {
    margin-top: 0;
    margin-left: 2rem;
    margin-bottom: 0.2rem;
  }

  .notifications.input-group .input-slide-down .slide-down-body .toggle-block {
    margin-top: 0;
    margin-bottom: 1.4rem;
  }

  .input-group .input-slide-down .slide-down-body .editor-actions-group {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    margin-bottom: 0.6rem;
  }

  .input-group .input-slide-down .slide-down-body .editor-actions-group .editor-action {
    margin-right: 1rem;
  }

  .input-group .input-slide-down .slide-down-body .editor-actions-group .editor-action-icon {
    /*padding: 1.6rem;*/
    width: 1.2rem;
  }

  .input-group .input-slide-down .slide-down-body .reminder-block .static-input-group {
    margin-bottom: 0.6rem;
  }

  .input-group .input-slide-down .slide-down-body .reminder-block .static-input-group .select-option {
    width: 18rem;
    margin-bottom: 0;
    margin-left: 1.2rem;
  }

  .input-group .input-slide-down .slide-down-footer {
    margin-top: 1.4rem;
    padding: 0 1.6rem;
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
  }

  .input-group .input-slide-down .slide-down-footer .button {
    height: 2.6rem;
    border-radius: 0.1rem;
    -webkit-box-flex: 1;
    -ms-flex-positive: 1;
    flex-grow: 1;
  }

  .input-group .input-slide-down .slide-down-footer .cancel.button {
    width: 0;
    margin-left: 1.2rem;
    color: var(--text-color-secondary);
  }

  .input-group .input-slide-down .slide-down-footer .cancel.button:hover,
  .input-group .input-slide-down .slide-down-footer .cancel.button:focus {
    border-color: var(--primary-color);
    color: var(--primary-color);
  }

  .input-group .input-slide-down .slide-down-footer .remove.button {
    width: 0;
    margin-left: 1.2rem;
    color: #eb5757;
    border-color: rgba(235, 87, 87, 0.3);
  }

  .input-group .input-slide-down .slide-down-footer .remove.button:hover,
  .input-group .input-slide-down .slide-down-footer .remove.button:focus {
    border-color: #eb5757;
  }

  .tooltip-group {
    margin-left: 0;
    margin-right: 0.8rem;
    margin-top: 0.3rem;
  }

  .settings-input-group .counter-action {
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
    background: #f5f5f5;
    border-radius: 50%;
    min-height: 4rem;
    min-width: 4rem;
    -webkit-transition: all 140ms ease-in-out 0s;
    -o-transition: all 140ms ease-in-out 0s;
    transition: all 140ms ease-in-out 0s;
    cursor: pointer;
  }

  .settings-input-group .counter-input-group .counter-input {
    margin: 0 0.8rem;
    width: 7.6rem;
    text-align: center;
    -webkit-box-flex: 1;
    -ms-flex: 1;
    flex: 1;
    height: 40px;
  }

  .settings-input-group .counter-input-group {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
  }

  .settings-input-group .input-text {
    width: 100%;
    height: 3.4rem;
    color: var(--text-color-primary);
    -webkit-appearance: none;
    -moz-appearance: textfield;
    padding: 0 1rem;
    border: 0.1rem solid var(--border-color-primary);
    border-radius: 0.4rem;
    -webkit-transition: border-color 140ms ease-in-out 0s;
    -o-transition: border-color 140ms ease-in-out 0s;
    transition: border-color 140ms ease-in-out 0s;
  }

  .settings-input-group .input-text.counter-input:focus {
    border: 2px solid #000515 !important;
    -webkit-box-shadow: none;
    box-shadow: none;
    outline: none;
  }

  select:focus {
    outline: none;
    border: 2px solid #000515 !important;
  }

  .input-group.full-width {
    width: 100%;
    display: block;
  }

  .input-group.full-width .input-text,
  .input-group.full-width .select,
  .input-group.full-width select {
    height: 4rem;
    width: 100%;
  }

  .button-group {
    text-align: right;
    padding-top: 0.8rem;
  }
`;
