import css from "styled-jsx/css";

export default css.global`
  /*
* Prefixed by https://autoprefixer.github.io
* PostCSS: v8.3.6,
* Autoprefixer: v10.3.1
* Browsers: last 4 version
*/
  .hero-section .content-wrapper {
    padding-bottom: 8rem;
  }

  .pricing-plan-tabs {
    margin-bottom: 3.2rem;
    background: #ffff;
    position: sticky;
    padding-top: 24px;
    top: 0px;
    z-index: 2;
  }

  .pricing-plan-tabs.xtend {
    margin-bottom: 0;
  }

  .pricing-plan-tabs.xtend li.is-active {
    border: 2px solid #000515;
    border-radius: 9px 9px 0 0;
    border-bottom: 0;
  }

  .pricing-plan-tabs.xtend li {
    transform: translateY(2px);
    margin: 0 1.6rem;
    position: relative;
  }

  .pricing-plan-tabs.xtend li img {
    display: none;
  }

  .pricing-plan-tabs.xtend li.is-active img.left-curve {
    width: 24px;
    position: absolute;
    z-index: 9999;
    bottom: -1px;
    left: -23px;
    display: initial;
  }

  .pricing-plan-tabs.xtend li.is-active img.right-curve {
    width: 24px;
    position: absolute;
    z-index: 999;
    bottom: -1px;
    right: -23px;
    display: initial;
  }

  .pricing-plan-tabs.xtend li .tag {
    display: flex;
    background-color: #6fcf97;
    padding-right: 1rem;
    padding-left: 1rem;
    border: 1px solid #6fcf97;
    border-radius: 32px;
    color: #000515;
    font-size: 1.1rem;
    font-weight: 700;
  }

  .pricing-plan-tabs.xtend ul {
    border-width: 2px;
    border-color: #000515;
  }

  .pricing-plan-tabs.xtend li.is-active a {
    border-bottom-color: transparent;
    font-weight: bold;
    position: relative;
    z-index: 666;
    background-color: #f5f5f5;
    border-radius: 9px 9px 0 0;
  }

  .pricing-plan-tabs.xtend li a {
    margin: 0;
    padding: 1.4rem 2rem;
  }

  .tabs a {
    font-size: 1.6rem;
    padding-bottom: 1.6rem;
    color: var(--grey-color);
    border-bottom-width: 0.4rem;
  }

  .tabs li.is-active a {
    border-bottom-color: var(--black-color);
    color: var(--black-color);
    font-weight: 700;
  }

  .tabs a:hover {
    border-bottom-color: transparent;
    color: var(--black-color);
  }

  .pricing-tab-content {
    display: none;
  }

  .pricing-tab-content.xtend {
    background-color: #f5f5f5;
    padding-top: 3.2rem;
  }

  .pricing-tab-content.is-opened {
    display: block;
  }

  .pricing-table-section.has-4.section-wrapper .content-wrapper.no-grid {
    display: flex;
    justify-content: space-between;
  }

  /* ==== Pricing Table Section Styles ==== */
  .pricing-table-section .content-wrapper {
    display: -ms-grid;
    display: grid;
    grid-gap: 1.6rem;
    -ms-grid-columns: 1fr;
    grid-template-columns: 1fr;
  }

  .pricing-table-section .pricing-column {
    border: 0.2rem solid #d7d7d7;
    border-radius: 1.6rem;
    position: relative;
    background: #fff;
    padding-bottom: 1rem;
  }

  .pricing-table-section .pricing-column-header {
    padding: 3.2rem 2.4rem;
    border-bottom: 0.2rem solid var(--border-color-primary);
    border-top-left-radius: 0.6rem;
    border-top-right-radius: 0.6rem;
    z-index: 1;
  }

  .pricing-table-section .pricing-column.for-subscription {
    border-color: #8329f0;
  }

  .pricing-table-section .pricing-column.for-enterprise {
    border-color: transparent;
  }

  .pricing-table-section .pricing-column.for-subscription .pricing-column-header {
    border-color: #8329f0;
    z-index: 1;
  }

  .pricing-table-section .pricing-column.for-enterprise .pricing-column-header {
    border: 0.2rem solid var(--border-color-primary);
    border-radius: 0.6rem;
  }

  .pricing-table-section .pricing-column-price {
    margin-bottom: 0;
  }

  .pricing-table-section .pricing-column-header .monthly-billing {
    margin-bottom: 1.2rem;
    font-size: 1.4rem;
    color: var(--grey-color);
  }

  .pricing-table-section .pricing-column-header .best-for {
    font-size: 1.4rem;
    margin-bottom: 2.4rem;
    min-height: 72px;
  }

  .pricing-table-section .pricing-column-info {
    margin-bottom: 2.4rem;
    line-height: 2.4rem;
  }

  .pricing-table-section .pricing-column-info.has-tag {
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

  .pricing-table-section .pricing-column-info .price-tag {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    background-color: #6fcf97;
    padding-right: 1.6rem;
    padding-left: 1.6rem;
    border: 1px solid #6fcf97;
    border-radius: 32px;
    font-size: 1.2rem;
    font-weight: 700;
  }

  .pricing-table-section .pricing-column-body {
    padding: 3.2rem 2rem 64px;
  }

  .pricing-table-section .pricing-column-body .pricing-feature {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    align-items: flex-start;
    margin-bottom: 2.4rem;
  }

  .pricing-table-section .pricing-column-body .pricing-feature:nth-child(n + 11) {
    display: none;
  }

  .pricing-table-section .pricing-column.ext .pricing-column-body .pricing-feature:nth-child(n + 9) {
    display: none;
  }

  .pricing-table-section .pricing-column.active {
    align-self: flex-start;
  }

  .pricing-table-section .pricing-column:not(.active) {
    align-self: flex-start;
    min-height: 1000px;
  }

  .pricing-table-section .pricing-column.active .pricing-column-body .pricing-feature:nth-child(n + 11) {
    display: flex;
  }

  .pricing-table-section .pricing-column-body .pricing-feature-list ~ .button {
    position: absolute;
    bottom: 15px;
    left: 6.5%;
    width: 87%;
    margin: 0 auto;
  }

  .pricing-table-section .pricing-column-body .pricing-feature.is-unavailable {
    color: #ee5253;
  }

  .pricing-table-section .pricing-column-body .pricing-feature.has-link {
    margin-bottom: 0;
  }

  .pricing-table-section .pricing-column-body img.pricing-feature-icon {
    transform: translateY(6px);
  }

  .pricing-table-section .pricing-feature.has-link .pricing-feature-icon {
    margin-top: 0.6rem;
  }

  .pricing-table-section .pricing-column-body .pricing-feature-head {
    font-weight: 700;
    margin-top: 1.6rem;
  }

  .pricing-table-section .pricing-column-body .pricing-feature-name {
    margin-left: 0.8rem;
  }

  .pricing-feature-name .tooltip-group {
    display: inline-block;
    vertical-align: middle;
  }

  .pricing-feature-name .tooltip-group:not(:hover) {
    z-index: 0;
  }

  .pricing-table-section .pricing-column-body .pricing-feature-link {
    font-size: 1.2rem;
  }

  .pricing-feature-name .tooltip-group.bottom:hover .tooltip-content {
    top: 3rem;
    left: 0%;
    transform: translateX(-47%);
  }

  .pricing-feature-name .tooltip-group.bottom .tooltip-content-ext {
    top: -0.6rem;
    transform: rotate(45deg);
    left: 48.5%;
  }

  /* ==== Fitler Comparison Table Section Styles ==== */
  .features-comparison-section {
    display: none;
  }

  .sign-up-cta-section.early-stage .content-wrapper {
    margin-top: 2rem;
    margin-bottom: 6rem;
  }

  /* ==== Usage Fee Section Styles ==== */
  .usage-fee-section .content-wrapper {
    padding: 4.8rem 0;
    /* display: grid; */
    -ms-grid-columns: 1fr;
    grid-template-columns: 1fr;
    grid-template-areas:
      "section-header "
      "usage-fee-wrapper";
  }

  .usage-fee-section .section-header {
    -ms-grid-row: 1;
    -ms-grid-column: 1;
    grid-area: section-header;
    margin-bottom: 4rem;
  }

  .usage-fee-section .usage-fee-wrapper {
    -ms-grid-row: 2;
    -ms-grid-column: 1;
    grid-area: usage-fee-wrapper;
    border: 0.1rem solid #cfd5e6;
    border-radius: 12px;
    padding: 2.4rem 2.4rem 2rem;
  }

  .usage-fee-section .usage-fee-wrapper.darkmode .input-group .select-option {
    padding: 0;
  }

  .usage-fee-section .usage-fee-wrapper.darkmode #react-select-2-listbox {
    background-color: #fff;
  }

  .usage-fee-section .usage-fee-wrapper.darkmode {
    background-color: #1b2027;
    /* background:#1a2632; */
    color: rgba(255, 255, 255, 0.911);
  }

  .usage-fee-section .usage-fee-wrapper .usage-fee-header {
    display: block;
  }

  .usage-fee-section .usage-fee-header .tabs ul {
    margin-bottom: 1.6rem;
  }

  .usage-fee-section .usage-fee-header .tabs ul {
    border-bottom-color: transparent;
  }

  .usage-fee-section .usage-fee-header .tabs a {
    font-size: 1.4rem;
    border-bottom-width: 0.2rem;
    padding-bottom: 0.8rem;
  }

  .usage-fee-section .darkmode .usage-fee-header .tabs a {
    color: rgba(255, 255, 255, 0.692);
  }

  .usage-fee-section .darkmode .usage-fee-header .tabs li.is-active a {
    border-color: #fff;
    color: #fff;
  }

  .usage-fee-section .usage-fee-header .tabs li.is-active a {
    font-weight: 700;
  }

  .usage-fee-section .usage-fee-header .usage-fee-options {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-flex: 0;
    -ms-flex-positive: 0;
    flex-grow: 0;
    width: auto;
    margin-bottom: 2.4rem;
  }

  /* .usage-fee-section .usage-fee-header .select-option {
  background-color: var(--black-color);
  border-color: var(--black-color);
  color: var(--white-color);
} */

  .usage-fee-section .usage-fee-header .select-option.for-country {
    width: 20rem;
    /* margin-right: 0.8rem; */
    -webkit-box-flex: 0;
    -ms-flex-positive: 0;
    flex-grow: 0;
  }

  .usage-fee-section .usage-fee-header .select-option.for-currency {
    width: 10rem;
  }

  .usage-fee-section .usage-fee-body {
    display: none;
  }

  .usage-fee-section .usage-fee-body.is-opened {
    display: block;
  }

  .usage-fee-section .usage-fee-body .usage-fee-row {
    display: -ms-grid;
    display: grid;
    -ms-grid-rows: 1fr 2.4rem 1fr;
    grid-template-rows: repeat(2, 1fr);
    grid-gap: 2.4rem;
    margin-bottom: 2.4rem;
  }

  .usage-fee-section .usage-fee-body .usage-fee-row:last-child {
    margin-bottom: 0rem;
  }

  .usage-fee-section .usage-fee-row .usage-fee-col {
    border-bottom: 0.1rem solid var(--border-color-primary);
  }

  .usage-fee-section .usage-fee-row:last-child .usage-fee-col:last-child {
    border-bottom: none;
  }

  .usage-fee-section .usage-fee-col .col-top,
  .usage-fee-section .usage-fee-col .col-bottom {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-pack: justify;
    -ms-flex-pack: justify;
    justify-content: space-between;
  }

  .usage-fee-section .usage-fee-col .col-top {
    margin-bottom: 0.4rem;
  }

  .usage-fee-section .usage-fee-col .col-bottom {
    margin-bottom: 1.6rem;
    color: var(--grey-color);
  }

  /* ==== Plans Calculator Section Styles ==== */
  .plan-calculator-section .content-wrapper {
    padding: 4.8rem 0;
    display: -ms-grid;
    display: grid;
    -ms-grid-columns: 1fr;
    grid-template-columns: 1fr;
    grid-template-areas:
      "section-header "
      "calculator-wrapper";
  }

  .plan-calculator-section .section-header {
    -ms-grid-row: 1;
    -ms-grid-column: 1;
    grid-area: section-header;
    margin-bottom: 4rem;
  }

  .plan-calculator-section .calculator-wrapper {
    -ms-grid-row: 2;
    -ms-grid-column: 1;
    grid-area: calculator-wrapper;
    border: 0.2rem solid var(--black-color);
    border-radius: 0.6rem;
  }

  .plan-calculator-section .calculator-header {
    border-bottom: 0.2rem solid var(--black-color);
    padding: 1.6rem 3.2rem;
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-orient: vertical;
    -webkit-box-direction: normal;
    -ms-flex-direction: column;
    flex-direction: column;
  }

  .plan-calculator-section .calculator-header .header-text {
    margin-bottom: 0.4rem;
  }

  .plan-calculator-section .calculator-body {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-orient: vertical;
    -webkit-box-direction: normal;
    -ms-flex-direction: column;
    flex-direction: column;
  }

  .plan-calculator-section .calculator-body .form-section {
    padding: 2.4rem 2.4rem 0;
  }

  .plan-calculator-section .calculator-body .input-group {
    margin-bottom: 2.4rem;
  }

  .plan-calculator-section .calculator-body .input-group:last-child {
    margin-bottom: 0;
  }

  .plan-calculator-section .calculator-body .input-text,
  .plan-calculator-section .calculator-body .static-content,
  .plan-calculator-section .calculator-body .select-option {
    height: 4rem;
  }

  .plan-calculator-section .calculator-body .static-content {
    width: 5.2rem;
  }

  .plan-calculator-section .calculator-body .input-text.static-right {
    width: calc(100% - 5.2rem);
    text-align: left;
  }

  .plan-calculator-section .calculator-body .calc-result-wrapper {
    background: var(--background-color-secondary);
    border-top: 0.2rem solid var(--black-color);
    border-bottom-right-radius: 0.6rem;
    margin-top: 2.4rem;
    font-size: 1.4rem;
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-orient: vertical;
    -webkit-box-direction: normal;
    -ms-flex-direction: column;
    flex-direction: column;
  }

  .plan-calculator-section .calc-result-wrapper .calc-result-wrapper-top {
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
    padding: 2.4rem 2.4rem 1.6rem;
  }

  .plan-calculator-section .calc-result-wrapper .calc-result-cta {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
  }

  .plan-calculator-section .calc-result-wrapper .calc-result-wrapper-bottom {
    height: 6.4rem;
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    border-top: 0.2rem solid var(--black-color);
    padding-left: 2.4rem;
    text-align: center;
  }

  .plan-calculator-section .calc-result-wrapper .calc-result-head {
    margin-bottom: 0.2rem;
  }

  .plan-calculator-section .calc-result-wrapper .calc-result {
    font-size: 2.8rem;
    font-weight: 700;
    margin-bottom: 0.8rem;
  }

  .plan-calculator-section .calc-result-wrapper .button {
    height: 3.6rem;
    margin-right: 0.8rem;
  }

  /* ==== Add-ons Section Styles ==== */
  .addons-section .content-wrapper {
    padding: 4.8rem 0;
    display: -ms-grid;
    display: grid;
    -ms-grid-columns: 1fr;
    grid-template-columns: 1fr;
    grid-template-areas:
      "section-header "
      "addons-wrapper";
  }

  .addons-section .section-header {
    -ms-grid-row: 1;
    -ms-grid-column: 1;
    grid-area: section-header;
    margin-bottom: 4rem;
  }

  .addons-section .addons-wrapper {
    -ms-grid-row: 2;
    -ms-grid-column: 1;
    grid-area: addons-wrapper;
    display: -ms-grid;
    display: grid;
    -ms-grid-columns: 1fr;
    grid-template-columns: repeat(1, 1fr);
    grid-gap: 2.4rem;
  }

  .addons-section .addons-wrapper .addon-block {
    border: 0.1rem solid var(--border-color-primary);
    border-radius: 0.6rem;
    padding: 1.6rem;
  }

  .addons-section .addon-block .addon-top {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-pack: justify;
    -ms-flex-pack: justify;
    justify-content: space-between;
    margin-bottom: 1.6rem;
  }

  .addons-section .addon-block .addon-price {
    text-align: right;
    margin-left: 2.4rem;
  }

  .addons-section .addon-block .addon-info {
    margin-bottom: 0.8rem;
  }

  /* ==== SMS Payments Section Styles ==== */
  .sms-payments-section {
    margin-bottom: 9.6rem;
  }

  .sms-payments-section .content-wrapper {
    background: var(--accent-blue);
    border-radius: 0.6rem;
    display: -ms-grid;
    display: grid;
    -ms-grid-columns: 1fr;
    grid-template-columns: 1fr;
    padding: 4rem 4rem 4.8rem;
    grid-template-areas:
      "sms-payments-head"
      "sms-payments-info";
  }

  .sms-payments-section .content-wrapper .sms-payments-head {
    -ms-grid-row: 1;
    -ms-grid-column: 1;
    grid-area: sms-payments-head;
    padding-bottom: 2rem;
    margin-bottom: 2.4rem;
    border-bottom: 0.1rem solid var(--border-color-button);
  }

  .sms-payments-section .content-wrapper .payment-networks {
    margin-top: 1.6rem;
    width: 100%;
  }

  .sms-payments-section .content-wrapper .sms-payments-info {
    -ms-grid-row: 2;
    -ms-grid-column: 1;
    grid-area: sms-payments-info;
  }

  .sms-payments-section .content-wrapper .sms-payments-info-top {
    font-family: var(--font-alt);
    color: var(--grey-color);
    font-size: 1.2rem;
    margin-bottom: 1.6rem;
  }

  .sms-payments-section .content-wrapper .sms-payments-info-bottom {
    line-height: 2.4rem;
  }

  .sms-payments-section .content-wrapper .sms-payments-info-buttons {
    margin-top: 2.4rem;
  }

  .sms-payments-section .content-wrapper .sms-payments-info-buttons .button {
    height: 3.6rem;
    margin-right: 0.8rem;
  }

  .pricing-column-price.section-header .tooltip-group {
    display: inline-block;
    vertical-align: bottom;
  }

  .pricing-column-price.section-header .tooltip-group.bottom .tooltip-content {
    top: 3.6rem;
    left: -19rem;
  }

  .pricing-column-price.section-header .tooltip-group.bottom .tooltip-content .tooltip-content-ext {
    left: 19.4rem;
    top: -0.5rem;
    transform: rotate(45deg);
  }

  .pricing-table-stand-alone {
    border: 0.1rem solid var(--border-color-primary);
    border-radius: 1.6rem;
    margin-bottom: 45px;
  }

  .pricing-table-stand-alone-header {
    padding: 16px 32px;
    text-align: center;
    font-weight: 700;
    border-bottom: 0.1rem solid var(--border-color-primary);
    position: sticky;
    top: 150px;
    background: #fff;
    border-top-left-radius: 1.6rem;
    border-top-right-radius: 1.6rem;
  }

  .pricing-table-stand-alone-main-row {
    display: flex;
    flex-wrap: wrap;
    border-bottom: 0.1rem solid var(--border-color-primary);
  }

  .pricing-table-stand-alone-main-row:last-child {
    border-bottom: 0rem solid var(--border-color-primary);
    border-bottom-left-radius: 1.6rem;
    border-bottom-right-radius: 1.6rem;
  }

  .pricing-table-stand-alone-main-row:nth-child(odd),
  .pricing-table-stand-alone-main-row:nth-child(even) {
    background: #fff;
  }

  .pricing-table-stand-alone-main-row .pricing-table-stand-alone-row:nth-child(1) {
    background: #fff;
  }

  .pricing-table-stand-alone-main-row .pricing-table-stand-alone-row:nth-child(2) {
    background: #f5f5f5;
  }

  .pricing-table-stand-alone-row {
    width: 100%;
    display: flex;
    background-color: ÷#f5f5f5;
  }

  .pricing-table-stand-alone-row:nth-child(odd):last-child,
  .pricing-table-stand-alone-row:nth-child(even):last-child {
    border-bottom: 0;
  }

  .pricing-table-stand-alone-main-row .pricing-table-stand-alone-row:nth-child(1) {
    border-bottom: 0.1rem solid var(--border-color-primary);
  }

  .pricing-table-stand-alone-row:nth-child(odd) .pricing-table-stand-alone-cell-sm {
    border-right: 0.1rem solid var(--border-color-primary);
  }

  .pricing-table-stand-alone-cell-lg {
    height: 53px;
    padding: 0 32px;
    display: flex;
    flex: 1;
    align-items: center;
  }

  .pricing-table-check-mark {
    width: 18px;
  }

  .pricing-table-stand-alone-cell-sm {
    width: 60px;
    display: flex;
    align-items: center;
    height: 53px;
    justify-content: center;
    border-left: 0.1rem solid var(--border-color-primary);
  }

  .price-custom-container {
    display: grid;
    grid-template-columns: 1fr;
    grid-gap: 24px;
    margin-top: 32px;
    margin-bottom: 48px;
  }

  .price-custom-container-left .button.is-green {
    background-color: rgb(111, 207, 151);
    font-weight: 700;
    color: #000515;
  }

  .price-custom-container-left .button.is-green:hover {
    background-color: rgb(107, 241, 163);
  }

  .price-custom-container-left {
    max-width: 100%;
    background: #1a2632;
    padding: 46px 32px;
    border-radius: 16px;
    border: 2px solid #ededed;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
  }

  .price-custom-container-right {
    border: 2px solid var(--border-color-primary);
    display: flex;
    justify-content: center;
    align-items: center;
    width: 100%;
    border-radius: 16px;
  }

  .price-custom-container-right-inner {
    width: 100%;
    padding: 30px 40px 20px 40px;
    background: #fff;
    border-radius: 14px;
  }

  .price-custom-container-right-inner h4 {
    font-size: 16px;
    font-weight: 700;
    color: #000515;
    margin-bottom: 8px;
    font-family: "Sharp grotesk";
  }

  .price-custom-container-right-inner .button.is-grey {
    background: #f2f2f2;
    margin-top: 28px;
    border: 1px solid #bdbdbd;
  }

  .price-custom-container-right-inner p {
    color: #454545;
    margin-bottom: 42px;
  }

  .price-header-label {
    font-size: 18px;
    font-weight: 700;
    color: #fff;
  }

  .price-header {
    font-size: 48px;
    font-weight: 700;
    margin-top: 2px;
    margin-bottom: 40px;
    color: #fff;
  }

  .price-txt-info {
    margin-top: 40px;
  }

  .price-txt-info h4 {
    font-weight: 700;
    margin-bottom: 16px;
    color: #fff;
  }

  .price-custom-container-left p {
    margin: 10px 0 0 0;
    color: #ffffff;
  }

  .price-header .price-header-sm {
    font-size: 20px;
    font-weight: 700;
  }

  .price-custom-container-item {
    padding: 0px 0px 8px;
    display: flex;
    align-items: center;
    font-size: 14px;
  }

  .price-custom-container-item img {
    width: 16px;
  }

  .price-custom-container-item .price-custom-text {
    display: flex;
    align-items: center;
  }

  .price-custom-container-list {
    display: grid;
    grid-template-columns: 1fr;
    row-gap: 18px;
    column-gap: 32px;
  }

  .price-custom-container-list .price-custom-container-item:nth-child(n + 6) {
    display: none;
  }

  .price-custom-container.expanded .price-custom-container-list .price-custom-container-item:nth-child(n) {
    display: flex !important;
  }

  .price-custom-container.expanded {
    align-items: flex-start;
  }

  .price-custom-container.expanded .price-custom-container-left {
    min-height: 480px;
    position: sticky;
    top: 174px;
  }

  .pricing-table-section.has-4.section-wrapper .tag {
    display: flex;
    background-color: #fff;
    padding-right: 1.6rem;
    padding-left: 1.6rem;
    border: 1px solid #21965454;
    border-radius: 5px;
    color: #000515;
    height: 2.6rem;
    font-size: 1.2rem;
    font-weight: 700;
  }

  .pricing-table-section.has-4.section-wrapper .tag .has-text-gr {
    color: #219653;
  }

  @media screen and (min-width: 420px) {
    .usage-fee-section .content-wrapper {
      display: -ms-grid;
      display: grid;
    }

    .pricing-plan-tabs.xtend li a {
      min-width: 201px;
    }
  }

  /* ==== Media Queries Styles ==== */
  @media screen and (min-width: 768px) {
    .sms-payments-section .content-wrapper .payment-networks {
      width: 80%;
    }

    .usage-fee-section .usage-fee-body .usage-fee-row {
      -ms-grid-rows: auto;
      grid-template-rows: auto;
      -ms-grid-columns: 1fr 2.4rem 1fr;
      grid-template-columns: repeat(2, 1fr);
    }

    .usage-fee-section .usage-fee-body .usage-fee-row > *:nth-child(1) {
      -ms-grid-row: 1;
      -ms-grid-column: 1;
    }

    .usage-fee-section .usage-fee-body .usage-fee-row > *:nth-child(2) {
      -ms-grid-row: 1;
      -ms-grid-column: 3;
    }

    .usage-fee-section .usage-fee-row:last-child .usage-fee-col {
      border-bottom: none;
    }

    .plan-calculator-section .calculator-body {
      -webkit-box-orient: horizontal;
      -webkit-box-direction: normal;
      -ms-flex-direction: row;
      flex-direction: row;
      -ms-flex-wrap: wrap;
      flex-wrap: wrap;
    }

    .plan-calculator-section .calculator-body .form-section {
      width: 50%;
    }

    .plan-calculator-section .calculator-body .form-section:nth-child(1) {
      padding-right: 1.2rem;
    }

    .plan-calculator-section .calculator-body .form-section:nth-child(2) {
      padding-left: 1.2rem;
    }

    .plan-calculator-section .calculator-body .calc-result-wrapper {
      width: 100%;
    }

    .addons-section .addon-block .addon-bottom {
      display: -webkit-box;
      display: -ms-flexbox;
      display: flex;
      -webkit-box-pack: justify;
      -ms-flex-pack: justify;
      justify-content: space-between;
    }

    .addons-section .addon-block .addon-info {
      margin-bottom: 0;
      max-width: 68%;
      margin-right: 1.6rem;
    }

    .price-custom-container {
      display: grid;
      grid-template-columns: 325px auto;
    }

    .price-custom-container-left {
      max-width: 325px;
    }
  }

  @media screen and (min-width: 960px) {
    .pricing-table-stand-alone-row {
      width: 50%;
    }

    .pricing-table-stand-alone-main-row .pricing-table-stand-alone-row:nth-child(1) {
      border-bottom: 0rem solid var(--border-color-primary);
    }

    .pricing-table-stand-alone-main-row:nth-child(odd) .pricing-table-stand-alone-row {
      background: #fff;
    }

    .pricing-table-stand-alone-main-row:nth-child(even) .pricing-table-stand-alone-row {
      background: #f5f5f5;
    }

    /* .pricing-table-stand-alone-main-row:nth-child(even) 
.pricing-table-stand-alone-row:nth-child(1){
  background: #fff;
}


.pricing-table-stand-alone-main-row:nth-child(even) 
.pricing-table-stand-alone-row:nth-child(2){
  background: #f5f5f5;
} */
  }

  @media screen and (min-width: 1024px) {
    .hero-section .content-wrapper {
      padding-bottom: 11rem;
    }

    @media only screen and (min-width: 1164px) {
      .pricing-plan-tabs {
        top: 64px;
      }

      .pricing-table-section.for-individuals .content-wrapper {
        -ms-grid-columns: 10rem 2.4rem 1fr 2.4rem 1fr 2.4rem 10rem;
        grid-template-columns: 10rem 1fr 1fr 10rem;
        grid-template-areas: ". col-1 col-2 . ";
      }

      .pricing-table-section.for-individuals .pricing-column:nth-child(1) {
        grid-area: col-1;
      }

      .pricing-table-section.for-individuals .pricing-column:nth-child(2) {
        grid-area: col-2;
      }

      .pricing-table-section.has-3 .content-wrapper {
        -ms-grid-columns: 1fr 2.4rem 1fr 2.4rem 1fr;
        grid-template-columns: repeat(3, 1fr);
      }

      .pricing-table-section.has-4 .content-wrapper {
        -ms-grid-columns: 1fr 2.4rem 1fr 2.4rem 1fr 2.4rem 1fr;
        grid-template-columns: repeat(4, 1fr);
      }

      .pricing-table-section .pricing-column-header {
        position: sticky;
        top: 7rem;
        border-radius: 16px 16px 0 0;
        background: var(--white-color);
      }

      /* Fitler Comparison Table Section Styles*/
      .features-comparison-section {
        display: block;
      }

      .features-comparison-section .content-wrapper {
        padding: 8rem 0;
      }

      .features-comparison-section .features-comparison-accordion {
        border: 0.2rem solid var(--border-color-primary);
        border-radius: 0.6rem;
        -webkit-transition: all 140ms ease-in-out 0s;
        -o-transition: all 140ms ease-in-out 0s;
        transition: all 140ms ease-in-out 0s;
      }

      .features-comparison-section .features-comparison-table-trigger {
        height: 4.8rem;
        display: -webkit-box;
        display: -ms-flexbox;
        display: flex;
        -webkit-box-align: center;
        -ms-flex-align: center;
        align-items: center;
        -webkit-box-pack: center;
        -ms-flex-pack: center;
        justify-content: center;
        font-weight: 700;
        -webkit-transition: all 140ms ease-in-out 0s;
        -o-transition: all 140ms ease-in-out 0s;
        transition: all 140ms ease-in-out 0s;
      }

      .features-comparison-section .features-comparison-table-trigger:hover {
        background: rgba(27, 32, 39, 0.02);
        cursor: pointer;
      }

      .features-comparison-section .features-comparison-table-trigger .fa-chevron-down {
        font-size: 1.2rem;
        margin-top: 0.4rem;
        margin-left: 0.4rem;
      }

      .features-comparison-section .features-comparison-table {
        border-top: 0.2rem solid var(--border-color-primary);
        height: 0;
        overflow: hidden;
        opacity: 0;
        -webkit-transition: opacity 0.3s linear;
        -o-transition: opacity 0.3s linear;
        transition: opacity 0.3s linear;
      }

      .features-comparison-section .features-comparison-table.active {
        height: auto;
        overflow: visible;
        opacity: 1;
      }

      .features-comparison-section .features-comparison-tr {
        display: -ms-grid;
        display: grid;
        grid-gap: 0;
        -ms-grid-columns: 3fr 0 2fr 0 2fr 0 2fr 0 2fr;
        grid-template-columns: 3fr 2fr 2fr 2fr 2fr;
        -webkit-box-align: center;
        -ms-flex-align: center;
        align-items: center;
      }

      .features-comparison-section .features-comparison-tr.has-3 {
        display: -ms-grid;
        display: grid;
        grid-gap: 0;
        -ms-grid-columns: 3fr 0 2fr 0 2fr 0 2fr;
        grid-template-columns: 3fr 2fr 2fr 2fr;
        -webkit-box-align: center;
        -ms-flex-align: center;
        align-items: center;
      }

      .features-comparison-section .features-comparison-tr.for-header {
        position: sticky;
        top: 16rem;
        background: var(--white-color);
      }

      .features-comparison-section .features-comparison-tr:nth-child(even) {
        background: var(--background-color-primary);
      }

      .features-comparison-section .features-comparison-th,
      .features-comparison-section .features-comparison-td {
        display: -webkit-box;
        display: -ms-flexbox;
        display: flex;
        -webkit-box-align: center;
        -ms-flex-align: center;
        align-items: center;
      }

      .features-comparison-section .features-comparison-th:not(:last-child),
      .features-comparison-section .features-comparison-td:not(:last-child) {
        border-right: 0.2rem solid var(--border-color-primary);
      }

      .features-comparison-section .features-comparison-th {
        height: 6.4rem;
        font-weight: 700;
        border-bottom: 0.2rem solid var(--border-color-primary);
      }

      .features-comparison-section .features-comparison-td {
        min-height: 4.8rem;
      }

      .features-comparison-section .features-comparison-th.for-title,
      .features-comparison-section .features-comparison-td.for-title {
        -webkit-box-pack: start;
        -ms-flex-pack: start;
        justify-content: flex-start;
        padding-left: 3.2rem;
      }

      .features-comparison-section .features-comparison-th.for-plan,
      .features-comparison-section .features-comparison-td.for-plan {
        -webkit-box-pack: center;
        -ms-flex-pack: center;
        justify-content: center;
        padding-left: 0.8rem;
        padding-right: 0.8rem;
        text-align: center;
      }

      .features-comparison-section .features-comparison-td.for-plan .pricing-feature-icon {
        height: 1.7rem;
      }

      .features-comparison-section .features-comparison-tr.features-cta {
        background: var(--white-color);
        border-bottom-left-radius: 0.6rem;
        border-bottom-right-radius: 0.6rem;
      }

      .features-comparison-section .features-comparison-tr.features-cta .features-comparison-td {
        height: 8.8rem;
      }

      .features-comparison-section .features-comparison-tr.features-cta .features-comparison-td.for-plan {
        border-top: 0.2rem solid var(--border-color-primary);
      }

      /* Usage Fee Section Styles */
      .usage-fee-section .usage-fee-wrapper .usage-fee-header {
        -webkit-box-orient: horizontal;
        -webkit-box-direction: normal;
        -ms-flex-direction: row;
        flex-direction: row;
        -webkit-box-pack: justify;
        -ms-flex-pack: justify;
        justify-content: space-between;
        -webkit-box-align: center;
        -ms-flex-align: center;
        align-items: center;
        margin-bottom: 1.6rem;
      }

      /* Plans Calculator Section Styles */
      .plan-calculator-section .content-wrapper {
        -ms-grid-columns: 6fr 6fr;
        grid-template-columns: 6fr 6fr;
        grid-template-areas:
          "section-header section-header ."
          "calculator-wrapper calculator-wrapper calculator-wrapper";
      }

      .plan-calculator-section .calculator-header {
        -webkit-box-orient: horizontal;
        -webkit-box-direction: normal;
        -ms-flex-direction: row;
        flex-direction: row;
        -webkit-box-pack: justify;
        -ms-flex-pack: justify;
        justify-content: space-between;
      }

      .plan-calculator-section .calculator-header .header-text {
        margin-bottom: 0;
      }

      .plan-calculator-section .calculator-body {
        display: -ms-grid;
        display: grid;
        grid-gap: 6rem;
        -ms-grid-columns: 4fr 6rem 4fr 6rem 6fr;
        grid-template-columns: 4fr 4fr 6fr;
        padding-left: 3.2rem;
      }

      .plan-calculator-section .calculator-body .form-section {
        padding: 2.4rem 0 4rem;
        width: auto;
      }

      .plan-calculator-section .calculator-body .form-section:nth-child(1),
      .plan-calculator-section .calculator-body .form-section:nth-child(2) {
        padding-left: 0;
        padding-right: 0;
      }

      .plan-calculator-section .calculator-body .input-group {
        margin-bottom: 3.2rem;
        display: block;
      }

      .plan-calculator-section .calculator-body .calc-result-wrapper {
        border-top: none;
        border-left: 0.2rem solid var(--black-color);
        margin-top: 0;
      }

      .plan-calculator-section .calc-result-wrapper .calc-result-wrapper-top {
        -webkit-box-align: start;
        -ms-flex-align: start;
        align-items: flex-start;
        padding-left: 3.2rem;
      }

      .plan-calculator-section .calc-result-wrapper .calc-result-head {
        font-size: 1.6rem;
      }

      .plan-calculator-section .calc-result-wrapper .calc-result-wrapper-bottom {
        padding-left: 3.2rem;
      }

      .plan-calculator-section .calc-result-wrapper .calc-result-cta {
        -webkit-box-orient: horizontal;
        -webkit-box-direction: normal;
        -ms-flex-direction: row;
        flex-direction: row;
      }

      .plan-calculator-section .calc-result-wrapper .button {
        margin-bottom: 0;
        margin-right: 0.8rem;
      }

      /* SMS Payments Section Styles*/
      .sms-payments-section .content-wrapper {
        -ms-grid-columns: 6fr 6fr;
        grid-template-columns: 6fr 6fr;
        padding: 8rem 0;
        -webkit-box-align: center;
        -ms-flex-align: center;
        align-items: center;
        grid-template-areas: "sms-payments-head sms-payments-info";
      }

      .sms-payments-section .content-wrapper .sms-payments-head {
        -ms-grid-row: 1;
        -ms-grid-column: 1;
        grid-area: sms-payments-head;
        padding: 2.4rem 2.4rem 2.4rem 4.8rem;
        border-right: 0.1rem solid var(--border-color-button);
        border-bottom: none;
        text-align: left;
      }

      .sms-payments-section .content-wrapper .payment-networks {
        width: 72%;
      }

      .sms-payments-section .content-wrapper .sms-payments-info {
        -ms-grid-row: 2;
        -ms-grid-column: 1;
        grid-area: sms-payments-info;
        padding: 2.4rem 6.4rem 1.6rem;
      }

      @media screen and (min-width: 1024px) {
        .sms-payments-section .content-wrapper .sms-payments-head {
          -ms-grid-row: 1;
          -ms-grid-column: 1;
        }

        .sms-payments-section .content-wrapper .sms-payments-info {
          -ms-grid-row: 1;
          -ms-grid-column: 2;
        }
      }

      .sms-payments-section .content-wrapper .sms-payments-info-top {
        font-family: var(--font-alt);
        color: var(--grey-color);
        font-size: 1.2rem;
        margin-bottom: 2.4rem;
      }

      /* Addons Section Styles*/
      .addons-section .addons-wrapper {
        -ms-grid-columns: 1fr 2.4rem 1fr;
        grid-template-columns: repeat(2, 1fr);
      }

      .plan-calculator-section .content-wrapper > .section-header {
        -ms-grid-row: 1;
        -ms-grid-column: 1;
      }

      .plan-calculator-section .content-wrapper > .section-header {
        -ms-grid-row: 1;
        -ms-grid-column: 1;
      }

      .plan-calculator-section .calculator-wrapper {
        -ms-grid-row: 2;
        -ms-grid-column: 1;
        -ms-grid-column-span: 2;
      }

      .plan-calculator-section .content-wrapper > .section-header {
        -ms-grid-row: 1;
        -ms-grid-column: 1;
      }

      .sms-payments-section .content-wrapper .sms-payments-head {
        -ms-grid-row: 1;
        -ms-grid-column: 1;
      }

      .sms-payments-section .content-wrapper .sms-payments-info {
        -ms-grid-row: 1;
        -ms-grid-column: 2;
      }
    }

    @media screen and (min-width: 1024px) {
      .pricing-table-section.for-individuals .pricing-column:nth-child(1) {
        -ms-grid-row: 1;
        -ms-grid-column: 3;
      }

      .pricing-table-section.for-individuals .pricing-column:nth-child(2) {
        -ms-grid-row: 1;
        -ms-grid-column: 5;
      }

      .price-custom-container-list {
        grid-template-columns: 1fr 1fr;
      }

      .price-custom-container-list .price-custom-container-item:nth-child(n) {
        display: flex;
      }

      .price-custom-container-list .price-custom-container-item:nth-child(n + 11) {
        display: none;
      }
    }
  }

  @media only screen and (min-width: 1164px) {
    .pricing-plan-tabs {
      top: 80px;
    }
  }

  .usage-fee-table-row {
    display: flex;
    border-bottom: 1px solid #cfd5e6;
    min-height: 55px;
  }

  .darkmode .usage-fee-table-row {
    border-bottom: 1px solid #62676d96;
  }

  .darkmode .usage-fee-table-row.header {
    border-color: #ffffffa1;
  }

  .darkmode .input-group .select-option {
    border: 1px solid rgba(255, 255, 255, 0.123) !important;
    outline: none;
  }

  .darkmode .input-group .select-option:focus {
    border: 2px solid rgba(255, 255, 255, 0.273) !important;
    outline: none;
  }

  .usage-fee-table-row.header {
    border-color: #4f4f4f;
  }
  .usage-fee-table-row:last-child {
    border: 0;
  }

  .usage-fee-table-row.header .usage-fee-table-cell {
    font-weight: var(--font-medium);
    font-family: "Sharp grotesk";
  }

  .usage-fee-table-cell {
    width: 20%;
    padding: 0 16px 0 0;
    display: flex;
    align-items: center;
  }

  .usage-fee-table-cell.is-fullwidth {
    width: 80%;
  }

  .usage-fee-table.three .usage-fee-table-row .usage-fee-table-cell {
    width: 33.3%;
  }

  .usage-fee-table.four .usage-fee-table-row .usage-fee-table-cell {
    width: 25%;
  }

  .usage-fee-section .usage-fee-wrapper .tabs li:last-child a {
    margin-right: 0;
  }

  @media only screen and (max-width: 1130px) {
    .usage-fee-wrapper .usage-fee-wrapper-inner {
      min-width: 960px;
    }
    .usage-fee-wrapper {
      overflow: auto;
    }
  }
`;
