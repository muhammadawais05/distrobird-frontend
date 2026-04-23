import css from "styled-jsx/css";

export default css.global`
  /*
* Prefixed by https://autoprefixer.github.io
* PostCSS: v8.3.6,
* Autoprefixer: v10.3.1
* Browsers: last 4 version
*/

  .calc-container {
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
  }

  .calc-container-left {
    width: 100%;
    background: #fff;
  }

  .calc-title {
    font-size: 2.9rem;
    /* line-height: 1.8; */
    font-weight: var(--font-black);
    margin-bottom: 1.6rem;
  }

  .calc-title.smaller {
    font-size: 1.8rem;
    margin-bottom: 0.4rem;
    font-weight: var(--font-bold);
  }

  .calc-title.smallest {
    font-size: 1.4rem;
    margin-bottom: 0.4rem;
    font-weight: var(--font-bold);
  }

  .calc-text {
    font-size: 1.4rem;
    color: #666;
  }

  .calc-input-inner-container {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    position: relative;
  }

  .calc-input-text,
  .calc-input-text-visible {
    border: 1px solid transparent;
    -webkit-box-shadow: none;
    box-shadow: none;
    background: transparent;
    opacity: 0;
    position: absolute;
    left: 0;
    width: 100%;
    z-index: 5;
    height: 4.5rem;
  }

  span.calc-value-input {
    position: relative;
    font-size: 15px;
    font-weight: var(--font-bold);
    letter-spacing: 0;
    border: 0 !important;
  }

  .calc-input-text:focus,
  .calc-input-text-visible:focus {
    /* border: 0; */
    background: transparent;
    outline: 0;
    border: 0 !important;
  }

  .calc-input-text-visible {
    opacity: 1;
    text-align: center;
    font-family: Inter;
    font-weight: var(--font-bold);
    font-size: 15px;
    font-family: "Inter";
  }

  .calc-input-wrapper {
    position: relative;
    width: 100%;
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    -webkit-box-pack: center;
    -ms-flex-pack: center;
    justify-content: center;
    border: 1px solid #e0e0e0;
    border-radius: 5px;
    height: 4rem;
    margin: 0 0.8rem;
  }

  .calc-input-wrapper.extended {
    margin: 0;
  }

  .calc-btn {
    height: 40px;
    width: 40px;
    border-radius: 50%;
    border: 1px solid #e0e0e0;
    background: #f5f5f5;
    text-align: center;
    color: #000515;
    font-size: 2.4rem;
    cursor: pointer;
    font-weight: var(--font-bold);
    padding-bottom: 5px;
  }

  span.calc-currency {
    font-weight: var(--font-bold);
    font-size: 15px;
    padding-right: 3px;
  }

  span.calc-currency.placed {
    position: absolute;
    left: 2%;
    top: 50%;
    -webkit-transform: translateY(-50%);
    -ms-transform: translateY(-50%);
    transform: translateY(-50%);
  }

  span.calc-currency.large {
    font-size: 30px;
    letter-spacing: -0.7px;
  }

  span.calc-currency.medium {
    font-size: 20px;
    letter-spacing: -0.7px;
  }

  span.calc-currency.block {
    display: block;
    padding-left: 2rem;
    white-space: nowrap;
  }

  .calc-input-group .input-group .input-label {
    width: 100%;
    font-weight: var(--font-bold);
  }

  .calc-input-group .input-group .input-label .label-text {
    width: 100%;
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    position: relative;
  }

  .calc-input-group .input-group .input-label .label-text .tooltip-group,
  .calc-input-label .tooltip-group,
  .input-label .tooltip-group {
    margin-left: 1rem;
    margin-bottom: 0.3rem;
  }

  .calc-input-group .input-group .input-label .label-text span {
    font-weight: var(--font-regular);
  }

  .calc-input-group {
    margin-bottom: 4rem;
  }

  .calc-section .input-group {
    display: block;
    margin-bottom: 3rem;
    padding: 0;
  }

  .calc-section .input-group .input-label {
    margin: 0;
    padding-bottom: 1rem;
  }

  .calc-section .input-group .input-text {
    height: 40px;
    border-radius: 5px;
    font-family: "Inter";
  }

  .calc-section .input-group .input-text::-webkit-input-placeholder {
    font-size: 1.4rem;
  }

  .calc-section .input-group .input-text::-moz-placeholder {
    font-size: 1.4rem;
  }

  .calc-section .input-group .input-text:-ms-input-placeholder {
    font-size: 1.4rem;
  }

  .calc-section .input-group .input-text::-ms-input-placeholder {
    font-size: 1.4rem;
  }

  .calc-section .input-group .input-text::placeholder {
    font-size: 1.4rem;
  }

  .calc-section .input-group .input-text:focus {
    border: 2px solid #000515;
  }

  .calc-section .input-group .input-text:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }

  .calc-input-group .button {
    font-weight: var(--font-bold);
  }

  .calc-input-group .input-group {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -ms-flex-wrap: wrap;
    flex-wrap: wrap;
    position: relative;
  }

  .calc-input-group .input-group .input-text {
    width: 100%;
    position: relative;
    text-align: center;
  }

  .calc-canvas-container {
    width: 120px;
    height: 120px;
  }

  .input-wrapper-attached .input-text {
    border-radius: 0 4px 4px 0 !important;
  }

  .calc-input-group .input-text-wrapper {
    width: calc(100% - 80px);
    padding: 0 8px;
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
  }

  .calc-input-group .input-group .input-label {
    position: relative;
  }

  .calc-input-group .input-group .input-label.currency::before {
    content: "$";
    display: block;
    z-index: 5;
    position: absolute;
    left: 48px;
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-pack: center;
    -ms-flex-pack: center;
    justify-content: center;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    height: 40px;
    background: transparent;
    width: 30px;
    top: 100%;
    font-size: 1.5rem;
    font-weight: var(--font-bold);
  }

  .input-group .select-option.calc-select {
    width: auto;
    border-radius: 4px 0 0 4px;
    height: 40px;
    background: transparent;
    -webkit-box-shadow: none;
    box-shadow: none;
    border: none;
    padding-left: 0;
    font-weight: var(--font-bold);
    font-size: 14px;
    position: relative;
    cursor: pointer;
  }

  .select-help-wrapper {
    position: relative;
  }

  .input-group .select-help-wrapper::after {
    font-family: "Font Awesome 5 Free";
    font-weight: 900;
    -webkit-transition: all 164ms ease-in-out 0s;
    -o-transition: all 164ms ease-in-out 0s;
    transition: all 164ms ease-in-out 0s;
    content: "\f078";
    display: block;
    position: absolute;
    right: 4px;
    top: 16px;
    font-size: 10px;
    z-index: 44;
    cursor: pointer;
  }

  /* .select-wrapper:before {
  content: '\f0d7';
  font-family: FontAwesome;
  color: #fff;
  display: inline-block;
  position: absolute;
  right: 20px;
  top: 15px;
  pointer-events: none;
} */

  .input-group .select-option.calc-select:focus {
    border: 0px solid #000515;
  }

  .calc-slider {
    -webkit-appearance: none;
    height: 5px;
    width: 100%;
    border-radius: 4px;
    background: #c4c4c4;
    position: relative;
  }

  .calc-slider::after {
    content: "";
    height: 5px;
    top: 0;
    left: 0;
    background: #27ae60;
    width: 40%;
    position: absolute;
    border-radius: 4px;
  }

  .calc-slider::-webkit-slider-thumb {
    -webkit-appearance: none;
    appearance: none;
    background: #fff;
    height: 24px;
    width: 24px;
    border-radius: 50%;
    border: 1px solid #e0e0e0;
    cursor: pointer;
    position: relative;
    z-index: 11;
  }

  .calc-external-val {
    width: 100%;
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    -webkit-box-pack: end;
    -ms-flex-pack: end;
    justify-content: flex-end;
    font-weight: var(--font-bold);
  }

  .calc-input-text-visible::-webkit-input-placeholder {
    font-weight: var(--font-regular);
    font-size: 1.4rem;
  }

  .calc-input-text-visible::-moz-placeholder {
    font-weight: var(--font-regular);
    font-size: 1.4rem;
  }

  .calc-input-text-visible:-ms-input-placeholder {
    font-weight: var(--font-regular);
    font-size: 1.4rem;
  }

  .calc-input-text-visible::-ms-input-placeholder {
    font-weight: var(--font-regular);
    font-size: 1.4rem;
  }

  .calc-input-text-visible::placeholder {
    font-weight: var(--font-regular);
    font-size: 1.4rem;
  }

  .calc-input-wrapper.extended .calc-input-text-visible {
    text-align: left;
    padding: 0 16px;
  }

  .calc-container-right {
    width: 100%;
    margin-top: 3rem;
  }

  .calc-result-container {
    border-radius: 9px;
    width: 100%;
    background: #f5f5f5;
    padding: 0 3.2rem 3rem 3.2rem;
  }

  .calc-result-header {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    height: 55px;
    border-bottom: 1px solid #e0e0e0;
    -webkit-box-pack: center;
    -ms-flex-pack: center;
    justify-content: center;
    color: #666;
    border-radius: 5px;
    margin-bottom: 3.6rem;
  }

  .calc-result-header .right {
    margin-left: 36px;
  }

  .calc-result-header .left {
    margin-right: 12px;
  }

  .calc-val-container {
    margin: 4rem 0;
  }

  .calc-result-header span.active {
    color: #000515;
    font-weight: var(--font-bold);
  }

  .calc-flex-container {
    background: #fff;
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-pack: justify;
    -ms-flex-pack: justify;
    justify-content: space-between;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    padding: 0 1.6rem;
    border: 1px solid #e0e0e0;
    border-radius: 5px;
    height: 45px;
    margin-bottom: 1.6rem;
  }

  .calc-flex-container.info {
    background: #f5f5f5;
    margin-bottom: 4rem;
    -webkit-box-orient: vertical;
    -webkit-box-direction: normal;
    -ms-flex-direction: column;
    flex-direction: column;
    height: auto;
    padding: 1.6rem;
  }

  .calc-flex-container.info span {
    color: #666;
    font-size: 12.7px;
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    padding: 1.6rem 0;
  }

  .calc-flex-container.info span img {
    max-width: 16px;
    margin-right: 0.4rem;
  }

  .calc-key {
    color: #828282;
    font-size: 1.3rem;
  }

  .calc-value b {
    font-size: 1.8rem;
    font-weight: var(--font-bold);
  }

  .calc-total {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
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
    width: 100%;
    margin-bottom: 4rem;
    padding-top: 1rem;
  }

  .calc-total.flexed {
    -webkit-box-orient: horizontal;
    -webkit-box-direction: normal;
    -ms-flex-direction: row;
    flex-direction: row;
    margin-bottom: 2rem;
    padding-bottom: 1.6rem;
    margin-top: 0rem;
    -webkit-box-pack: end;
    -ms-flex-pack: end;
    justify-content: flex-end;
  }

  .calc-block-section {
    padding: 3rem 0 0 0;
  }

  .calc-canvas-main {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
  }

  .calc-val-wrapper {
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

  .calc-val-wrapper select {
    -webkit-box-flex: 1;
    -ms-flex: 1;
    flex: 1;
    height: 40px;
    border: 1px solid #e0e0e0;
    border-radius: 4px;
  }

  .calc-val-wrapper select:focus {
    border: 1px solid #000515;
  }

  .calc-tagged {
    text-align: center;
    display: inline-block;
    border: 1px solid #e0e0e0;
    padding: 0.1rem 8px;
    background: #ebebeb;
    color: #219653;
    font-size: 1.1rem;
    border-radius: 66px;
    font-weight: var(--font-bold);
    max-width: 100px;
    margin-bottom: 0.4rem;
  }

  .calc-info-title {
    text-align: center;
    font-weight: var(--font-bold);
    font-size: 1.3rem;
    letter-spacing: 0;
    margin-bottom: 1.6rem;
  }

  a.calc-link {
    margin: 0 auto;
    color: #000515;
    font-weight: var(--font-bold);
    font-size: 1.3rem;
  }

  .calc-centered {
    text-align: center;
    width: 100%;
    padding-top: 2rem;
  }

  .calc-button {
    font-weight: var(--font-bold);
    max-height: 4.3rem !important;
  }

  .calc-section .content-wrapper {
    padding-bottom: 7rem;
    padding-top: 6rem;
  }

  .calc-resource-heading {
    font-size: 1.3rem;
    color: #999;
  }

  .calc-resource-preview {
    color: #000515;
    display: block;
    font-weight: var(--font-bold);
    font-size: 1.3rem;
    padding-top: 0.4rem;
  }

  .calc-chart-res {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    padding-left: 1rem;
  }

  .calc-chart-res:first-child {
    margin-bottom: 1rem;
  }

  .calc-chart-res span {
    display: inline-block;
    height: 12px;
    width: 24px;
    border: 1px solid #000515;
    margin-right: 8px;
  }

  .calc-chart-res-container {
    min-width: 59%;
  }

  .resources-section-title-left {
    text-align: left;
    font-weight: var(--font-black);
    width: 100%;
    font-size: 2.4rem;
    margin-bottom: 2.6rem;
  }

  .resources-section.section-wrapper .content-wrapper.no-mp {
    padding-top: 0;
    padding-bottom: 0;
    margin-top: 0;
    margin-bottom: 0;
  }

  .calc-resource-link {
    font-weight: var(--font-bold);
  }

  .input-group .error-text {
    margin-top: 0.3rem;
    color: var(--accent-color-two);
    -webkit-box-ordinal-group: 4;
    -ms-flex-order: 3;
    order: 3;
    width: 100%;
  }

  label.calc-input-label {
    font-weight: var(--font-bold);
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
  }

  label.calc-input-label span {
    font-weight: var(--font-regular);
  }

  .custom-tab-container {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-pack: center;
    -ms-flex-pack: center;
    justify-content: center;
    position: relative;
    width: 100%;
    margin-bottom: 3rem;
    -ms-flex-wrap: wrap;
    flex-wrap: wrap;
    min-width: 504px;
  }

  .custom-tab-container .custom-tabs {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    position: relative;
    width: 100%;
    -ms-flex-wrap: wrap;
    flex-wrap: wrap;
  }

  .custom-tab-container .custom-tab-item {
    height: 28px;
    display: block;
    white-space: nowrap;
    cursor: pointer;
    position: relative;
    margin-right: 2.4rem;
  }

  .custom-tab-container .custom-tab-item.active a {
    font-weight: var(--font-bold);
    color: #000515;
  }

  .custom-tab-container .custom-tab-item a {
    font-weight: var(--font-regular);
    font-size: 14px;
    color: #999;
    -webkit-transition: all 0.3s linear;
    -o-transition: all 0.3s linear;
    transition: all 0.3s linear;
  }

  .custom-tab-container .custom-tab-item a:hover {
    color: #000515;
  }

  .custom-tab-container .custom-tab-item::after {
    content: "";
    display: block;
    height: 2px;
    width: 2%;
    background: transparent;
    position: absolute;
    left: 0;
    bottom: -2px;
    -webkit-transition: all 0.3s linear;
    -o-transition: all 0.3s linear;
    transition: all 0.3s linear;
  }

  .custom-tab-container .custom-tab-item.active::after {
    width: 100%;
    background: #000515;
  }

  @media only screen and (min-width: 500px) {
    .calc-flex-container.info {
      -webkit-box-orient: horizontal;
      -webkit-box-direction: normal;
      -ms-flex-direction: row;
      flex-direction: row;
      height: 50px;
      padding: 0 16px;
    }
  }

  @media only screen and (min-width: 1024px) {
    .calc-container-left {
      width: 45%;
    }

    .calc-container-right {
      width: 47%;
      margin-top: 0;
    }

    .calc-flex-container.info {
      -webkit-box-orient: horizontal;
      -webkit-box-direction: normal;
      -ms-flex-direction: row;
      flex-direction: row;
      height: 50px;
      padding: 0 16px;
    }
  }
`;
