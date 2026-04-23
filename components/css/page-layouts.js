import css from "styled-jsx/css";

export default css.global`
  .hero-section .content-wrapper {
    padding-bottom: 12.6rem;
  }

  .hero-section .content-wrapper.has-vector-img {
    padding-bottom: 0.6rem !important;
  }

  .hero-section .hero-section-media {
    height: auto;
  }

  .hero-section-media.has-bg {
    height: auto;
    width: 100%;
    background: #f5f5f5;
    padding-top: 4rem;
    padding-bottom: 4rem;
    text-align: center;
  }

  .hero-section-media.has-bg img {
    border: 3px solid #000515;
    border-radius: 25px;
    filter: drop-shadow(0px 0px 24px rgba(27, 32, 39, 0.1));
  }

  .hero-section-media.has-bg {
    height: auto;
    width: 100%;
    background: #f5f5f5;
    padding-top: 8rem;
    padding-bottom: 8rem;
  }

  .hero-section .hero-section-media.sms-counter-input .input-textarea {
    height: 28rem;
  }

  .hero-section .counter-stats-wrapper {
    display: flex;
    flex-direction: column;
  }

  .hero-section .counter-stats-card {
    border: 0.1rem solid var(--border-color-primary);
    background: var(--background-color-primary);
    border-radius: 0.6rem;
    padding: 1.6rem;
    width: 100%;
    margin-bottom: 1.6rem;
  }

  .hero-section .counter-stats-card .counter-stats-header {
    font-size: 1.6rem;
    font-weight: var(--font-bold);
  }

  .hero-section .counter-stats-card .counter-stats {
    font-size: 3.6rem;
  }

  .hero-section .counter-stats-card .counter-stats.has-exceeded {
    color: var(--accent-color-two);
  }

  .hero-section .hero-button-wrapper {
    display: flex;
    flex-direction: column;
  }

  .hero-section .hero-button-wrapper .button:first-child {
    margin-bottom: 1.6rem;
  }

  .hero-section.is-centered .content-wrapper {
    grid-template-columns: 1fr;
    justify-content: center;
    text-align: center;
    grid-template-areas:
      "hero-section-media"
      "hero-section-text";
  }

  .hero-section.is-centered.has-screenshot .content-wrapper {
    grid-template-areas:
      "hero-section-text"
      "hero-section-media";
  }

  .hero-section.is-centered .hero-section-media img {
    width: 64%;
  }

  .hero-section.is-centered.has-screenshot .hero-section-media .mockup-media {
    width: 100%;
    border: 1px solid var(--grey-black);
    filter: drop-shadow(0px 0px 24px rgba(27, 32, 39, 0.1));
    border-radius: 12px;
    margin-top: 7rem;
  }

  .hero-section.is-centered .hero-section-text {
    text-align: center;
  }

  .hero-section.is-centered .hero-section-text .headline {
    margin-left: auto;
    margin-right: auto;
    line-height: 8.5rem;
  }

  .hero-section.is-dark {
    background: var(--background-color-dark);
    color: var(--white-color);
  }

  .hero-section.for-alternative {
    background: var(--accent-blue);
  }

  .hero-section.for-resources {
    background: #f5f5f5;
  }

  .hero-section.has-tabs {
    margin-bottom: 6.4rem;
  }

  .hero-section.has-tabs .content-wrapper {
    padding-bottom: 11.2rem;
  }

  .tabs a {
    font-size: 1.4rem;
    padding-bottom: 1.6rem;
    color: var(--black-color);
    border-bottom-width: 0.4rem;
  }

  .features-section {
    padding: 7rem 0;
  }

  .features-section .features-section-header {
    font-size: 3.2rem;
    line-height: 4rem;
    margin-bottom: 2.6rem;
    font-weight: var(--font-bold);
    text-align: center;
    margin: 1.6rem auto 4rem;
    color: #ffffff;
  }

  .section-wrapper.features-section {
    padding-top: 5rem;
    padding-bottom: 9rem;
  }

  .section-wrapper.features-section {
    padding-top: 5rem;
    padding-bottom: 9rem;
    background: #000515;
    margin-bottom: 8rem;
  }

  .section-wrapper.features-section.yellow-bg {
    background: var(--yellow-mustard);
  }

  .section-wrapper.features-section.extended {
    padding-top: 8rem;
    margin-bottom: 8rem;
    padding-bottom: 11rem;
    background-color: #fafafa;
  }

  .features-section .tabs a {
    color: var(--grey-lite);
    margin-right: 1.9em;
  }

  .features-section.yellow-bg .tabs a {
    color: #000515;
  }

  .features-section .features-section-tab {
    width: 100%;
    margin-bottom: 4rem;
  }

  .features-section .features-tab-content {
    display: grid;
    grid-template-columns: repeat(1, 1fr);
    grid-gap: 2.4rem;
    opacity: 0;
    height: 0;
    overflow: hidden;
    transition: all 0.3s linear;
    color: #fff;
  }

  .features-section .features-tab-content.active {
    opacity: 1;
    height: auto;
    overflow: unset;
  }

  .features-section .section-wrapper {
    margin-top: 6rem;
    margin-bottom: 6rem;
  }

  .features-tab-content .features-tab-heading {
    font-size: 1.6rem;
    font-weight: var(--font-black);
    padding-bottom: 1rem;
  }

  .features-section.lite-blue-bg .features-tab-content .features-tab-heading {
    color: #fff;
  }

  .features-tab-content .features-tab-item {
    margin-bottom: 2rem;
    margin-top: 2rem;
  }

  .features-section .tabs li a {
    color: #fff;
  }

  .features-section .tabs li.is-active a {
    border-bottom-color: #6ece9d;
    color: #fff;
    font-weight: var(--font-medium);
    transition: font-weight 0.3s linear;
  }

  .features-section.lite-blue-bg .tabs li.is-active a {
    color: #fff;
    border-bottom-color: #6ece9d;
    font-weight: 700;
  }

  .tabs .is-active a {
    border-bottom-color: var(--primary-color);
    color: var(--primary-color);
  }

  .hero-section .tabs a {
    color: #d4d4d8;
  }

  .hero-section .tabs .is-active a {
    border-bottom-color: var(--white-color);
    color: var(--white-color);
  }

  .hero-section .tabs a:hover {
    color: var(--white-color);
  }

  /* ==== Highlighted Features Section Styles ==== */
  .highlighted-features-section .content-wrapper {
    padding-bottom: 3.2rem;
    display: grid;
    grid-gap: 0.4rem;
    grid-template-columns: 1fr;
    grid-template-areas:
      "section-header "
      "feature-preview"
      "nav-indicators"
      "feature-preview-nav";
  }

  .highlighted-features-section .section-header {
    grid-area: section-header;
    margin-bottom: 4rem;
  }

  .highlighted-features-section .feature-preview {
    grid-area: feature-preview;
    height: auto;
    margin-bottom: 2.4rem;
    position: relative;
  }

  .highlighted-features-section .feature-preview .feature-preview-item {
    position: absolute;
    height: 0;
    overflow: hidden;
    opacity: 0;
    -webkit-transition: all 0.4s cubic-bezier(0.215, 0.61, 0.355, 1) 0s;
    -moz-transition: all 0.4s cubic-bezier(0.215, 0.61, 0.355, 1) 0s;
    -ms-transition: all 0.4s cubic-bezier(0.215, 0.61, 0.355, 1) 0s;
    -o-transition: all 0.4s cubic-bezier(0.215, 0.61, 0.355, 1) 0s;
    transition: all 0.4s cubic-bezier(0.215, 0.61, 0.355, 1) 0s;
  }

  .highlighted-features-section .feature-preview .feature-preview-item.is-active {
    height: 100%;
    opacity: 1;
  }

  .highlighted-features-section .feature-preview .feature-preview-img {
    border-radius: 0.6rem;
  }

  .highlighted-features-section .feature-preview-nav {
    grid-area: feature-preview-nav;
  }

  .highlighted-features-section .nav-indicator-wrapper {
    grid-area: nav-indicators;
  }

  .highlighted-features-section .feature-preview-nav .nav-item {
    padding: 3.2rem 4rem;
    border-bottom: 0.1rem solid var(--border-color-primary);
    border-radius: 0.6rem;
    transition: height 300ms ease-in-out 0s, padding 300ms ease-in-out 0s;
  }

  .highlighted-features-section .feature-preview-nav .nav-item:first-child {
    border-top: 0.1rem solid var(--border-color-primary);
  }

  .highlighted-features-section .feature-preview-nav .nav-item:hover {
    cursor: pointer;
    background-color: var(--background-color-primary);
  }

  .highlighted-features-section .feature-preview-nav .nav-item.is-active,
  .highlighted-features-section .feature-preview-nav .nav-item.is-active:hover {
    background-color: var(--background-color-dark);
    color: var(--white-color);
    border-bottom-color: var(--background-color-dark);
  }

  .highlighted-features-section .feature-preview-nav .nav-item.is-active {
    padding: 4rem;
  }

  .highlighted-features-section .feature-preview-nav .nav-heading {
    text-transform: capitalize;
    font-weight: var(--font-bold);
    font-size: 1.6rem;
  }

  .highlighted-features-section .nav-item.is-active .nav-heading {
    font-weight: var(--font-bold);
    margin-bottom: 0.8rem;
  }

  .highlighted-features-section .feature-preview-nav .nav-info {
    line-height: 2.4rem;
    transition: height 250ms ease-in-out 0s;
    overflow: hidden;
    height: 0;
  }

  .highlighted-features-section .nav-item.is-active .nav-info {
    height: auto;
  }

  .highlighted-features-section .nav-indicator-wrapper {
    display: flex;
    padding-top: 2.4rem;
    justify-content: center;
  }

  .highlighted-features-section .nav-indicator {
    margin-right: 1.6rem;
    width: 1rem;
    height: 1rem;
    background: var(--border-color-button);
    border-radius: 50%;
    transition: all 140ms ease-in-out;
  }

  .highlighted-features-section .nav-indicator:last-child {
    margin-right: 0;
  }

  .highlighted-features-section .nav-indicator.is-active {
    background: var(--background-color-dark);
  }

  /* ==== Feature Showcase Section Styles ==== */
  .feature-showcase-section .content-wrapper {
    padding: 3.2rem 0 3.2rem;
    display: grid;
    grid-gap: 3.2rem;
    grid-template-columns: 1fr;
    grid-template-areas:
      "feature-showcase-media"
      "feature-showcase-info";
  }

  .feature-showcase-section .feature-showcase-media {
    grid-area: feature-showcase-media;
    height: auto;
  }

  .feature-showcase-section .feature-showcase-info {
    grid-area: feature-showcase-info;
  }

  .feature-showcase-section.info-duo .feature-showcase-info {
    grid-area: auto;
    text-align: left;
    align-items: center;
  }

  .feature-showcase-section .feature-showcase-info .showcase-icon {
    height: 5rem;
    margin-bottom: 1.4rem;
  }

  .feature-showcase-section .feature-showcase-info .feature-showcase-headline {
    font-size: 3.2rem;
    line-height: 4rem;
    font-weight: var(--font-black);
    margin-bottom: 1.6rem;
  }

  .feature-showcase-section .feature-showcase-info .feature-showcase-details {
    line-height: 2.4rem;
    display: flex;
  }

  .feature-showcase-section .feature-showcase-info .feature-showcase-details.has-checkmark {
    margin-bottom: 1.6rem;
    display: flex;
  }

  .feature-showcase-section .feature-showcase-details.has-checkmark svg {
    margin-top: 0.7rem;
    margin-right: 0.6rem;
    flex-shrink: 0;
  }

  .feature-showcase-section .feature-showcase-details.has-checkmark strong {
    color: var(--black-color);
  }

  .feature-showcase-section .tagline,
  .comparison-section .tagline {
    font-size: 1.3rem;
    text-transform: uppercase;
    font-variant: small-caps;
    color: var(--grey-color);
    margin-bottom: 1.8rem;
  }

  .feature-showcase-section .tagline span,
  .comparison-section .tagline span {
    text-transform: lowercase;
    font-variant: normal;
  }

  .feature-showcase-section .feature-showcase-info .feature-showcase-details svg {
    min-width: 14px;
    margin-top: 0.8rem;
    margin-right: 1.3rem;
  }

  .feature-showcase-section .feature-showcase-btn-container {
    display: flex;
    margin-top: 2.8rem;
    flex-direction: column;
    align-items: center;
  }

  /* ==== Sign Up CTA (colored) Section Styles ==== */
  .sign-up-cta-section.is-colored .content-wrapper {
    margin-bottom: 6.4rem;
    color: var(--black-color);
    text-align: left;
    background: var(--accent-blue);
  }

  .sign-up-cta-section.is-colored .content-wrapper {
    margin-bottom: 6.4rem;
    color: var(--black-color);
    text-align: left;
    background: var(--pinkish-brown);
  }

  .sign-up-cta-section.is-colored .cta-btn-wrapper .cta-btn {
    color: var(--white-color);
    width: 100%;
  }

  .sign-up-cta-section.is-colored .cta-desc .cta-desc-text svg {
    margin-right: 0.8rem;
  }

  /* ==== Features Group Section Styles ==== */
  .features-group-section.blue-bg {
    background: var(--dark-custom-blue);
    margin-bottom: 8.8rem;
  }

  .features-group-section.bright-blue-bg {
    background: var(--bright-blue);
    margin-bottom: 8.8rem;
  }

  .features-group-section.spaceontop {
    margin-top: 6rem;
  }

  .plan-calculator-section .content-wrapper.notop {
    padding-top: 2rem !important;
  }

  .features-group-section {
    background: #000515;
    margin-bottom: 8.8rem;
  }

  .features-group-section.brownish-bg {
    background: var(--dark-brown);
    margin-bottom: 8.8rem;
  }

  .features-group-section .content-wrapper .features-group-heading {
    color: #fff;
    font-weight: var(--font-black);
  }

  .features-group-section .content-wrapper .features-group-heading {
    color: #fff;
  }

  .features-group-section .content-wrapper {
    padding: 8rem 0;
    display: grid;
    grid-gap: 0.4rem;
    grid-template-columns: 1fr;
    grid-template-areas:
      "features-group-heading"
      "features-group-text"
      "features-group-media";
  }

  .features-group-section .content-wrapper.flexed-container .features-group-text-wrapper {
    padding-top: 2rem;
  }

  .features-group-section.bright-blue-bg .content-wrapper .features-group-text-wrapper {
    border-top: 0.1rem solid rgb(247, 246, 246);
  }

  .features-group-section .content-wrapper.flexed-container .features-group-img {
    margin-bottom: 2.4rem;
  }

  .features-group-section .content-wrapper.flexed-container .features-group-heading {
    color: #fff;
  }

  .features-group-section .content-wrapper.flexed-container .features-group-text {
    color: #fff;
    font-size: 1.5rem;
  }

  .features-group-section .content-wrapper .features-group-heading {
    grid-area: features-group-heading;
    font-size: 2.4rem;
    font-weight: var(--font-black);
    line-height: 3.2rem;
    margin-bottom: 1.6rem;
  }

  .features-group-section.blue-bg .content-wrapper .features-group-text-wrapper {
    border-top: 0.1rem solid #fff;
  }

  .features-group-section .content-wrapper .features-group-text-wrapper {
    grid-area: features-group-text;
    padding-top: 1.6rem;
    display: grid;
    grid-template-columns: repeat(1, 1fr);
    grid-column-gap: 0.8rem;
    grid-row-gap: 1.6rem;
    border-top: 0.1rem solid rgba(255, 255, 255, 0.473);
  }

  .features-group-section.brownish-bg .content-wrapper .features-group-text-wrapper {
    border-top: 0.1rem solid #d4ebff;
  }

  .features-group-section .content-wrapper .features-group-heading,
  .features-group-section .content-wrapper .features-group-text-wrapper {
    color: #fff;
  }

  .features-group-section .content-wrapper .features-group-text {
    width: 90%;
    font-weight: var(--font-medium);
    display: flex;
  }

  .features-group-section .content-wrapper .features-group-text svg {
    margin-top: 0.4rem;
    margin-right: 0.6rem;
    min-width: 13px;
  }

  .features-group-section .content-wrapper .features-group-media {
    grid-area: features-group-media;
  }

  .features-group-section.features-group-section .content-wrapper svg path {
    fill: #ffffff;
  }

  /* ==== Magic Steps Section Styles ==== */
  .magic-steps-section .content-wrapper {
    padding-top: 7rem;
    padding-bottom: 12.6rem;
    display: grid;
    grid-gap: 3.2rem;
    grid-template-columns: 1fr;
  }

  .magic-steps-section .content-wrapper.for-values {
    padding-top: 0rem;
  }

  .magic-steps-section .content-wrapper.lowerspace {
    padding-bottom: 11rem !important;
  }

  .magic-steps-section .tagline {
    font-size: 1.3rem;
    text-transform: uppercase;
    font-variant: small-caps;
    color: var(--grey-color);
    text-align: center;
    grid-column: 1/-1;
    margin-bottom: -0.8rem;
  }

  .magic-steps-section .tagline span {
    text-transform: lowercase;
    font-variant: normal;
  }

  .magic-steps-section .section-header {
    grid-column: 1/-1;
    margin-bottom: 1.6rem;
    text-align: center;
    max-width: 900px;
    margin-right: auto;
    margin-left: auto;
    font-weight: 900;
  }

  .magic-steps-section .magic-step-card {
    background: #f5f5f5;
    padding: 0 3.2rem 3.2rem 3.2rem;
    border-radius: 0.1rem;
    position: relative;
    margin-top: 5rem;
  }

  .magic-steps-section .magic-step-card.no-icon {
    padding: 4.2rem 3.2rem 3.2rem 3.2rem;
    margin-top: 0;
  }

  .magic-steps-section .magic-step-card.no-background {
    background: transparent;
    margin-top: 3.5rem;
    padding: 0;
  }

  .magic-steps-section .magic-step-card.pinkish {
    background: var(--pinkish-brown);
  }

  .magic-steps-section .magic-step-card.yellow-bg {
    background: var(--yellow-mustard);
  }

  .magic-steps-section .magic-step-card.lite-blue {
    background: var(--custom-blue);
  }

  .magic-steps-section .magic-step-icon {
    position: absolute;
    top: 0;
    left: 0;
    transform: translateY(-50%);
  }

  .magic-steps-section .magic-step-card.no-transform .magic-step-icon {
    position: absolute;
    transform: translateY(0%);
    bottom: 2.4rem;
    left: 0;
    top: unset;
  }

  .magic-steps-section .magic-step-card.no-transform {
    padding-top: 2rem;
  }

  .magic-steps-section .magic-step-card.notop {
    margin-top: 3rem;
  }

  .magic-steps-section .magic-step-card a {
    display: flex;
    margin-top: 2.4rem;
    margin-bottom: 1rem;
    align-items: center;
    font-weight: var(--font-medium);
  }

  .magic-steps-section .magic-step-card a i.fa-angle-right {
    font-weight: var(--font-bold);
    margin-left: 1rem;
    margin-top: 0.3rem;
  }

  .magic-steps-section .magic-step-icon-container {
    height: 62px;
    position: relative;
  }

  .magic-steps-section .magic-step-card.no-transform .magic-step-icon-container {
    height: 145px;
  }

  .magic-steps-section .magic-step-card .magic-step-number {
    height: 4.8rem;
    width: 4.8rem;
    border-radius: 5rem;
    font-size: 2.4rem;
    font-weight: var(--font-bold);
    display: flex;
    align-items: center;
    justify-content: center;
    background: var(--white-color);
    margin-bottom: 1.6rem;
  }

  .magic-steps-section .magic-step-card .magic-step-heading {
    font-size: 1.6rem;
    font-weight: var(--font-bold);
    margin-bottom: 1.8rem;
  }

  .magic-steps-section .magic-step-card .magic-step-info {
    font-size: 1.4rem;
    line-height: 2.4rem;
  }

  /* ==== SMS Payments Section Styles ==== */
  .sms-payments-section.for-payments {
    margin-top: 0;
  }

  /* ==== Accelerators List Section Styles ==== */
  .accelerators-list-section .content-wrapper {
    padding-bottom: 7.2rem;
  }

  .accelerators-list-section .content-wrapper .section-header {
    margin-bottom: 6.4rem;
    text-align: center;
  }

  .accelerators-list-section .content-wrapper .section-header.list-centered {
    max-width: 601px;
    margin: 1rem auto 5rem auto;
  }

  .accelerators-list-section .content-wrapper .accelerators-list-wrapper {
    display: grid;
    grid-gap: 0.4rem;
    grid-template-columns: repeat(2, 6fr);
  }

  .accelerators-list-section .content-wrapper .accelerators-list-col {
    padding-right: 2.4rem;
  }

  .accelerators-list-section .content-wrapper .accelerators-list-group {
    margin-bottom: 1.6rem;
    padding-right: 2.4rem;
  }

  .accelerators-list-section .content-wrapper .accelerators-list-item.head {
    font-size: 2rem;
    font-weight: var(--font-bold);
    padding-bottom: 0.8rem;
    margin-bottom: 0.2rem;
    border-bottom: 0.1rem solid var(--border-color-primary);
  }

  .accelerators-list-section .content-wrapper .accelerators-list-item {
    padding-top: 1.2rem;
  }

  .accelerators-list-section .content-wrapper .accelerators-list-item a,
  .accelerators-list-section .content-wrapper .accelerators-list-item:visited {
    color: var(--grey-color);
  }

  .accelerators-list-section .content-wrapper .accelerators-list-item a:hover {
    color: var(--black-color);
  }

  .accelerators-list-section .content-wrapper .accelerators-list-item.show-more a,
  .accelerators-list-section .content-wrapper .accelerators-list-item.show-more:visited,
  .accelerators-list-section .content-wrapper .accelerators-list-item.show-less a,
  .accelerators-list-section .content-wrapper .accelerators-list-item.show-less:visited {
    color: var(--black-color);
    font-weight: var(--font-bold);
  }

  .accelerators-list-section .content-wrapper .accelerators-list-item.show-more a:hover,
  .accelerators-list-section .content-wrapper .accelerators-list-item.show-less a:hover {
    color: var(--grey-color);
  }

  .accelerators-list-section .accelerators-list-item.show-more ~ .accelerators-list-item {
    display: none;
  }

  .accelerators-list-section .accelerators-list-item.show-more.hide ~ .accelerators-list-item {
    display: block;
  }

  .accelerators-list-section .accelerators-list-item.show-more.hide {
    display: none;
  }

  .accelerators-list-section .content-wrapper .accelerators-enquiry-text {
    margin-top: 4.8rem;
    font-size: 1.6rem;
    color: var(--grey-color);
    text-align: center;
  }

  /* ==== Startup Application Form Section Styles ==== */
  .startup-application-section .content-wrapper {
    background: var(--accent-blue);
    padding: 4.8rem 2.4rem;
    margin-bottom: 7.2rem;
  }

  .startup-application-section .content-wrapper .section-header {
    text-align: center;
    margin-bottom: 3.2rem;
  }

  .startup-application-section .content-wrapper .single-line-child:first-child,
  .startup-application-section .content-wrapper .input-group {
    margin-bottom: 2.4rem;
  }

  .startup-application-section .content-wrapper .input-text,
  .startup-application-section .content-wrapper .select-option {
    height: 4rem;
    background-color: #d1e1dc;
  }

  .startup-application-section .content-wrapper .single-line {
    display: flex;
    flex-direction: column;
  }

  .startup-application-section .content-wrapper .single-line-child {
    width: 100%;
  }

  .startup-application-section .submit-button-wrapper {
    display: flex;
    justify-content: center;
  }

  .startup-application-section .submit-button-wrapper .button {
    width: 100%;
    margin-top: 1.6rem;
  }

  /* ==== Comparision Showcase Section Styles ==== */
  .comparison-showcase-section {
    margin-bottom: 7.2rem;
    background-color: var(--background-color-primary);
  }

  .comparison-showcase-section .content-wrapper {
    padding: 8rem 0;
    display: grid;
    grid-gap: 6.4rem;
    align-items: center;
    grid-template-columns: 1fr;
    grid-template-areas:
      "comparison-showcase-intro"
      "comparison-showcase-details";
  }

  .comparison-showcase-section .comparison-showcase-intro {
    grid-area: comparison-showcase-intro;
  }

  .comparison-showcase-section .comparison-showcase-intro .section-header {
    margin-bottom: 4.8rem;
  }

  .comparison-showcase-section .comparison-showcase-details {
    grid-area: comparison-showcase-details;
  }

  .comparison-showcase-section .comparison-showcase-details .details-item {
    padding: 4rem 4rem 3.2rem 0;
    margin-bottom: 0.8rem;
    border-bottom: 0.1rem solid var(--border-color-primary);
  }

  .comparison-showcase-section .comparison-showcase-details .details-item:last-of-type {
    margin-bottom: 0;
    border-bottom: none;
  }

  .comparison-showcase-section .comparison-showcase-details .details-heading {
    text-transform: capitalize;
    font-size: 1.6rem;
    font-weight: var(--font-bold);
    margin-bottom: 0.8rem;
  }

  .comparison-showcase-section .comparison-showcase-details .details-info {
    line-height: 2.4rem;
    margin-bottom: 1.2rem;
  }

  .comparison-showcase-section .comparison-showcase-cta .button:first-child {
    margin-bottom: 0.8rem;
  }

  .comparison-features-section {
    margin-bottom: 7.2rem;
  }

  .comparison-features-section .content-wrapper {
    padding: 2rem 0 0 0;
  }

  .comparison-features-section .section-header-title {
    font-weight: var(--font-black);
    font-size: 3.2rem;
    max-width: 720px;
    text-align: center;
    margin: 4rem auto;
  }

  .comparison-features-section .features-comparison-table {
    grid-area: features-comparison-table;
  }

  .comparison-features-section .features-comparison-table {
    border: 0.1rem solid var(--border-color-primary);
  }

  .comparison-features-section .features-comparison-tr {
    display: grid;
    grid-gap: 0;
    grid-template-columns: 3fr 3fr;
    align-items: center;
  }

  .comparison-features-section .features-comparison-tr .pricing-feature-icon {
    width: 2rem;
    opacity: 0.8;
  }

  .comparison-features-section .features-comparison-tr:nth-child(even) {
    background-color: #f4f5f7;
  }

  .comparison-features-section .features-comparison-tr:first-child {
    position: sticky;
    top: 0;
    background: var(--white-color);
  }

  .comparison-features-section .features-comparison-tr:not(:last-child) {
    border-bottom: 0.1rem solid var(--border-color-primary);
  }

  .comparison-features-section .features-comparison-th,
  .comparison-features-section .features-comparison-td {
    display: flex;
    align-items: center;
    height: 5.6rem;
  }

  .comparison-features-section .features-comparison-th:not(:last-child),
  .comparison-features-section .features-comparison-td:not(:last-child) {
    border-right: 0.1rem solid var(--border-color-primary);
  }

  .comparison-features-section .features-comparison-th {
    font-weight: var(--font-bold);
  }

  .comparison-features-section .features-comparison-th.for-title {
    display: none;
  }

  .comparison-features-section .features-comparison-td.for-title {
    justify-content: center;
    grid-column: 1/3;
    border-right: none;
    border-bottom: 0.1rem solid var(--border-color-primary);
  }

  .comparison-features-section .features-comparison-th.for-feature,
  .comparison-features-section .features-comparison-td.for-feature {
    justify-content: center;
  }

  /* ==== Progress Strip Section Styles ==== */
  .progress-strip-section {
    margin-bottom: 7.2rem;
    color: var(--white-color);
  }

  .progress-strip-section .content-wrapper {
    display: flex;
    flex-direction: column;
    padding: 6rem 5rem;
    background: #f4f7f6;
    border-radius: 0.6rem;
  }

  .progress-strip-section .progress-strip-header {
    font-size: 2.4rem;
    font-weight: var(--font-bold);
    margin-bottom: 1.6rem;
  }

  .progress-strip-section .strip-info-group {
    margin-bottom: 1.6rem;
  }

  .progress-strip-section .strip-info-text {
    font-size: 4.8rem;
    font-weight: var(--font-black);
    font-family: "Sharp Grotesk", sans-serif;
    line-height: 1.2;
  }

  /* ==== Press Mentions Section Styles ==== */
  .press-mentions-section .content-wrapper {
    padding-bottom: 12.6rem;
    display: grid;
    grid-gap: 3.2rem;
    grid-template-columns: 1fr;
  }

  .press-mentions-section .section-header {
    grid-column: 1/-1;
    margin-bottom: 1.6rem;
    text-align: center;
  }

  .press-mentions-section .press-mention-card {
    display: flex;
    flex-direction: column;
    align-items: center;
  }

  .press-mentions-section .press-mention-card .press-logo-wrapper {
    height: 10.4rem;
    width: 10.4rem;
    display: flex;
    align-items: center;
    justify-content: center;
    background: var(--background-color-grey);
    margin-bottom: 1.6rem;
  }

  .press-mentions-section .press-mention-card .press-logo {
    max-width: 64%;
  }

  .press-mentions-section .press-mention-card .press-mention-wrapper {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
  }

  .press-mentions-section .press-mention-card .press-name {
    font-size: 1.6rem;
    font-weight: var(--font-bold);
    margin-bottom: 0.4rem;
  }

  .press-mentions-section .press-mention-card .press-mention {
    font-size: 1.4rem;
    line-height: 2.2rem;
    text-align: center;
    color: var(--grey-color);
  }

  /* ==== Social Proof Section Section Styles ==== */
  .social-proof-section.for-accelerators .logo-quilt-item img {
    max-width: 9rem;
    max-height: 3.8rem;
  }

  /* .social-proof-section.for-accelerators .logo-quilt-item:first-child {
  margin-top: -1.4rem;
} */

  /* ==== Careers Section Styles ==== */
  .careers-section .content-wrapper {
    padding-bottom: 8.6rem;
    text-align: center;
  }

  .careers-section .content-wrapper .careers-desc {
    margin: 1.6rem 0 3.2rem;
    line-height: 2.4rem;
  }

  .careers-section .content-wrapper .button {
    padding-left: 4.8rem;
    padding-right: 4.8rem;
    font-weight: 500;
  }

  .legal-text-block {
    margin-bottom: 4rem;
  }

  .legal-text-block:last-child {
    margin-bottom: 8rem;
  }

  .legal-text-block .legal-text-headline {
    font-size: 2.4rem;
    line-height: 3.2rem;
    font-weight: var(--font-bold);
    margin-bottom: 0.8rem;
  }

  .legal-text-block .legal-text-paragraph {
    line-height: 2.4rem;
  }

  .legal-text-block .legal-text-paragraph:not(:last-child) {
    margin-bottom: 2.4rem;
  }

  .steps-section a .steps-heading,
  .steps-section div .steps-heading {
    font-size: 1.5rem;
    font-weight: var(--font-black);
    margin-bottom: 0.8rem;
    color: var(--black-color);
  }

  .steps-section p.steps-text-content {
    color: var(--black-color);
    max-width: 410px;
    font-size: 1.5rem;
    line-height: 1.8;
  }

  .steps-section .steps-tabs p.steps-text-content {
    max-width: unset;
  }

  .steps-section .steps-dots {
    width: 45px;
  }

  .steps-section .steps-dots a {
    display: block;
    margin: 1.6rem 0;
    width: 9px;
    height: 9px;
    border-radius: 50%;
    background-color: #afb3b7;
    transition: all 0.3s linear;
  }

  .steps-section .steps-dots a.active {
    background-color: var(--background-color-dark);
  }

  .steps-section a.steps-tabs-link,
  .steps-section .steps-tabs {
    padding: 1.7rem;
    display: block;
    border-bottom: 1px solid var(--border-color-secondary);
    margin-bottom: 0.8rem;
  }

  .steps-section a.steps-tabs-link,
  .steps-section .steps-tabs.left {
    padding-left: 0;
  }

  .steps-section .content-wrapper .steps-tabs-content.left .steps-tabs {
    padding-left: 0rem;
    display: block;
    border-bottom: 1px solid var(--border-color-secondary);
    margin-bottom: 0.8rem;
  }

  .steps-section a.steps-tabs-link.active {
    background-color: var(--background-color-dark);
    border-bottom: 1px solid transparent;
  }

  .steps-section .steps-tabs-content {
    width: 100%;
    position: relative;
    display: flex;
    align-items: center;
  }

  .steps-section .steps-tabs-content-grid-wrapper {
    display: grid;
    grid-template-columns: 100%;
    grid-gap: 2.4rem;
    align-items: center;
  }

  .steps-section .steps-tabs-content-wrapper {
    margin-bottom: 2.4rem;
  }

  .steps-section .steps-tabs-content-wrapper .steps-heading {
    font-size: 1.6rem;
    font-weight: var(--font-bold);
    margin-bottom: 0.8rem;
  }

  .steps-section .steps-tabs-media {
    width: 100%;
    margin-top: 4rem;
  }

  .steps-section .steps-tabs-media.left {
    margin-top: 0rem;
    margin-bottom: 4rem;
  }

  .steps-section .steps-tabs-media img {
    max-width: 100%;
  }

  .section-wrapper.steps-section {
    padding-top: 7rem;
    padding-bottom: 8rem;
    background: var(--lite-grey);
  }

  .section-wrapper.steps-section.notop {
    padding-top: 0;
  }

  .section-wrapper.steps-section.section-white {
    background: #fff;
  }

  .section-wrapper.steps-section.no-background {
    background: var(--white-color);
  }

  .section-wrapper.steps-section.no-top,
  .section.magic-steps-section.section-wrapper.no-top .content-wrapper {
    padding-top: 2rem;
  }

  .steps-section .steps-dots {
    width: 35px;
    display: none;
  }

  .steps-section .steps-tabs-content-inner-wrapper {
    display: flex;
    flex-direction: column;
    width: 100%;
  }

  .steps-section a.steps-tabs-link.active p,
  .steps-section a.steps-tabs-link.active h5 {
    color: var(--white-color);
  }

  .steps-section .content-wrapper {
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    position: relative;
    justify-content: space-between;
  }

  .mockup-section.section-wrapper {
    background: #f4f7f6;
    padding-top: 8rem;
    padding-bottom: 8rem;
    text-align: center;
  }

  .mockup-section.section-wrapper.grey {
    background: #f5f5f5;
  }

  .mockup-section .section-header {
    text-align: center;
    margin-bottom: 2.4rem;
    font-weight: 900;
    max-width: 900px;
    margin-left: auto;
    margin-right: auto;
  }

  .mockup-section .section-header ~ button {
    margin-top: 2.4rem;
    font-weight: var(--font-medium);
  }

  .mockup-section .button {
    font-weight: var(--font-medium);
  }

  .mockup-section .mockup-media {
    width: 100%;
    border: 2px solid var(--grey-black);
    filter: drop-shadow(0px 0px 24px rgba(27, 32, 39, 0.1));
    border-radius: 24px;
    margin-top: 7rem;
  }

  .comparison-section {
    background-color: var(--background-color-primary);
  }

  .comparison-section-white {
    background-color: #fff;
  }

  .comparison-section.section-wrapper .content-wrapper {
    padding: 8rem 0 10rem 0;
  }

  .comparison-section.section-wrapper .content-wrapper.notop {
    padding: 0 0 1rem 0 !important;
  }

  .comparison-section.section-wrapper .content-wrapper.nobottom {
    padding: 8rem 0 0rem 0 !important;
  }

  .comparison-section.section-wrapper .content-wrapper.nobottom.notop {
    padding: 0rem 0 0rem 0 !important;
  }

  .comparison-section.comparison-section-colored .content-wrapper {
    padding-bottom: 0;
  }

  .comparison-section.comparison-section-colored {
    background-color: #f6fcf9;
    overflow: hidden;
  }

  .comparison-section .comparison-headline,
  .products-headline {
    text-align: center;
    font-size: 4rem;
    max-width: 920px;
    font-weight: var(--font-black);
    margin: 0 auto 1.6rem;
  }

  .comparison-section .comparison-headline {
    font-size: 4rem;
    line-height: 1.7;
  }

  .comparison-section .btn-wrapper {
    text-align: center;
    padding-top: 2.4rem;
  }

  .comparison-section .comparison-section-sub {
    text-align: center;
    max-width: 670px;
    margin: 0 auto;
  }

  .comparison-section .comparison-body {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    grid-template-areas:
      "image image"
      "info info";
    grid-template-rows: auto;
    margin-top: 8rem;
    align-items: center;
  }

  .comparison-section.section-wrapper .content-wrapper.notop .comparison-body {
    margin-top: 0;
  }

  .comparison-section .comparison-body.info-right {
    margin-top: 0rem;
  }

  .comparison-section .comparison-body .comparison-image-container {
    margin-bottom: 2.4rem;
    grid-area: image;
  }

  .comparison-section .comparison-body .comparison-image-container {
    margin-bottom: 2.4rem;
    grid-area: image;
  }

  .comparison-section .comparison-body .comparison-image-container .hero-img {
    border-radius: 32px;
  }

  .comparison-section .comparison-body .comparison-info {
    grid-area: info;
    margin-bottom: 2.4rem;
  }

  .comparison-section .comparison-markup-contianer img {
    border: 3px solid #000;
    border-radius: 1.6rem;
    width: 100%;
    transform: translateY(4.4rem);
    filter: drop-shadow(0px 0px 60px rgba(0, 0, 0, 0.1));
  }

  .comparison-section .comparison-info-title {
    letter-spacing: initial;
    font-size: 4rem;
    line-height: 1.5;
    margin-bottom: 2.6rem;
    font-weight: var(--font-black);
  }

  .comparison-section .comparison-info-text {
    font-size: 1.5rem;
    margin-bottom: 1.6rem;
    line-height: 2.8rem;
    padding-bottom: 1.6rem;
  }

  .comparison-section .comparison-sub-title {
    font-size: 1.8rem;
    margin-bottom: 1.6rem;
    font-weight: var(--font-bold);
  }

  .comparison-section .comparison-info-text.bold {
    font-size: 2.1rem;
    margin-bottom: 1.6rem;
    margin-top: 2rem;
    font-weight: var(--font-black);
    line-height: 3rem;
    padding-bottom: 1.6rem;
  }

  .comparison-section .comparison-info-text strong {
    display: block;
    padding-bottom: 1.6rem;
  }

  .comparison-section .comparison-info-list-wrapper {
    padding-bottom: 2.4rem;
  }

  .comparison-section .comparison-info-list-wrapper .comparison-info-list-item {
    font-size: 1.5rem;
    position: relative;
    display: flex;
    line-height: 2.8rem;
    padding-bottom: 1.6rem;
  }

  .comparison-section .comparison-info-list-wrapper .comparison-info-list-item p {
    padding-top: 1rem;
    margin-bottom: 1.6rem;
  }

  .comparison-section .comparison-info-list-wrapper .comparison-info-list-item:before {
    content: "\f00c";
    font-family: "Font Awesome 5 Free";
    display: inline-block;
    margin-right: 1.3rem;
    font-style: normal;
    font-variant: normal;
    text-rendering: auto;
    font-weight: 900;
  }

  .comparison-centered-title {
    font-size: 2.8rem;
    font-weight: var(--font-black);
    text-align: center;
    margin-bottom: 7rem;
  }

  .comparison-section .comparison-app-step {
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    position: relative;
  }

  .comparison-section .comparison-app-step:not(:nth-child(3))::before {
    content: "";
    height: 152px;
    width: 1px;
    background: #ddd;
    position: absolute;
    left: 25px;
    top: 25px;
  }

  .comparison-section .comparison-numbered-content {
    width: calc(100% - 72px);
    margin-bottom: 3.2rem;
  }

  .comparison-section .comparison-numbered-content .comparison-info-step-title {
    font-size: 1.6rem;
    font-weight: var(--font-bold);
    margin-bottom: 0.8rem;
  }

  .comparison-section .comparison-app-number {
    display: flex;
    height: 50px;
    width: 50px;
    border-radius: 50%;
    background: #f5f5f5;
    align-items: center;
    justify-content: center;
    font-size: 1.7rem;
    font-weight: var(--font-bold);
    position: relative;
  }

  .casestudy-section {
    background-color: #f4f7f6;
  }

  .casestudy-section.section-wrapper .content-wrapper {
    padding: 8rem 0 10rem 0;
  }

  .casestudy-section .casestudy-body {
    display: flex;
    justify-content: space-between;
    position: relative;
    flex-direction: column;
  }

  .casestudy-section .casestudy-body .casestudy-info-text {
    font-size: 1.5rem;
    line-height: 2.5rem;
    padding-bottom: 1.6rem;
  }

  .casestudy-section .casestudy-body .casestudy-info-list {
    font-size: 1.5rem;
    margin-bottom: 1.6rem;
    line-height: 2.8rem;
    padding-bottom: 1.6rem;
    display: flex;
  }

  .casestudy-section .casestudy-body .casestudy-info-list.single {
    margin-bottom: 0rem;
  }

  .casestudy-section .casestudy-body .casestudy-info-list::before {
    content: "\f00c";
    font-family: "Font Awesome 5 Free";
    display: inline-block;
    margin-right: 1.3rem;
    font-style: normal;
    font-variant: normal;
    text-rendering: auto;
    font-weight: 900;
  }

  .casestudy-section .casestudy-body .casestudy-info-title {
    font-size: 3.2rem;
    margin-bottom: 1.6rem;
    font-weight: var(--font-black);
  }

  .casestudy-section .casestudy-body .vertical-divider {
    height: 1px;
    background: rgb(0 0 0 / 10%);
    display: block;
    margin: 2.4rem 0;
  }

  .content-features-section .content-wrapper {
    padding-top: 7rem;
    padding-bottom: 7rem;
  }

  .content-features-section .content-features-list {
    display: grid;
    grid-template-columns: repeat(1, 1fr);
    grid-gap: 3rem;
  }

  .content-features-section .content-features-list-item {
    margin: 1rem 0;
  }

  .content-features-section .content-features-list-item .title {
    font-size: 1.6rem;
    font-weight: var(--font-black);
    margin-bottom: 1.8rem;
  }

  .content-features-section .content-features-list-item .content-text {
    font-size: 1.4rem;
    line-height: 2.4rem;
  }

  .content-features-section .content-features-title {
    text-align: center;
    font-weight: 900;
    font-size: 3.2rem;
    line-height: 1.7;
    max-width: 720px;
    margin: 1rem auto 6.2rem auto;
  }

  .progress-strip-section .progress-strip-info {
    display: flex;
    flex-direction: column;
    align-items: center;
    text-align: center;
  }

  .progress-strip-section .progress-strip-info .strip-info-group:not(:last-child) {
    margin-bottom: 5.6rem;
  }

  .progress-strip-section .strip-info-text {
    color: var(--grey-black);
  }

  .progress-strip-section .strip-info-subtext {
    color: var(--grey-black);
  }

  @media only screen and (min-width: 520px) {
    .steps-section .steps-dots {
      width: 35px;
      display: block;
    }

    .feature-showcase-section .feature-showcase-btn-container {
      flex-direction: row;
    }

    .steps-section .steps-dots.right a {
      margin-left: 26px;
    }

    .steps-section .steps-tabs-content-grid-wrapper {
      display: grid;
      grid-template-columns: 47% 47%;
      grid-gap: 2.4rem;
      align-items: center;
    }

    .social-proof-section.for-accelerators .logo-quilt-item img {
      max-width: 14rem;
    }
  }

  /* ==== Media Queries Styles ==== */
  @media screen and (min-width: 768px) {
    .hero-section .hero-section-media {
      text-align: center;
    }

    .hero-section .hero-section-media img {
      width: 88%;
    }

    .hero-section .hero-section-media img {
      width: 100%;
    }

    .hero-section .hero-section-media img.hero-mockup {
      width: auto;
    }

    .hero-section.is-centered.has-screenshot .hero-section-media .mockup-media {
      border: 2px solid var(--grey-black);
      border-radius: 24px;
    }

    .hero-section .counter-stats-wrapper {
      flex-direction: row;
      justify-content: space-between;
    }

    .hero-section .counter-stats-card {
      width: 48%;
    }

    .sign-up-cta-section.is-colored .cta-btn-wrapper .cta-btn {
      max-width: 280px;
    }

    .feature-showcase-section .content-wrapper {
      align-items: center;
      grid-gap: 5.6rem;
    }

    .feature-showcase-section .feature-showcase-info .feature-showcase-illustration {
      width: 4.8rem;
      margin-bottom: 0.8rem;
    }

    .feature-showcase-section .feature-showcase-info .feature-showcase-details {
      font-size: 1.5rem;
      line-height: 2.8rem;
      padding-bottom: 1.6rem;
    }

    .feature-showcase-section .feature-showcase-media img {
      width: 80%;
    }

    .feature-showcase-section .feature-showcase-info .feature-showcase-details .is-title {
      display: block;
      font-size: 1.6rem;
      font-weight: var(--font-bold);
      padding-bottom: 1rem;
    }

    .feature-showcase-section .feature-showcase-info .feature-showcase-details svg {
      min-width: 14px;
      margin-top: 0.8rem;
      margin-right: 1.3rem;
    }

    .features-section .features-tab-content {
      grid-template-columns: repeat(2, 1fr);
    }

    .sign-up-cta-section.is-colored .cta-desc .cta-desc-heading {
      font-size: 3rem;
      line-height: 3.6rem;
    }

    .features-group-section .content-wrapper {
      grid-template-columns: repeat(12, 1fr);
      grid-template-areas:
        "features-group-heading features-group-media"
        "features-group-text features-group-media";
    }

    .features-group-section .content-wrapper.flexed-container {
      display: flex;
      justify-content: space-between;
    }

    .features-group-section .content-wrapper .features-group-heading {
      grid-column: 1 / span 8;
      font-size: 2.6rem;
      line-height: 3.6rem;
      margin-bottom: 3.2rem;
      align-self: flex-end;
    }

    .features-group-section .content-wrapper .features-group-heading.long {
      grid-column: 1 / span 11;
    }

    .features-group-section .content-wrapper .features-group-text-wrapper {
      grid-column: 1 / span 12;
      grid-template-columns: repeat(2, 1fr);
      grid-row-gap: 2.4rem;
      padding-top: 3.2rem;
    }

    .features-group-section .content-wrapper .features-group-text svg {
      width: 1.6rem;
      height: 1.6rem;
      margin-right: 0.8rem;
      flex-shrink: 0;
    }

    .features-group-section .content-wrapper.flexed-container .features-group-text-wrapper {
      border-top: none;
      padding-top: 0rem;
    }

    .features-group-section .content-wrapper .features-group-media {
      grid-column: 7 / span 6;
      align-self: center;
    }

    .magic-steps-section .content-wrapper {
      grid-template-columns: repeat(2, 6fr);
      justify-content: center;
    }

    .startup-application-section .content-wrapper {
      padding: 4.8rem;
    }

    .startup-application-section .content-wrapper .section-header {
      margin-bottom: 5.6rem;
    }

    .startup-application-section .content-wrapper .input-group {
      margin-bottom: 3.2rem;
    }

    .startup-application-section .content-wrapper .single-line {
      display: flex;
      flex-direction: row;
    }

    .startup-application-section .content-wrapper .single-line-child {
      width: 48%;
    }

    .startup-application-section .content-wrapper .single-line-child:first-child {
      margin-bottom: 0;
    }

    .startup-application-section .submit-button-wrapper .button {
      width: auto;
      padding: 0 5.6rem;
      margin-top: 1.6rem;
    }

    .progress-strip-section .progress-strip-info {
      display: flex;
      justify-content: space-between;
      width: 100%;
      text-align: center;
      flex-direction: row;
    }

    .progress-strip-section .progress-strip-info .strip-info-group {
      margin-bottom: 2rem !important;
    }

    .press-mentions-section .content-wrapper {
      grid-template-columns: repeat(2, 6fr);
      justify-content: center;
    }

    .social-proof-section.for-accelerators .logo-quilt-item img {
      max-width: 16rem;
      max-height: 4.8rem;
    }

    .casestudy-section .casestudy-body {
      flex-direction: row;
    }

    .casestudy-section .casestudy-body .vertical-divider {
      height: unset;
      width: 1px;
      background: rgb(0 0 0 / 10%);
      display: block;
      margin: 0 4.8rem;
    }

    .casestudy-section .casestudy-body .casestudy-info {
      width: 50%;
    }

    .features-group-section .content-wrapper.flexed-container .features-group-heading {
      width: 318px;
    }

    .comparison-section .comparison-body .comparison-image-container.has-bg {
      width: 80%;
    }

    .comparison-section .comparison-body .comparison-image-container.has-displacement img {
      transform: scale(1.04) translateX(5%);
    }

    .comparison-section .comparison-body .comparison-image-container.has-displacement-left img {
      transform: scale(1.04) translateX(-5%);
    }

    .comparison-section.section-wrapper .content-wrapper.notop {
      padding: 0 0 8rem 0 !important;
    }

    .magic-steps-section .magic-step-card.no-icon .magic-step-info {
      min-height: 180px;
    }

    .magic-steps-section .magic-step-card.no-icon.extended .magic-step-info {
      min-height: 240px;
    }

    .magic-steps-section .magic-step-card.no-icon {
      margin-top: 5rem;
    }

    .content-features-section .content-features-list {
      grid-template-columns: repeat(2, 1fr);
    }

    .content-features-section .content-features-list-item {
      margin: 2rem 0;
    }
  }

  @media screen and (min-width: 1024px) {
    .hero-section .content-wrapper {
      padding-bottom: 10.4rem;
    }

    .hero-section .hero-button-wrapper {
      flex-direction: row;
    }

    .hero-section .hero-button-wrapper .button:first-child {
      margin-right: 1rem;
    }

    .hero-section.text-left .content-wrapper {
      grid-template-columns: 6fr 1fr 5fr;
      align-items: center;
      grid-template-areas: "hero-section-media . hero-section-text";
    }

    .hero-section.text-left.has-illustration .content-wrapper {
      grid-template-columns: 6fr 6fr;
      grid-gap: 8%;
      align-items: center;
      grid-template-areas: "hero-section-media hero-section-text";
    }

    .hero-section.has-illustration .content-wrapper {
      grid-template-columns: 6fr 6fr;
      grid-gap: 12%;
      align-items: center;
      grid-template-areas: "hero-section-text hero-section-media";
    }

    .hero-section.is-centered .content-wrapper {
      grid-template-columns: 1fr;
      justify-content: center;
      grid-template-areas:
        "hero-section-media"
        "hero-section-text";
    }

    .hero-section.text-left.sms-counter .content-wrapper {
      align-items: flex-start;
    }

    .hero-section .hero-section-media.sms-counter-input {
      padding-right: 4rem;
      margin-top: 0;
    }

    .hero-section .counter-stats-wrapper {
      justify-content: flex-start;
    }

    .hero-section .counter-stats-card {
      width: 22rem;
      margin-right: 1.6rem;
    }

    .hero-section.has-tabs {
      margin-bottom: 11.2rem;
    }

    .hero-section.has-tabs .content-wrapper {
      padding-bottom: 12.6rem;
    }

    .hero-section .hero-section-media img[alt~="illustration"] {
      max-width: 100%;
    }

    .hero-section .hero-section-media img {
      max-width: 100%;
    }

    .hero-section.is-centered .hero-section-media img {
      width: 24%;
    }

    .hero-section.is-centered .hero-section-text {
      text-align: center;
    }

    .hero-section.is-centered .hero-section-text .subheading {
      width: 48%;
      margin-left: auto;
      margin-right: auto;
    }

    .hero-section.is-centered .hero-section-text .headline {
      width: 80%;
    }

    .hero-section.is-centered .hero-section-text .headline.shorter {
      width: 80%;
    }

    .hero-section .hero-section-text .headline.smaller {
      max-width: 750px !important;
      margin: 6rem auto 2rem auto;
    }

    .hero-section .hero-section-text .headline.smaller {
      margin: 0rem auto 2rem auto;
    }

    .hero-section.is-centered .hero-section-text .subheading {
      width: 80%;
      max-width: 650px !important;
    }

    .hero-section.is-centered .hero-section-text .subheading.extended {
      width: 80%;
      max-width: 660px !important;
      margin-bottom: 2.4rem;
    }

    .hero-section.is-centered .hero-section-text .subheading.extended.longer {
      max-width: 860px !important;
    }

    .highlighted-features-section .content-wrapper {
      grid-template-columns: 6fr 1fr 5fr;
      grid-template-areas:
        "section-header . ."
        "feature-preview feature-preview-nav feature-preview-nav";
      padding-top: 4.4rem;
      padding-bottom: 4.4rem;
    }

    .highlighted-features-section.nav-left .content-wrapper {
      grid-template-columns: 5fr 1fr 6fr;
      grid-template-areas: "feature-preview-nav feature-preview-nav feature-preview";
    }

    .highlighted-features-section .feature-preview {
      height: 56.6rem;
      margin-bottom: 0;
    }

    .highlighted-features-section .feature-preview-nav {
      display: flex;
    }

    .highlighted-features-section .feature-preview-nav ul {
      margin-left: 2.4rem;
    }

    .highlighted-features-section.nav-left .feature-preview-nav ul {
      margin-left: 0;
      margin-right: 6.4rem;
    }

    .highlighted-features-section .nav-indicator-wrapper {
      justify-content: unset;
      flex-direction: column;
      padding-top: 13.6rem;
      margin-left: 3.2rem;
    }

    .highlighted-features-section.nav-left .nav-indicator-wrapper {
      margin-left: 0;
      margin-right: 3.2rem;
    }

    .highlighted-features-section .nav-indicator {
      margin-right: 0;
      margin-bottom: 1.6rem;
    }

    .features-group-section .content-wrapper.flexed-container .features-group-heading {
      width: 435px;
    }

    .feature-showcase-section .content-wrapper {
      padding: 7rem 0 5.4rem;
      grid-template-columns: 5fr 0.8fr 5fr;
      align-items: center;
      grid-gap: 0.4rem;
      grid-template-areas: "feature-showcase-media . feature-showcase-info";
    }

    .feature-showcase-section .content-wrapper.notop {
      padding: 0rem 0 7.4rem;
    }

    .feature-showcase-section.info-left .content-wrapper {
      grid-template-columns: 5fr 0.9fr 6fr;
      grid-template-areas: "feature-showcase-info . feature-showcase-media";
    }

    .feature-showcase-section.info-duo .content-wrapper {
      grid-template-columns: repeat(2, 1fr);
      grid-template-areas: unset;
      grid-column-gap: 6.6rem;
      padding: 5.4rem 0rem;
    }

    .feature-showcase-section .feature-showcase-info .feature-showcase-illustration {
      width: 6.4rem;
    }

    .feature-showcase-section .feature-showcase-media img {
      width: 100%;
      border-radius: 1.2rem;
    }

    .feature-showcase-section .feature-showcase-media img.extended {
      width: 110%;
      max-width: 110%;
    }

    .feature-showcase-section .feature-showcase-info .feature-showcase-headline {
      font-size: 4rem;
      line-height: 5rem;
      margin-bottom: 1.6rem;
    }

    .feature-showcase-section.info-duo .feature-showcase-headline {
      font-size: 2.4rem;
    }

    .feature-showcase-section .feature-showcase-details.has-checkmark svg {
      width: 1.6rem;
      height: 1.6rem;
      margin-right: 0.8rem;
    }

    .features-group-section {
      margin-bottom: 8.8rem;
    }

    .features-group-section .content-wrapper .features-group-heading {
      font-size: 4rem;
      line-height: 1.7;
    }

    .features-group-section .content-wrapper .features-group-text-wrapper {
      grid-template-columns: repeat(4, 1fr);
    }

    .features-group-section .content-wrapper.flexed-container .features-group-text-wrapper {
      grid-template-columns: repeat(2, 1fr);
      grid-gap: 2.4rem;
      padding-top: 0;
      border-top: none;
      width: 55%;
    }

    .features-group-section .content-wrapper .features-group-text {
      font-size: 1.4rem;
      line-height: 2.4rem;
    }

    .sign-up-cta-section.is-colored .content-wrapper {
      margin: 0 auto 8rem;
    }

    .sign-up-cta-section.is-colored .cta-desc .cta-desc-heading {
      font-size: 3.6rem;
      line-height: 4.8rem;
      font-weight: var(--font-black);
    }

    .magic-steps-section .content-wrapper {
      grid-template-columns: repeat(3, 4fr);
    }

    .magic-steps-section .content-wrapper.extended {
      grid-template-columns: repeat(4, 4fr);
    }

    .steps-section .content-wrapper.swiped {
      flex-direction: row-reverse;
    }

    .steps-section .steps-tabs-content.left .steps-tabs-content-inner-wrapper {
      width: 86%;
    }

    .sms-payments-section .content-wrapper .sms-payments-head {
      text-align: center;
    }

    .sms-payments-section .content-wrapper .section-header.for-price {
      font-size: 4.8rem;
      line-height: 5.8rem;
      margin-bottom: 1.6rem;
    }

    .sms-payments-section .content-wrapper .payment-networks {
      width: 80%;
    }

    .sms-payments-section .sms-payments-info .section-header {
      margin-bottom: 1.6rem;
    }

    .accelerators-list-section .content-wrapper {
      padding-bottom: 12.6rem;
    }

    .accelerators-list-section .content-wrapper .accelerators-list-wrapper {
      grid-template-columns: repeat(4, 1fr);
    }

    .startup-application-section {
      display: grid;
      grid-gap: 0.4rem;
      grid-template-columns: 1fr 10fr 1fr;
      grid-template-areas: ". form-wrapper .";
    }

    .startup-application-section .content-wrapper {
      grid-area: form-wrapper;
      padding: 4.8rem 10.4rem 6.4rem;
      margin-bottom: 12.6rem;
    }

    .comparison-showcase-section {
      margin-bottom: 12.6rem;
    }

    .comparison-showcase-section .content-wrapper {
      grid-template-columns: 6fr 6fr;
      grid-template-areas: "comparison-showcase-intro comparison-showcase-details";
    }

    .comparison-showcase-section .feature-preview {
      height: 65.6rem;
      margin-bottom: 0;
    }

    .comparison-showcase-section .feature-preview-nav {
      display: flex;
    }

    .comparison-showcase-section .feature-preview-nav ul {
      margin-left: 6.4rem;
    }

    .comparison-showcase-section .comparison-showcase-cta .button:first-child {
      margin-bottom: 0;
      margin-right: 0.8rem;
    }

    .comparison-features-section {
      margin-top: -8rem;
      margin-bottom: 12.6rem;
    }

    .comparison-features-section .content-wrapper {
      grid-template-columns: 4fr 8fr;
      grid-template-areas: "comparison-features-header features-comparison-table";
    }

    .comparison-features-section .comparison-features-header {
      margin-top: 5.6rem;
    }

    .comparison-features-section .features-comparison-tr {
      grid-template-columns: 3fr 2fr 2fr;
      align-items: center;
    }

    .comparison-features-section .features-comparison-th.for-title {
      display: block;
    }

    .comparison-features-section .features-comparison-th.for-title,
    .comparison-features-section .features-comparison-td.for-title {
      justify-content: flex-start;
      padding-left: 3.2rem;
      grid-column: 1;
      border-bottom: none;
      border-right: 0.1rem solid var(--border-color-primary);
    }

    .progress-strip-section {
      margin-bottom: 12.8rem;
      margin-top: 1.6rem;
    }

    .progress-strip-section .content-wrapper {
      flex-direction: row;
      align-items: center;
      justify-content: space-between;
      padding: 7rem 6rem;
    }

    .progress-strip-section .progress-strip-header {
      font-size: 3.6rem;
      width: 32rem;
    }

    .progress-strip-section .progress-strip-info {
      display: flex;
      justify-content: space-between;
      width: 100%;
    }

    .progress-strip-section .strip-info-group {
      margin-bottom: 0;
    }

    .progress-strip-section .strip-info-text {
      font-size: 4rem;
      font-weight: var(--font-bold);
      text-align: center;
      color: var(--grey-black);
      line-height: 1.2;
    }

    .progress-strip-section .strip-info-text small {
      font-size: 3.6rem;
    }

    .progress-strip-section .strip-info-subtext {
      font-size: 1.4rem;
      text-align: center;
      color: var(--grey-black);
    }

    .press-mentions-section .content-wrapper {
      grid-template-columns: repeat(3, 4fr);
      grid-gap: 2.8rem;
    }

    .press-mentions-section .press-mention-card {
      display: flex;
      flex-direction: row;
      align-items: center;
    }

    .press-mentions-section .press-mention-card .press-logo-wrapper {
      height: 11.2rem;
      width: 11.2rem;
      flex-shrink: 0;
      margin-bottom: 0;
    }

    .press-mentions-section .press-mention-card .press-logo {
      max-width: 100%;
    }

    .press-mentions-section .press-mention-card .press-mention-wrapper {
      align-items: flex-start;
    }

    .press-mentions-section .press-mention-card .press-mention {
      text-align: left;
    }

    .social-proof-section.for-accelerators .logo-quilt {
      justify-content: space-between;
      width: 90%;
    }

    .social-proof-section.for-accelerators .logo-quilt-item img {
      max-width: 19rem;
      max-height: 8.8rem;
    }

    .careers-section .content-wrapper {
      display: flex;
      flex-direction: column;
      align-items: center;
    }

    .careers-section .content-wrapper .careers-desc {
      max-width: 786px;
    }

    .careers-section .content-wrapper .button {
      padding-left: 5.6rem;
      padding-right: 5.6rem;
    }

    .legal-text-block {
      padding: 0 11.2rem;
      margin-bottom: 5.6rem;
    }

    .legal-text-block:last-child {
      margin-bottom: 17.6rem;
    }

    .legal-text-block .legal-text-headline {
      font-size: 3rem;
      line-height: 3.2rem;
      margin-bottom: 1.6rem;
    }

    .legal-text-block .legal-text-paragraph {
      font-size: 1.4rem;
      line-height: 2.8rem;
    }

    .legal-text-block .legal-text-paragraph:not(:last-child) {
      margin-bottom: 4rem;
    }

    .steps-section .steps-tabs-content {
      width: 50%;
      padding-right: 2rem;
    }

    .steps-section .steps-tabs-content.right {
      padding-right: 0px;
      padding-left: 1.6rem;
      width: 45%;
    }

    .steps-section .steps-tabs-media {
      padding-left: 40px;
      width: 50%;
      margin-top: 0;
    }

    .steps-section .steps-tabs-media.left {
      padding-left: 0px;
      width: 50%;
      margin-bottom: 0;
    }

    .steps-section .steps-tabs-media img.flowchart {
      transform: scale(1.1);
    }

    .features-section .features-tab-content {
      grid-template-columns: repeat(3, 1fr);
    }

    .comparison-section .comparison-body {
      grid-template-columns: repeat(12, 1fr);
      grid-template-areas: "info info info info info . image image image image image image";
      margin-top: 4rem;
      align-items: center;
    }

    .comparison-section .comparison-body.info-right {
      grid-template-columns: repeat(12, 1fr);
      grid-template-areas: " image image image image image image . info info info info info";
      margin-top: 3rem;
    }

    .comparison-features-section .content-wrapper {
      padding: 5rem 0 0 0;
    }

    .comparison-section .comparison-body .comparison-image-container.has-bg {
      width: 100%;
      background: #f5f5f5;
      border-radius: 6px;
    }

    .magic-steps-section .magic-step-card.no-background {
      margin-top: 8.5rem;
    }

    .magic-steps-section .content-wrapper.extended .magic-step-card .magic-step-heading {
      min-height: 48px;
    }

    .steps-section .steps-tabs-content-grid-wrapper {
      display: grid;
      grid-template-columns: 47% 47%;
      grid-gap: 2.4rem;
      align-items: start;
    }

    .content-features-section .content-features-list {
      grid-template-columns: repeat(3, 1fr);
    }

    .content-features-section .content-features-list-item {
      margin: 1rem 0;
    }
  }
`;
