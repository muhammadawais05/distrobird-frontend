import css from "styled-jsx/css";

export default css.global`
  /*
* Prefixed by https://autoprefixer.github.io
* PostCSS: v8.3.6,
* Autoprefixer: v10.3.1
* Browsers: last 4 version
*/

  :root {
    font-size: 62.5% !important;
    --font-regular: 400;
    --font-medium: 500;
    --font-bold: 700;
    --font-black: 900;
  }

  /* ==== Slideout Styles ==== */
  .slideout-underlay {
    width: 100%;
    height: 100vh;
    position: fixed;
    left: 0;
    top: 0;
    z-index: 1000;
    background: rgba(27, 32, 39, 0.15);
  }

  .slideout-underlay.has-sm-sidebar {
    width: calc(100% - 0rem);
    right: 0;
    z-index: 94;
  }

  .slideout-handle {
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    bottom: 0;
    cursor: pointer;
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    height: 100%;
    right: 0;
    outline: 0;
    position: absolute;
    top: 0;
    -webkit-transition: background-color 0.2s ease-in-out, opacity 0.2s ease-in-out;
    -webkit-transition: background-color 0.2s ease-in-out, opacity 0.2s ease-in-out;
    -o-transition: background-color 0.2s ease-in-out, opacity 0.2s ease-in-out;
    transition: background-color 0.2s ease-in-out, opacity 0.2s ease-in-out;
    width: 22px;
    z-index: 1;
    -ms-touch-action: none;
    touch-action: none;
  }

  .slideout-handle:after,
  .slideout-handle:before {
    background-color: #afb3b7;
    border-radius: 6px;
    content: "";
    cursor: pointer;
    display: block;
    height: 20px;
    position: absolute;
    left: 0;
    -webkit-transition: margin-top 0.3s ease-in-out, -webkit-transform 0.3s ease-in-out;
    transition: margin-top 0.3s ease-in-out, -webkit-transform 0.3s ease-in-out;
    -webkit-transition: margin-top 0.3s ease-in-out, -webkit-transform 0.3s ease-in-out;
    -o-transition: transform 0.3s ease-in-out, margin-top 0.3s ease-in-out;
    transition: transform 0.3s ease-in-out, margin-top 0.3s ease-in-out;
    transition: transform 0.3s ease-in-out, margin-top 0.3s ease-in-out, -webkit-transform 0.3s ease-in-out;
    transition: transform 0.3s ease-in-out, margin-top 0.3s ease-in-out, -webkit-transform 0.3s ease-in-out;
    width: 6px;
    z-index: 1;
  }

  .slideout-handle:after {
    border-top-left-radius: 0;
    border-top-right-radius: 0;
    margin-top: -2px;
  }

  .slideout-handle:before {
    border-bottom-left-radius: 0;
    border-bottom-right-radius: 0;
    margin-top: -20px;
  }

  .slideout-handle:hover:before {
    background-color: #afb3b7;
    border-bottom-left-radius: 6px;
    border-bottom-right-radius: 6px;
    margin-top: -25px;
    -webkit-transform: rotate(30deg);
    -ms-transform: rotate(30deg);
    transform: rotate(30deg);
    -webkit-transform-origin: center center;
    -ms-transform-origin: center center;
    transform-origin: center center;
  }

  .slideout-handle:hover:after {
    background-color: #afb3b7;
    border-top-left-radius: 6px;
    border-top-right-radius: 6px;
    margin-top: 3px;
    -webkit-transform: rotate(-30deg);
    -ms-transform: rotate(-30deg);
    transform: rotate(-30deg);
    -webkit-transform-origin: center center;
    -ms-transform-origin: center center;
    transform-origin: center center;
  }

  .slideout-handle.for-opened:hover:before {
    -webkit-transform: rotate(-30deg);
    -ms-transform: rotate(-30deg);
    transform: rotate(-30deg);
  }

  .slideout-handle.for-opened:hover:after {
    -webkit-transform: rotate(30deg);
    -ms-transform: rotate(30deg);
    transform: rotate(30deg);
  }

  .slideout {
    display: none;
  }

  .slideout.opened {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-orient: vertical;
    -webkit-box-direction: normal;
    -ms-flex-direction: column;
    flex-direction: column;
    z-index: 100;
    width: 47rem;
    position: fixed;
    top: 0;
    right: 0;
    background-color: var(--neutral-color);
    -webkit-box-shadow: 8px 8px 39px -5px rgba(0, 0, 0, 0.25);
    box-shadow: 8px 8px 39px -5px rgba(0, 0, 0, 0.25);
    border-left: 0.1rem solid var(--border-color-primary);
    height: 100vh;
  }

  .slideout.opened.inline-slideout {
    -webkit-box-shadow: none;
    box-shadow: none;
  }

  .slideout-header {
    height: 6rem;
    -ms-flex-negative: 0;
    flex-shrink: 0;
    width: 100%;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    padding: 0 3rem;
    font-size: 1.3rem;
    margin-bottom: 0 !important;
    /* border: 1px solid #E0E0E0; */
  }

  .slideout.import-errors .slideout-header {
    padding: 0 2.4rem;
  }

  .slideout-header.has-line {
    border-bottom: 1px solid var(--border-color-primary);
  }

  .slideout-header .tasks-title {
    font-size: 1.6rem;
    font-weight: 900;
    font-family: "Atlas", sans-serif;
    max-width: 350px;
    overflow: hidden;
    -o-text-overflow: ellipsis;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .slideout-header .tasks-title i {
    font-size: 1rem;
    margin-right: 0.5rem;
    margin-top: 0.2rem;
  }

  .slideout-header .lg-title {
    font-weight: var(--font-bold);
    font-size: 2rem;
  }

  .slideout-header .button {
    padding: 0.1rem 1.6rem 0.2rem;
  }

  .slideout-header .close-button {
    min-width: 2.4rem;
    min-height: 2.4rem;
    width: 2.4rem;
    height: 2.4rem;
    -webkit-filter: invert(42%) sepia(7%) saturate(423%) hue-rotate(173deg) brightness(90%) contrast(87%);
    filter: invert(42%) sepia(7%) saturate(423%) hue-rotate(173deg) brightness(90%) contrast(87%);
    background: url(/images/close.svg) no-repeat center;
    -webkit-transition: -webkit-filter 140ms ease-in-out 0s;
    transition: -webkit-filter 140ms ease-in-out 0s;
    -o-transition: filter 140ms ease-in-out 0s;
    transition: filter 140ms ease-in-out 0s;
    transition: filter 140ms ease-in-out 0s, -webkit-filter 140ms ease-in-out 0s;
  }

  .slideout-header .close-button:hover {
    -webkit-filter: unset;
    filter: unset;
    cursor: pointer;
  }

  .slideout-header select {
    padding-bottom: 0.2em;
    border-radius: 2px;
    border-color: rgba(141, 162, 183, 0.53);
    color: #303e56;
    font-size: 1rem;
    padding-left: 0.5rem;
  }

  .slideout-header select:focus,
  .slideout-header select:hover {
    outline: 0;
    border-color: #0f55eb;
    -webkit-box-shadow: none;
    box-shadow: none;
  }

  .slideout .header-actions {
    margin-left: auto;
  }

  .slideout .header-actions .close-button {
    min-width: 2.4rem;
    min-height: 2.4rem;
    width: 2.4rem;
    height: 2.4rem;
    -webkit-filter: invert(42%) sepia(7%) saturate(423%) hue-rotate(173deg) brightness(90%) contrast(87%);
    filter: invert(42%) sepia(7%) saturate(423%) hue-rotate(173deg) brightness(90%) contrast(87%);
    background: url(/images/close.svg) no-repeat center;
    -webkit-transition: -webkit-filter 140ms ease-in-out 0s;
    transition: -webkit-filter 140ms ease-in-out 0s;
    -o-transition: filter 140ms ease-in-out 0s;
    transition: filter 140ms ease-in-out 0s;
    transition: filter 140ms ease-in-out 0s, -webkit-filter 140ms ease-in-out 0s;
  }

  .slideout .header-actions .close-button:hover {
    -webkit-filter: unset;
    filter: unset;
    cursor: pointer;
  }

  .slideout-nav {
    margin: 2.5rem 0 0 0;
    padding: 0 2.4rem;
    border-bottom: 0.1rem solid var(--border-color-primary);
    background: var(--neutral-color);
  }

  .slideout.opened.inline-slideout .slideout-nav {
    margin: 2.4rem 0 0 0;
    padding: 0 2.4rem;
  }

  .slideout-nav .tabs {
    font-size: 1.3rem;
    overflow: visible;
  }

  .slideout-nav .tabs ul {
    border-bottom-color: transparent;
  }

  .slideout-nav .tabs a {
    border-bottom-color: transparent;
    color: var(--text-color-secondary);
    padding: 0.5rem 0.3rem;
  }

  .slideout-nav .tabs li:not(:last-child) a {
    margin-right: 1.4rem;
  }

  .slideout-nav .tabs a:hover {
    border-bottom-color: transparent;
    color: var(--text-color-primary);
  }

  .slideout-nav .tabs .is-active a {
    border-bottom-color: var(--text-color-primary);
    color: var(--text-color-primary);
  }

  .slideout-search-wrapper {
    padding: 1.6rem 2.4rem;
    border-bottom: 0.1rem solid var(--border-color-primary);
  }

  .slideout-search-wrapper .search-field {
    width: 100%;
    height: 3rem;
    font-size: 1.3rem;
    padding: 0.8rem 1rem 1rem 3.5rem !important;
    -webkit-box-shadow: none;
    box-shadow: none;
    border-color: var(--border-color-button);
    color: var(--text-color-primary);
    -webkit-transition: all 140ms ease-in-out 0s;
    -o-transition: all 140ms ease-in-out 0s;
    transition: all 140ms ease-in-out 0s;
  }

  .slideout-search-wrapper .search-field::-webkit-input-placeholder,
  .slideout-search-wrapper .input::-webkit-input-placeholder {
    color: #999;
  }

  .slideout-search-wrapper .search-field::-moz-placeholder,
  .slideout-search-wrapper .input::-moz-placeholder {
    color: #999;
  }

  .slideout-search-wrapper .search-field:-ms-input-placeholder,
  .slideout-search-wrapper .input:-ms-input-placeholder {
    color: #999;
  }

  .slideout-search-wrapper .search-field::-ms-input-placeholder,
  .slideout-search-wrapper .input::-ms-input-placeholder {
    color: #999;
  }

  .slideout-search-wrapper .search-field::placeholder,
  .slideout-search-wrapper .input::placeholder {
    color: #999;
  }

  .slideout-search-wrapper .search-field:focus {
    outline: 0;
    border-color: #3898ec;
    -webkit-box-shadow: none;
    box-shadow: none;
  }

  .slideout-search-wrapper .search-icon {
    top: 0.2rem !important;
    margin-left: 0.5em;
    color: #62676dd4 !important;
    font-size: 1.2rem !important;
  }

  .slideout-body {
    margin: 0.6rem 0.3rem 0 1.4rem;
    padding: 0.4rem 1.6rem 0 1.2rem;
    font-size: 1.3rem;
    overflow-y: auto;
    -webkit-box-flex: 1;
    -ms-flex-positive: 1;
    flex-grow: 1;
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-orient: vertical;
    -webkit-box-direction: normal;
    -ms-flex-direction: column;
    flex-direction: column;
  }

  .slideout-content-wrapper {
    display: none;
  }

  .slideout-content-wrapper.is-active {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-orient: vertical;
    -webkit-box-direction: normal;
    -ms-flex-direction: column;
    flex-direction: column;
  }

  .slide-out-section {
    border: 0.1rem solid var(--border-color-button);
    padding-bottom: 2rem;
    border-radius: 0.2rem;
    margin-bottom: 2rem;
  }

  .slide-out-section .slide-out-section-header {
    border-bottom: 0.1rem solid var(--border-color-button);
    background: var(--background-color-primary);
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    padding: 1.2rem 1.4rem;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
  }

  .slide-out-section .slide-out-section-header .slide-out-section-header-text {
    font-size: 1.3rem;
    padding: 0.2rem 1.2rem;
    border: 0.1rem solid var(--border-color-button);
    background: var(--background-color-primary);
    border-radius: 50px;
  }

  .slide-out-section .slide-out-section-body {
    padding: 2rem 1.6rem 0;
  }

  .slide-out-section .slide-out-section-body .section-info-group {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
  }

  .slide-out-section .slide-out-section-body .section-info-img {
    height: 3.8rem;
    width: 3.8rem;
    border-radius: 0.4rem;
  }

  .slide-out-section .slide-out-section-body .section-info-details {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-orient: vertical;
    -webkit-box-direction: normal;
    -ms-flex-direction: column;
    flex-direction: column;
    margin-left: 0.8rem;
  }

  .slide-out-section .slide-out-section-body .section-info-content {
    font-size: 1.3rem;
    color: var(--text-color-secondary);
  }

  .slide-out-section .slide-out-section-body hr.section-divider {
    background-color: var(--border-color-button);
    height: 0.1rem;
    width: 100%;
    margin-top: 1.6rem;
    margin-bottom: 1.6rem;
  }

  .slide-out-section .slide-out-section-body .section-body-text {
    line-height: 2rem;
    color: var(--text-color-secondary);
  }

  .slideout-footer {
    height: 6rem;
    border-top: 0.1rem solid var(--border-color-primary);
    width: 100%;
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -ms-flex-negative: 0;
    flex-shrink: 0;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    padding: 0 1.4rem;
  }

  .slideout .slideout-footer {
    padding: 0 2.1rem 0 2.4rem;
    height: 7.2rem;
  }

  .slideout .slideout-footer .button {
    height: 3.8rem;
  }

  /* ==== Tasks Slideout Styles ==== */
  .slideout.tasks.opened {
    width: 48rem;
  }

  .slideout.tasks .button:not(.is-small) {
    height: 3rem;
    border-radius: 66px;
  }

  .slideout.tasks .slideout-body {
    margin: 0;
    padding: 0;
    overflow-y: auto;
    padding: 1.6rem 2.4rem;
  }

  .slideout .tasks-count {
    margin-left: 0.4rem;
  }

  .slideout .tasks-tab-wrapper {
    height: 100%;
  }

  .slideout .task-filters-wrapper {
    padding: 1.6rem 2.4rem;
  }

  .slideout .task-filters-wrapper .filters-wrapper-actions {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
  }

  .slideout .filters-wrapper-actions .create-task-btn {
    margin-left: auto;
    padding: 0 1.1rem;
  }

  .slideout .filters-wrapper-actions .dropdown {
    margin-right: 0.8rem;
  }

  .slideout .task-filters-wrapper .filters-wrapper-stats {
    margin-top: 1.6rem;
    display: -ms-grid;
    display: grid;
    -ms-grid-columns: 1fr 0.8rem 1fr 0.8rem 1fr;
    grid-template-columns: repeat(3, 1fr);
    grid-gap: 0.8rem;
  }

  .slideout .filters-wrapper-stats .stats-block {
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
    padding: 1.2rem;
  }

  .slideout .stats-block .data-head {
    font-size: 2rem;
    line-height: 2.1rem;
    font-weight: var(--font-bold);
  }

  .slideout .stats-block .data-text {
    font-size: 1.3rem;
    margin-top: 0.4rem;
    width: 100%;
    text-align: center;
    color: var(--text-color-secondary);
  }

  .slideout-body .task-card {
    width: 100%;
    background-color: var(--neutral-color);
    border: 0.1rem solid var(--border-color-primary);
    border-radius: 0.6rem;
    -webkit-box-shadow: 0px 1px 8px 1px rgba(94, 107, 123, 0.1);
    box-shadow: 0px 1px 8px 1px rgba(94, 107, 123, 0.1);
    margin-bottom: 1.6rem;
  }

  .slideout-body .task-card.past-due,
  .slideout-body .task-card.complete {
    -webkit-box-shadow: none;
    box-shadow: none;
  }

  .slideout-body a.is-black.dropdown-trigger {
    max-height: 3rem;
  }

  .slideout-body a.is-black.dropdown-trigger:hover {
    background: #f5f5f5;
    border-radius: 77px;
  }

  .slideout-body .dropdown {
    align-self: center;
  }

  .slideout-body .dropdown.top {
    align-self: flex-start;
  }

  .slideout-body a.is-black.dropdown-trigger .more-btn {
    height: 30px;
  }

  .slideout-body .task-card-header {
    padding: 1.6rem 1.6rem 1rem;
    border-radius: 0.2rem;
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

  .slideout-body .task-card-header .task-owner-group {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    width: 90%;
  }

  .slideout-body .task-card-header .task-owner-avatar-group {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    margin-right: 0.8rem;
  }

  .slideout-body .task-card-header .task-owner-avatar {
    height: 2.4rem;
    width: 2.4rem;
    border-radius: 5rem;
    font-size: 1.1rem;
  }

  .slideout-body .task-card-header .task-owner-count {
    min-height: 2.5rem;
    min-width: 2.5rem;
    height: 2.5rem;
    width: 2.5rem;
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
    font-size: 1.1rem;
    margin-left: -1.6rem;
    z-index: 10;
  }

  .slideout-body .task-card-header .task-details {
    width: 80%;
  }

  .slideout-body .task-card-header .task-owner-name-group {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    font-weight: var(--font-bold);
    font-size: 1.3rem;
    width: 100%;
  }

  .slideout-body .task-card-header .task-owner-name {
    margin-right: 0.5rem;
    max-width: 100%;
    white-space: nowrap;
    font-size: 1.3rem;
    overflow: hidden;
    -o-text-overflow: ellipsis;
    text-overflow: ellipsis;
  }

  .slideout-body .task-card-header .task-owner-extras {
    -ms-flex-negative: 0;
    flex-shrink: 0;
  }

  .slideout-body .task-card-header .task-due-item {
    color: var(--text-color-secondary);
    font-size: 1.1rem;
  }

  span.task-due-head {
    font-size: 1.1rem;
  }

  .slideout-body .task-type {
    background: var(--background-color-primary);
    width: 3rem;
    height: 3rem;
    border-radius: 5rem;
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-pack: center;
    -ms-flex-pack: center;
    justify-content: center;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
  }

  .slideout-body .task-card-header .task-type svg {
    width: 1.9rem;
    height: 1.9rem;
  }

  .slideout-body .task-desc,
  .slideout-body .task-campaign-wrapper {
    padding: 0 1.6rem;
    line-height: 2.2rem;
    color: var(--text-color-secondary);
    width: 100%;
  }

  .slideout-body .task-desc {
    display: block;
    max-width: 100%;
    margin-bottom: 1.4rem;
    white-space: nowrap;
    overflow: hidden;
    -o-text-overflow: ellipsis;
    text-overflow: ellipsis;
  }

  .slideout-body .task-actions {
    padding: 0 1.6rem 1.6rem;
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

  .slideout-body .task-actions .button {
    margin-right: 0.8rem;
  }

  .slideout-body .task-actions .dropdown {
    margin-left: 0.4rem;
  }

  .slideout-body .task-campaign {
    display: inline-block;
    width: 100%;
    line-height: 1.6rem;
    white-space: nowrap;
    overflow: hidden;
    -o-text-overflow: ellipsis;
    text-overflow: ellipsis;
  }

  .slideout-body .task-card-footer {
    background-color: var(--background-color-primary);
    border-top: 1px solid rgba(141, 162, 183, 0.29);
    padding: 1.4rem 1.8rem;
  }

  .slideout-body .task-card .task-priority-label {
    margin-left: auto;
    font-size: 1.1rem;
    padding: 0.2rem 1.2rem;
    border-radius: 5rem;
    background-color: var(--background-color-primary);
  }

  .slideout-body .task-card .task-priority-label.urgent {
    background-color: #ffeded;
    color: var(--accent-color-two);
  }

  .slideout-body .task-card.complete {
    background-color: var(--background-color-primary);
    color: var(--text-color-secondary);
  }

  .slideout-body .task-card.complete .task-label {
    background-color: var(--border-color-button);
  }

  .slideout-body .task-card.complete .task-complete-label {
    background-color: var(--background-color-primary);
    border: 0.1rem solid var(--border-color-primary);
    border-radius: 5.9rem;
    padding: 0.6rem 1.2rem;
    color: var(--text-color-secondary);
    margin-right: 0.8rem;
  }

  .slideout-body .task-card.complete .task-complete-label .fa-check {
    font-size: 1rem;
    margin-left: 0.4rem;
  }

  .slideout-body .task-card.complete .task-owner-avatar {
    -webkit-filter: saturate(0);
    filter: saturate(0);
  }

  .slideout-body .task-card.complete .task-owner-count {
    background: var(--border-color-primary);
    color: var(--text-color-secondary);
  }

  .slideout-body .task-card.complete .task-type,
  .slideout-body .task-card.complete .task-type path {
    background: var(--border-color-primary);
    fill: var(--text-color-secondary);
  }

  .slideout-body .task-card.complete .task-priority-label {
    background-color: var(--background-color-primary);
    border: 0.1rem solid var(--border-color-primary);
    color: var(--text-color-secondary);
  }

  .slideout-body .task-card.past-due {
    border-color: var(--accent-color-two);
  }

  .slideout-body .task-card.past-due .task-details,
  .slideout-body .task-card.past-due .task-due-item {
    color: var(--accent-color-two);
  }

  .slideout-body .task-card.past-due .task-type,
  .slideout-body .task-card.past-due .task-type path {
    background-color: #ffeded;
    fill: var(--accent-color-two);
  }

  /* ==== Create Item Slideout Styles ==== */
  .slideout.create-item.opened,
  .slideout.create-payment-form.opened,
  .slideout.create-invoice.opened {
    width: 56rem;
  }

  .slideout.create-item.opened,
  .slideout.create-payment-form.opened,
  .slideout.create-invoice.wider.opened {
    width: 60rem;
  }

  .form-body {
    -webkit-box-flex: 1;
    -ms-flex-positive: 1;
    flex-grow: 1;
    padding: 2rem 2rem 2.6rem 2.4rem;
    overflow-y: auto;
    overflow-x: hidden;
    margin: 0.4rem 0.4rem 0.4rem 0;
    font-size: 1.3rem;
  }

  form.inner {
    -webkit-box-flex: 1;
    -ms-flex: 1;
    flex: 1;
    overflow: auto;
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-orient: vertical;
    -webkit-box-direction: normal;
    -ms-flex-direction: column;
    flex-direction: column;
  }

  .slideout .form-body .input-text#payment-zip,
  .slideout .form-body .input-text#payment-address,
  .slideout .form-body .input-text#org-address,
  .slideout .form-body .input-text#org-city,
  .slideout .form-body .input-text#support-address,
  .slideout .form-body .input-text#support-city {
    border-top-color: transparent;
  }

  .slideout .form-body .input-text#payment-city,
  .slideout .form-body .input-text#payment-state,
  .slideout .form-body .input-text#org-state,
  .slideout .form-body .input-text#support-state {
    border-top-color: transparent;
    border-left-color: transparent;
  }

  .slideout .form-body .input-text#payment-zip:focus,
  .slideout .form-body .input-text#payment-address:focus,
  .slideout .form-body .input-text#org-address:focus,
  .slideout .form-body .input-text#org-city:focus,
  .slideout .form-body .input-text#support-address:focus,
  .slideout .form-body .input-text#support-city:focus,
  .slideout .form-body .input-text#payment-city:focus,
  .slideout .form-body .input-text#payment-state:focus,
  .slideout .form-body .input-text#org-state:focus,
  .slideout .form-body .input-text#support-state:focus {
    border-color: var(--border-color-hover);
    -webkit-box-shadow: none;
    box-shadow: none;
    outline: none;
  }

  .slideout .settings-divider {
    margin: 3.2rem -2.4rem 3.2rem;
    height: 0.1rem;
    background-color: var(--border-color-primary);
  }

  /* Form Section Styles */
  .form-section {
    display: none;
  }

  .form-section.is-active {
    height: calc(100% - 6rem);
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-orient: vertical;
    -webkit-box-direction: normal;
    -ms-flex-direction: column;
    flex-direction: column;
  }

  .slideout.profile-details .form-section.is-active {
    height: calc(100% - 8rem);
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-orient: vertical;
    -webkit-box-direction: normal;
    -ms-flex-direction: column;
    flex-direction: column;
  }

  /* Form Section Nav Styles */
  .form-section-nav {
    display: flex;
    align-items: flex-end;
    justify-content: flex-start;
    flex-shrink: 0;
    padding: 0 2rem 1.6rem 3rem;
    height: 7rem;
    font-size: 1.3rem;
    color: var(--text-color-secondary);
    border-bottom: 1px solid var(--border-color-primary);
  }

  .form-section-nav .active {
    color: var(--text-color-primary);
  }

  .form-section-nav .faded {
    opacity: 0.5;
    cursor: not-allowed;
  }

  .form-section-nav .section-title-group {
    display: flex;
    flex-direction: column;
    align-items: center;
  }

  .form-section-nav .section-title-group .checkmark,
  .form-section-nav .section-title-group .tagged {
    background: var(--background-color-primary);
    border: 0.1rem solid var(--border-color-button);
    color: var(--text-color-primary);
    font-size: 1rem;
    border-radius: 50%;
    padding: 0.15rem 0.4rem;
    margin-bottom: 0.5rem;
    font-size: 12px;
    font-weight: var(--font-bold);
    visibility: hidden;
    position: relative;
    height: 16px;
    width: 16px;
  }

  .form-section-nav .section-title-group .checkmark.done {
    padding: 0;
    visibility: visible;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  .form-section-nav .section-title-group .checkmark.done i.fas {
    font-size: 0.75em;
  }

  .form-section-nav .section-title-group .tagged {
    visibility: visible;
  }

  .form-section-nav .seperator {
    margin: 2.4rem 1.1rem 0;
    height: 1.2rem;
  }

  .form-section-nav .seperator.active {
    -webkit-filter: brightness(0);
    filter: brightness(0);
  }

  .slideout .form-body .control {
    margin: 0 0 0.8rem;
  }

  .create-payment-form .form-body .input.search-field {
    -webkit-box-shadow: none;
    box-shadow: none;
    background-color: var(--neutral-color);
    border-color: var(--border-color-button);
    border-radius: 0.2rem;
    font-size: 1.3rem;
    height: 3.2rem;
    width: 100%;
    border-radius: 5rem;
    padding: 0.2rem 1rem 0.4rem 3.2rem !important;
    -webkit-transition: background-color 140ms ease-in-out 0s, border-color 140ms ease-in-out 0s;
    -o-transition: background-color 140ms ease-in-out 0s, border-color 140ms ease-in-out 0s;
    transition: background-color 140ms ease-in-out 0s, border-color 140ms ease-in-out 0s;
  }

  .create-payment-form .form-body .input.search-field::-webkit-input-placeholder {
    color: #999;
  }

  .create-payment-form .form-body .input.search-field::-moz-placeholder {
    color: #999;
  }

  .create-payment-form .form-body .input.search-field:-ms-input-placeholder {
    color: #999;
  }

  .create-payment-form .form-body .input.search-field::-ms-input-placeholder {
    color: #999;
  }

  .create-payment-form .form-body .input.search-field::placeholder {
    color: #999;
  }

  .create-payment-form .form-body .search-icon {
    top: 0.3rem !important;
    margin-left: 0.5em;
    color: #62676dd4 !important;
    font-size: 1.2rem !important;
  }

  .create-payment-form .form-body .input.search-field:focus,
  .create-payment-form .form-body .input.search-field:active {
    border-color: var(--border-color-hover);
    -webkit-box-shadow: none;
    box-shadow: none;
    background-color: var(--background-color-primary);
  }

  .create-payment-form .form-body .payment-form-item {
    border: 0.1rem solid var(--border-color-primary);
    -webkit-transition: all 140ms ease-in-out 0s;
    -o-transition: all 140ms ease-in-out 0s;
    transition: all 140ms ease-in-out 0s;
    border-radius: 0.6rem;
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

  .create-payment-form .form-body .payment-form-item:hover {
    background: var(--background-color-primary);
  }

  .create-payment-form .form-body .payment-form-item-icon {
    margin-right: 1.6rem;
    height: 3rem;
    width: 3rem;
  }

  .create-payment-form .form-body .payment-form-item-icon {
    margin-right: 1.6rem;
    height: 3rem;
    width: 3rem;
  }

  .create-payment-form .form-body .payment-form-item-title {
    font-size: 1.3rem;
    font-weight: var(--font-bold);
    width: 40rem;
    white-space: nowrap;
    overflow: hidden;
    -o-text-overflow: ellipsis;
    text-overflow: ellipsis;
  }

  .create-payment-form .form-body .payment-form-item-info {
    font-size: 1.3rem;
    margin-top: 0.2rem;
    margin-right: 0;
    color: var(--text-color-secondary);
    width: 40rem;
    white-space: nowrap;
    overflow: hidden;
    -o-text-overflow: ellipsis;
    text-overflow: ellipsis;
  }

  .create-payment-form .payment-form-item .delete-entry,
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

  .input-sub-group .campaign-block {
    -webkit-box-shadow: none;
    box-shadow: none;
  }

  .input-group.item-input .custom-fields-wrapper {
    width: calc(100% - 3rem);
    margin-top: 1.6rem;
  }

  .slideout.create-invoice .amount-total-wrapper .amount-total-top {
    border-top: 0.1rem solid var(--border-color-primary);
    padding: 1.6rem 2.4rem 0;
    font-size: 1.3rem;
  }

  .slideout.create-invoice .amount-total-wrapper .amount-total-item {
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

  .slideout.create-invoice .amount-total-top .amount-total-item {
    margin-bottom: 1.6rem;
  }

  .slideout.create-invoice .amount-total-wrapper .amount-total-bottom {
    border-top: 0.1rem solid var(--border-color-primary);
    background: var(--background-color-primary);
    padding: 1.6rem 2.4rem;
    font-size: 1.45rem;
  }

  .channel-type-block {
    border: 0.1rem solid var(--border-color-primary);
    border-radius: 0.6rem;
    padding: 1.6rem;
    display: -ms-grid;
    display: grid;
    -ms-grid-columns: auto 0.8rem minmax(80%, 1fr);
    grid-template-columns: auto minmax(80%, 1fr);
    grid-column-gap: 0.8rem;
    grid-template-areas: "avatar details" "actions actions";
    -ms-flex-negative: 0;
    flex-shrink: 0;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    width: 100%;
    position: relative;
    cursor: default;
    -webkit-transition: all 140ms ease-in-out 0s;
    -o-transition: all 140ms ease-in-out 0s;
    transition: all 140ms ease-in-out 0s;
  }

  .channel-type-block:not(:last-of-type) {
    margin-bottom: 2rem;
  }

  .channel-type-block .assigned-teammember-avatar-wrapper {
    -ms-grid-row: 1;
    -ms-grid-column: 1;
    grid-area: avatar;
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
  }

  .channel-type-block .assigned-teammember-avatar {
    min-height: 3.2rem;
    min-width: 3.2rem;
    height: 3.2rem;
    width: 3.2rem;
    border: 0.2rem solid var(--neutral-color);
    border-radius: 50%;
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    font-size: 1.3rem;
  }

  .channel-type-block .assigned-teammember-avatar:not(:first-child) {
    margin-left: -1.6rem;
  }

  .channel-type-block .assigned-teammember-count {
    min-height: 3.2rem;
    min-width: 3.2rem;
    height: 3.2rem;
    width: 3.2rem;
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
    font-size: 1.3rem;
    margin-left: -1.6rem;
  }

  .channel-type-block .channel-type-details-wrapper {
    -ms-grid-row: 1;
    -ms-grid-column: 3;
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-orient: vertical;
    -webkit-box-direction: normal;
    -ms-flex-direction: column;
    flex-direction: column;
    width: calc(100% - 4rem);
    overflow: hidden;
    grid-area: details;
  }

  .channel-type-block .channel-type-details {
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

  .channel-type-block .channel-type-details.single {
    display: block;
    width: 100%;
    white-space: nowrap;
    overflow: hidden;
    -o-text-overflow: ellipsis;
    text-overflow: ellipsis;
  }

  .channel-type-block .channel-type-details-left {
    font-size: 1.3rem;
    width: 58%;
    white-space: nowrap;
    overflow: hidden;
    -o-text-overflow: ellipsis;
    text-overflow: ellipsis;
  }

  .channel-type-block .channel-type-details-right {
    font-size: 1.3rem;
    color: var(--text-color-secondary);
    width: 38%;
    text-align: right;
    white-space: nowrap;
    overflow: hidden;
    -o-text-overflow: ellipsis;
    text-overflow: ellipsis;
  }

  .channel-type-block .assigned-teammember-info {
    font-size: 1.3rem;
    margin-top: 0.2rem;
    color: var(--text-color-secondary);
    width: 100%;
    white-space: nowrap;
    overflow: hidden;
    -o-text-overflow: ellipsis;
    text-overflow: ellipsis;
  }

  .channel-type-block .assigned-teammember-info .info-head {
    color: var(--text-color-primary);
  }

  .channel-type-block .actions-wrapper {
    -ms-grid-row: 2;
    -ms-grid-column: 1;
    -ms-grid-column-span: 3;
    grid-area: actions;
    margin: 1.8rem -1.6rem -1.6rem;
    padding: 0.8rem 1.6rem 1.6rem;
    border-top: 0.1rem solid var(--border-color-primary);
    border-bottom-left-radius: 0.6rem;
    border-bottom-right-radius: 0.6rem;
    background: var(--background-color-primary);
  }

  .channel-type-block .delete-entry {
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

  .channel-type-block:hover {
    background: var(--background-color-primary);
  }

  .channel-type-block:hover .delete-entry {
    cursor: pointer;
    display: block;
  }

  /* Form Footer Styles */
  .form-footer {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    position: sticky;
    bottom: 0;
    -ms-flex-negative: 0;
    flex-shrink: 0;
    padding: 0 2.4rem;
    height: 6rem;
    margin-bottom: 0;
    border-top: 0.1rem solid var(--border-color-button);
    background: var(--background-color-primary);
  }

  .form-footer .button {
    height: 3rem;
    padding: 0;
  }

  .form-footer .button.back {
    width: 8.8rem;
  }

  .form-footer .button.next {
    width: 13rem;
  }

  /* ==== Profile Details Slideout Styles ==== */
  .slideout.profile-details.opened {
    width: 47rem;
  }

  .slideout.profile-details.for-org-details {
    width: 47rem;
  }

  .slideout.profile-details.slideout.opened.inline-slideout {
    width: 47rem;
  }

  .slideout.profile-details .profile-details-header {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -ms-flex-negative: 0;
    flex-shrink: 0;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    height: 8rem;
    padding: 0 2.4rem;
    border-bottom: 0.1rem solid var(--border-color-primary);
  }

  .slideout.profile-details .profile-details-header .profile-username {
    font-weight: var(--font-bold);
    font-size: 2rem;
    width: 26rem;
    white-space: nowrap;
    overflow: hidden;
    -o-text-overflow: ellipsis;
    text-overflow: ellipsis;
  }

  .slideout.profile-details .profile-details-header .user-last-contacted {
    color: var(--text-color-secondary);
    font-size: 1.3rem;
  }

  .slideout.profile-details .profile-details-header .profile-username.is-blocked,
  .slideout.profile-details .profile-details-header .user-last-contacted.is-blocked {
    color: var(--accent-color-two);
  }

  .slideout.profile-details .slideout-body {
    margin: 0.3rem 0.3rem 0 0;
    padding: 0 0 2rem;
  }

  .slideout.profile-details .profile-img-wrapper {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-pack: justify;
    -ms-flex-pack: justify;
    justify-content: space-between;
    -webkit-box-align: start;
    -ms-flex-align: start;
    align-items: flex-start;
    padding: 0 2.4rem;
    margin: 0 -2.4rem;
    position: relative;
  }

  .slideout.profile-details .profile-img-wrapper .button.call-button {
    margin-left: 2rem;
    transform: translateX(40px);
  }

  .slideout.profile-details .profile-img-wrapper .profile-image {
    width: 13rem;
    height: 13rem;
    font-size: 4.8rem;
    border-radius: 0.6rem;
  }

  .slideout.profile-details .profile-img-wrapper .profile-image {
    width: 13rem;
    height: 13rem;
    font-size: 4.8rem;
    border-radius: 0.6rem;
  }

  .slideout.profile-details .profile-img-wrapper .profile-image.is-blocked {
    -webkit-filter: saturate(0);
    filter: saturate(0);
  }

  .slideout.opened.profile-details .slideout-nav {
    margin: 2.5rem 0 0 0;
    padding: 0 2.4rem;
  }

  .slideout.opened.profile-details .slideout-body .slideout-nav {
    margin: 0 -2.4rem 2.4rem;
    padding: 2.4rem 2.4rem 0;
    position: sticky;
    top: 0;
    z-index: 10;
  }

  .slideout.profile-details .slideout-content-wrapper {
    padding: 2rem 2.4rem 1.4rem;
  }

  .slideout.profile-details .slideout-content-wrapper .activity-block,
  .slideout.profile-details .slideout-content-wrapper .transaction-activity-block {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-orient: vertical;
    -webkit-box-direction: normal;
    -ms-flex-direction: column;
    flex-direction: column;
    color: var(--text-color-secondary);
  }

  .slideout.profile-details .slideout-content-wrapper .activity-block-head,
  .slideout.profile-details .slideout-content-wrapper .transaction-block-head {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
  }

  .slideout.profile-details .slideout-content-wrapper .activity-avatar {
    width: 2.6rem;
    height: 2.6rem;
    border-radius: 50%;
    margin-right: 1.8rem;
  }

  .slideout.profile-details .slideout-content-wrapper .transaction-label {
    width: 1.2rem;
    height: 1.2rem;
    border-radius: 50px;
    margin-right: 2.5rem;
    margin-left: 0.7rem;
    background: var(--accent-color);
    -ms-flex-negative: 0;
    flex-shrink: 0;
  }

  .slideout.profile-details .slideout-content-wrapper .activity-details,
  .slideout.profile-details .slideout-content-wrapper .transaction-details {
    width: calc(100% - 4.4rem);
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

  .slideout.profile-details .slideout-content-wrapper .activity-name,
  .slideout.profile-details .slideout-content-wrapper .transaction-desc,
  .slideout.profile-details .slideout-content-wrapper .call-destination {
    font-weight: var(--font-bold);
    color: var(--text-color-primary);
    width: 68%;
    white-space: nowrap;
    overflow: hidden;
    -o-text-overflow: ellipsis;
    text-overflow: ellipsis;
  }

  .slideout.profile-details .slideout-content-wrapper .activity-time-duration,
  .slideout.profile-details .slideout-content-wrapper .transaction-date {
    font-size: 1.3rem;
  }

  .slideout.profile-details .slideout-content-wrapper .activity-block-content,
  .slideout.profile-details .slideout-content-wrapper .transaction-actions {
    margin-left: 1.23rem;
    padding: 0.4rem 0 2.4rem 3rem;
    border-left: 0.1rem solid var(--border-color-button);
  }

  .slideout.profile-details .slideout-content-wrapper .call-history-action {
    margin-top: 0.6rem;
  }

  .slideout.profile-details .slideout-content-wrapper .activity-block-text {
    margin-top: 0.2rem;
    line-height: 2rem;
  }

  .slideout.profile-details .slideout-content-wrapper .block-text-title {
    color: var(--text-color-primary);
  }

  .slideout.profile-details .slideout-content-wrapper .activity-block-tags {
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

  .slideout.profile-details .slideout-content-wrapper .activity-block-tag {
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

  .slideout.profile-details .slideout-content-wrapper .activity-block-tag.add {
    height: 2.4rem;
    width: 2.4rem;
    padding: 0;
    -webkit-box-pack: center;
    -ms-flex-pack: center;
    justify-content: center;
    border-radius: 50px;
    font-size: 1rem;
  }

  .slideout.profile-details .slideout-content-wrapper .activity-block-tag:hover {
    background: var(--neutral-color);
    cursor: pointer;
  }

  .slideout.profile-details .slideout-content-wrapper .call-history-block {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-orient: vertical;
    -webkit-box-direction: normal;
    -ms-flex-direction: column;
    flex-direction: column;
    color: var(--text-color-secondary);
  }

  .slideout.profile-details .slideout-content-wrapper .call-history-block:not(:last-of-type),
  .slideout.profile-details .slideout-content-wrapper .transaction-block:not(:last-of-type) {
    margin-bottom: 2rem;
  }

  .slideout.profile-details .slideout-content-wrapper .call-history-info,
  .slideout.profile-details .slideout-content-wrapper .transaction-block {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
  }

  .slideout.profile-details .slideout-content-wrapper .block-icon-wrapper {
    width: 4.8rem;
    height: 4.8rem;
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
    margin-right: 0.8rem;
    -ms-flex-negative: 0;
    flex-shrink: 0;
    -webkit-box-flex: 0;
    -ms-flex-positive: 0;
    flex-grow: 0;
  }

  .slideout.profile-details .slideout-content-wrapper .block-icon-wrapper.green {
    background: #eef9f2;
  }

  .slideout.profile-details .slideout-content-wrapper .block-icon-wrapper.red {
    background: #fff3f3;
  }

  .slideout.profile-details .slideout-content-wrapper .block-icon-wrapper.gray {
    background: var(--background-color-primary);
  }

  .slideout.profile-details .slideout-content-wrapper .block-icon {
    width: 2rem;
  }

  .slideout.profile-details .slideout-content-wrapper .info-content-wrapper {
    display: -ms-grid;
    display: grid;
    grid-row-gap: 0.3rem;
    width: calc(100% - 5.6rem);
  }

  .slideout.profile-details .slideout-content-wrapper .info-content {
    display: -ms-grid;
    display: grid;
    -ms-grid-columns: 1fr auto;
    grid-template-columns: 1fr auto;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    color: var(--text-color-primary);
  }

  .slideout.profile-details .slideout-content-wrapper .info-content.bottom {
    font-size: 1.3rem;
    color: var(--text-color-secondary);
  }

  .slideout.profile-details .info-content .left {
    width: 100%;
    white-space: nowrap;
    overflow: hidden;
    -o-text-overflow: ellipsis;
    text-overflow: ellipsis;
    padding-right: 1.6rem;
  }

  .slideout.profile-details .slideout-content-wrapper .refund:hover,
  .slideout.profile-details .slideout-content-wrapper .refund:focus:not(:active) {
    border-color: var(--accent-color);
    color: var(--accent-color);
    background: rgba(39, 174, 96, 0.08);
  }

  .slideout .user-info-block {
    margin-bottom: 1.4rem;
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
  }

  .slideout .user-info-block .org-action-btn {
    height: 3.8rem;
  }

  .slideout .user-info-block.is-left {
    margin-bottom: 1.4rem;
    display: block;
  }

  .slideout .user-info-block.custom-fields-wrapper {
    margin-top: 2.4rem;
    display: block;
  }

  .slideout .user-info-block .integration-logo {
    height: 2.2rem;
    width: 2.2rem;
    border-radius: 0.4rem;
    margin-right: 0.8rem;
  }

  .slideout .user-info-block .user-info-head {
    margin-right: auto;
    white-space: nowrap;
    overflow: hidden;
    -o-text-overflow: ellipsis;
    text-overflow: ellipsis;
    min-width: 32%;
  }

  .slideout .user-info-block .user-info-head .dnc-tag {
    margin-left: 0.2rem;
    color: var(--accent-color-two);
    border: 0.1rem solid var(--accent-color-two);
    background-color: #ffeded;
    padding: 0.1rem 0.6rem;
    border-radius: 5rem;
    font-variant: small-caps;
    font-size: 1rem;
  }

  .slideout .user-info-block.is-left .user-info-head {
    margin-right: 0;
    margin-bottom: 0.8rem;
  }

  .slideout .user-info-block.is-left .user-info-head.news-content {
    white-space: normal;
    overflow: visible;
    -o-text-overflow: unset;
    text-overflow: unset;
  }

  .slideout .user-info-block .user-info {
    color: var(--text-color-secondary);
    white-space: nowrap;
    overflow: hidden;
    -o-text-overflow: ellipsis;
    text-overflow: ellipsis;
    max-width: 64%;
    min-width: 50%;
    text-align: right;
    margin-left: 0.8rem;
  }

  .slideout .user-info-block.is-left .user-info {
    white-space: unset;
    overflow: visible;
    -o-text-overflow: unset;
    text-overflow: unset;
    max-width: -moz-fit-content;
    max-width: fit-content;
    max-width: -webkit-fit-content;
    text-align: left;
    margin-left: 0;
  }

  .slideout .user-info-block.is-left .user-info.news-content {
    color: var(--text-color-primary);
    margin-bottom: 0.4rem;
    display: -webkit-box;
    height: 5.6rem;
    -webkit-line-clamp: 3;
    -webkit-box-orient: vertical;
    overflow: hidden;
    -o-text-overflow: ellipsis;
    text-overflow: ellipsis;
  }

  .slideout .user-info-block .user-info-group {
    width: 64%;
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    -webkit-box-pack: end;
    -ms-flex-pack: end;
    justify-content: flex-end;
  }

  .slideout .user-info-block .user-info-group.is-left {
    -webkit-box-pack: start;
    -ms-flex-pack: start;
    justify-content: flex-start;
  }

  .slideout .user-info-block.has-static-input .user-info-head {
    width: 56%;
  }

  .slideout .user-info-block.has-static-input .user-info-group {
    width: 40%;
  }

  .slideout .user-info-block.has-input .user-info-head {
    width: 40%;
  }

  .slideout .user-info-block.has-input .user-info-group {
    width: 56%;
  }

  .slideout .user-info-block.has-labels .user-info-group {
    width: 50%;
  }

  .slideout .user-info-group .user-info {
    width: -webkit-fit-content;
    width: -moz-fit-content;
    width: fit-content;
    max-width: -webkit-fit-content;
  }

  .slideout .user-info-group .info-action {
    margin-left: 0.4rem;
    -webkit-transition: all 140ms ease-in-out 0s;
    -o-transition: all 140ms ease-in-out 0s;
    transition: all 140ms ease-in-out 0s;
    display: none;
  }

  .slideout .user-info-block:hover .info-action {
    display: block;
    cursor: pointer;
  }

  .slideout .user-info-block .user-info a:not(.info-action) {
    color: var(--text-color-secondary);
  }

  .slideout .user-info-block .user-info a:hover {
    color: var(--primary-color);
  }

  .slideout .user-info-divider {
    margin: 2.4rem -2.4rem;
    height: 0.1rem;
    background-color: var(--border-color-primary);
  }

  .slideout.profile-details .map-wrapper {
    border-radius: 0.8rem;
    width: 100%;
    height: 18rem;
    background-position: center center;
    background-size: cover;
    margin-top: 0.8rem;
    margin-bottom: 2.4rem;
  }

  .slideout.profile-details .map-wrapper.for-empty {
    -webkit-filter: grayscale(1);
    filter: grayscale(1);
  }

  .slideout .block-accordion-wrapper {
    width: 100%;
    margin-bottom: 2.4rem;
  }

  .slideout .block-accordion-wrapper .block-accordion-head {
    border: 0.1rem solid var(--border-color-primary);
    border-radius: 0.6rem;
    background: var(--neutral-color);
    padding: 1.6rem 2rem;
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

  .slideout .block-accordion-wrapper.is-opened .block-accordion-head {
    border-bottom-left-radius: 0;
    border-bottom-right-radius: 0;
  }

  .slideout .block-accordion-wrapper .block-accordion-head {
    position: relative;
  }

  .slideout .block-accordion-del {
    position: absolute;
    right: 0;
    top: 0;
    height: 100%;
    width: 40px;
    display: flex;
    justify-content: center;
    align-items: center;
  }

  .slideout .block-accordion-del img {
    cursor: pointer;
    display: none;
  }

  .slideout .block-accordion-wrapper .block-accordion-head:hover .block-accordion-del img {
    display: block !important;
  }

  .slideout .block-accordion-wrapper .block-accordion-head:hover,
  .slideout .block-accordion-wrapper .block-accordion-head:focus {
    border-color: #000515;
    color: #000515;
    cursor: pointer;
  }

  .slideout .block-accordion-head i {
    font-size: 1rem;
    margin-left: 0.4rem;
  }

  .slideout .block-accordion-wrapper .block-accordion-content {
    padding: 1.6rem 1.6rem;
    border: 0.1rem solid var(--border-color-primary);
    border-top: none;
    border-top-left-radius: 0;
    border-top-right-radius: 0;
    border-bottom-left-radius: 0.6rem;
    border-bottom-right-radius: 0.6rem;
    background: var(--background-color-primary);
    /* max-height: 64rem; */
    overflow-y: auto;
    overflow-x: hidden;
    display: none;
  }

  .slideout .block-accordion-wrapper.is-opened .block-accordion-content {
    display: block;
  }

  .slideout .block-accordion-wrapper .toggle-block {
    margin: 0;
  }

  .slideout .block-accordion-wrapper .level {
    margin: 0;
  }

  .slideout .block-accordion-wrapper .block-accordion-info {
    margin-bottom: 0.8rem;
  }

  .block-accordion-info.sp {
    margin-top: 1.6rem;
  }

  .block-accordion-info.sp .accordion-list-title {
    margin-bottom: 0.8rem;
    display: block;
    color: #666;
    font-size: 1.2rem;
  }

  .slideout .block-accordion-wrapper .block-accordion-timeline {
    margin-top: 1.6rem;
    padding-top: 1.6rem;
    border-top: 0.1rem solid var(--border-color-primary);
  }

  .slideout .input-group .input-label.main {
    margin-bottom: 1.6rem !important;
    display: block;
  }

  .slideout .slideout-content-wrapper .timeline-block {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-orient: vertical;
    -webkit-box-direction: normal;
    -ms-flex-direction: column;
    flex-direction: column;
    color: var(--text-color-secondary);
  }

  .slideout .slideout-content-wrapper .timeline-block:not(:first-child) {
    margin-top: -0.4rem;
  }

  .slideout .slideout-content-wrapper .timeline-block-head {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
  }

  .slideout .slideout-content-wrapper .timeline-label {
    width: 1.3rem;
    height: 1.3rem;
    border-radius: 50px;
    margin-right: 0.8rem;
    margin-left: 0.7rem;
    background: var(--border-color-button);
    -ms-flex-negative: 0;
    flex-shrink: 0;
  }

  .slideout .slideout-content-wrapper .timeline-details {
    width: 100%;
    font-weight: var(--font-bold);
    color: var(--text-color-primary);
  }

  .slideout .slideout-content-wrapper .timeline-block-content {
    margin-left: 1.33rem;
    padding: 1rem 0 1.6rem 1.4rem;
    border-left: 0.1rem solid var(--border-color-button);
    margin-top: -0.4rem;
    line-height: 2rem;
  }

  .slideout .timeline-block:last-of-type .timeline-block-content {
    border-color: transparent;
  }

  .slideout .slideout-content-wrapper .timeline-visit-link {
    color: var(--text-color-secondary);
  }

  .slideout .slideout-content-wrapper .timeline-visit-link:hover {
    color: var(--text-color-primary);
  }

  .slideout.profile-details .recent-contact-wrapper {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
  }

  .slideout.profile-details .recent-contact-wrapper .input-group {
    -webkit-box-flex: 1;
    -ms-flex: 1;
    flex: 1;
    margin-right: 0.8rem;
  }

  .slideout.profile-details .recent-contact:not(:first-of-type) {
    margin-left: -1rem;
  }

  .slideout.profile-details .recent-contact.qtip:before {
    background: #293645;
    border-color: transparent;
    color: var(--neutral-color);
    font-size: 1.3rem;
    width: -webkit-max-content;
    width: -moz-max-content;
    width: max-content;
    padding: 10px 16px;
    white-space: pre;
    text-align: left;
    left: 0;
    -webkit-transform: translate(-1rem, calc(100% + 8px));
    -ms-transform: translate(-1rem, calc(100% + 8px));
    transform: translate(-1rem, calc(100% + 8px));
  }

  .slideout.profile-details .recent-contact.qtip:after {
    display: none;
  }

  .slideout.profile-details .recent-contact-img {
    min-height: 3.2rem;
    min-width: 3.2rem;
    height: 3.2rem;
    width: 3.2rem;
    border: 0.2rem solid var(--neutral-color);
    border-radius: 50%;
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
  }

  .slideout.profile-details .recordings-transcripts-wrapper {
    margin-top: 1.2rem;
    border-radius: 0.7rem;
    border: 0.1rem solid var(--border-color-primary);
  }

  .slideout.profile-details .recording-controls-wrapper {
    margin: -2.4rem -2.4rem 2rem;
    padding: 2.4rem 2rem 1.6rem;
    position: sticky;
    top: 0;
    z-index: 10;
    width: calc(100% + 4.8rem);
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
    background: var(--background-color-primary);
    border-bottom: 0.1rem solid var(--border-color-primary);
  }

  .slideout.profile-details .record-transcripts-empty {
    height: calc(100vh - 200px);
    display: flex;
    align-items: center;
    justify-content: center;
    flex-direction: column;
    border: 1px solid var(--border-color-primary);
    border-radius: 8px;
    background-color: #f5f5f5;
  }

  .slideout.profile-details .record-transcripts-empty img {
    width: 200px;
  }

  .slideout.profile-details .recording-controls-wrapper .recording-empty {
    text-align: center;
  }

  .slideout.profile-details .recording-controls-wrapper .recording-empty img {
    max-width: 150px;
  }

  .slideout.profile-details .recording-wrapper .recording-player {
    width: 82%;
    margin-right: 1.4rem;
  }

  .slideout.profile-details .recording-wrapper .volume-control {
    width: 28%;
  }

  .slideout.profile-details .recording-transcripts-wrapper {
    padding: 1.4rem 0 2rem;
    margin-top: 0.8rem;
    border-radius: 0.6rem;
    position: relative;
  }

  .slideout.profile-details .recording-transcripts-wrapper .close-wrapper {
    position: absolute;
    top: 0.4rem;
    right: 0.4rem;
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    -webkit-box-pack: center;
    -ms-flex-pack: center;
    justify-content: center;
    width: 2.4rem;
    height: 2.4rem;
    border-radius: 5rem;
    cursor: pointer;
  }

  .slideout.profile-details .recording-transcripts-wrapper .close-icon {
    -webkit-transition: -webkit-filter 140ms ease-in-out 0s;
    transition: -webkit-filter 140ms ease-in-out 0s;
    -o-transition: filter 140ms ease-in-out 0s;
    transition: filter 140ms ease-in-out 0s;
    transition: filter 140ms ease-in-out 0s, -webkit-filter 140ms ease-in-out 0s;
    -webkit-filter: invert(42%) sepia(7%) saturate(423%) hue-rotate(173deg) brightness(90%) contrast(87%);
    filter: invert(42%) sepia(7%) saturate(423%) hue-rotate(173deg) brightness(90%) contrast(87%);
    width: 2rem;
  }

  .slideout.profile-details .close-wrapper:hover .close-icon {
    -webkit-filter: unset;
    filter: unset;
  }

  .slideout.profile-details .recording-transcripts-wrapper .transcript-bubble {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-orient: vertical;
    -webkit-box-direction: normal;
    -ms-flex-direction: column;
    flex-direction: column;
  }

  .slideout.profile-details .recording-transcripts-wrapper .transcript-bubble:not(:last-child) {
    margin-bottom: 1.4rem;
  }

  .slideout.profile-details .recording-transcripts-wrapper .transcript-bubble.agent-side {
    -webkit-box-align: start;
    -ms-flex-align: start;
    align-items: flex-start;
  }

  .slideout.profile-details .recording-transcripts-wrapper .transcript-bubble.customer-side {
    -webkit-box-align: end;
    -ms-flex-align: end;
    align-items: flex-end;
  }

  .slideout.profile-details .transcript-bubble .transcript-text {
    max-width: 80%;
    padding: 0.8rem 1.6rem;
    border: 0.1rem solid var(--border-color-button);
    border-radius: 0.6rem;
    margin-bottom: 0.4rem;
  }

  .slideout.profile-details .transcript-bubble.agent-side .transcript-text {
    background: var(--background-color-primary);
    border-bottom-left-radius: 0;
  }

  .slideout.profile-details .transcript-bubble.customer-side .transcript-text {
    border-bottom-right-radius: 0;
  }

  .slideout.profile-details .transcript-bubble .transcript-speakername-time {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    color: var(--text-color-secondary);
  }

  .slideout.profile-details .participants-wrapper {
    background: #293645;
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    -webkit-box-pack: justify;
    -ms-flex-pack: justify;
    justify-content: space-between;
    padding: 1.6rem 2.4rem;
    color: #f3f3f5;
    font-size: 1.3rem;
  }

  .slideout.profile-details .participants-wrapper .participant-img-wrapper {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
  }

  .slideout.profile-details .participants-wrapper .dropdown-trigger {
    padding-right: 1rem;
    padding-left: 0.5rem;
  }

  .slideout.profile-details .participants-wrapper .participant-img {
    min-height: 2.6rem;
    min-width: 2.6rem;
    height: 2.6rem;
    width: 2.6rem;
    border: 0.2rem solid #495461;
    border-radius: 50%;
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
  }

  .slideout.profile-details .participants-wrapper .participant-img:not(:first-of-type) {
    margin-left: -1rem;
  }

  .slideout.profile-details .participants-wrapper .participant-count {
    min-height: 2.6rem;
    min-width: 2.6rem;
    height: 2.6rem;
    width: 2.6rem;
    border: 0.2rem solid #495461;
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
    margin-left: -1rem;
    z-index: 10;
  }

  .slideout.profile-details .ongoing-call-wrapper {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    -webkit-box-pack: justify;
    -ms-flex-pack: justify;
    justify-content: space-between;
    font-size: 1.3rem;
    -ms-flex-negative: 0;
    flex-shrink: 0;
    height: 8rem;
    background: var(--background-color-dark);
    color: #f3f3f5;
    padding: 0 2.4rem;
  }

  .slideout.profile-details .ongoing-call-wrapper.light {
    background: var(--background-color-primary);
    border-top: 0.1rem solid var(--border-color-primary);
    color: var(--text-color-primary);
  }

  .slideout.profile-details .ongoing-call-wrapper .recipient-teammate-wrapper {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
  }

  .slideout.profile-details .ongoing-call-wrapper .recipient-teammate-avatar {
    margin-right: 0.8rem;
    width: 4.8rem;
  }

  .slideout.profile-details .ongoing-call-wrapper .call-time-script-wrapper {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-orient: vertical;
    -webkit-box-direction: normal;
    -ms-flex-direction: column;
    flex-direction: column;
  }

  .slideout.profile-details .ongoing-call-wrapper .call-time,
  .slideout.profile-details .ongoing-call-wrapper .acw-time {
    margin-bottom: 0.4rem;
  }

  .slideout.profile-details .ongoing-call-wrapper .acw-time.past {
    color: #ff4f4f;
  }

  .slideout.profile-details .ongoing-call-wrapper .call-options-trigger {
    font-weight: var(--font-bold);
    color: var(--neutral-color);
  }

  .slideout.profile-details .ongoing-call-wrapper .call-options-trigger:hover {
    color: #afb3b7;
  }

  .slideout.profile-details .ongoing-call-wrapper .call-action-wrapper {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
  }

  .slideout.profile-details .call-action-wrapper .call-action {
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
    border-radius: 0.6rem;
    margin-right: 0.4rem;
    -webkit-transition: background-color 140ms ease-in-out 0s;
    -o-transition: background-color 140ms ease-in-out 0s;
    transition: background-color 140ms ease-in-out 0s;
  }

  .slideout.profile-details .call-action-wrapper .call-action:hover {
    background: rgba(0, 0, 0, 0.17);
    cursor: pointer;
  }

  .slideout.profile-details .call-action-wrapper .call-action.for-end-call {
    background: #ce0000;
    margin-left: 0.4rem;
    margin-right: 0;
  }

  .slideout.profile-details .call-action-wrapper .call-action.for-end-call:hover {
    background: #ba0202;
  }

  .slideout.profile-details .call-action-wrapper .call-action .call-action-icon {
    width: 2.8rem;
  }

  .slideout.profile-details .call-action-wrapper .call-action.for-log-call {
    color: #f3f3f5;
    background: #495461;
    width: 8rem;
  }

  .slideout.profile-details .call-action-wrapper .call-action.for-log-call:hover {
    background: #515e6d;
  }

  .slideout.profile-details .ongoing-call-wrapper.light .call-action.for-log-call {
    color: #ffffff;
    background: var(--text-color-primary);
  }

  .slideout.profile-details .ongoing-call-wrapper.light .call-action.for-log-call:hover {
    background: #272829;
  }

  .slideout.profile-details .call-action-wrapper .call-action.for-next-call {
    background: var(--accent-color);
    width: 8.8rem;
  }

  .slideout.profile-details .call-action-wrapper .call-action.for-next-call:hover {
    background: #3a9861;
  }

  .slideout.profile-details .call-action-wrapper .call-action.for-next-call:active {
    background: var(--accent-color);
    -webkit-box-shadow: 0 0 0 0.125em rgba(39, 174, 96, 0.25);
    box-shadow: 0 0 0 0.125em rgba(39, 174, 96, 0.25);
  }

  .slideout.profile-details .script-wrapper {
    width: 100%;
    max-height: 48rem;
    background: #293645;
    color: #f3f3f5;
    -webkit-box-shadow: -1px 1px 5px 2px rgba(98, 103, 109, 0.08);
    box-shadow: -1px 1px 5px 2px rgba(98, 103, 109, 0.08);
    border: 0.1rem solid #3e4a57;
    border-radius: 0.6rem;
    font-size: 1.25rem;
  }

  .slideout.profile-details .script-wrapper .script-wrapper-header {
    height: 5.6rem;
    -ms-flex-negative: 0;
    flex-shrink: 0;
    padding: 0 2.4rem;
    border-top-left-radius: 0.4rem;
    border-top-right-radius: 0.4rem;
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    background: #293645;
    border-bottom: 0.1rem solid #3e4a57;
  }

  .slideout.profile-details .script-wrapper .header-text {
    font-size: 1.3rem;
  }

  .slideout.profile-details .header-text .fas {
    margin-right: 0.4rem;
  }

  .slideout.profile-details .script-wrapper .script-wrapper-body {
    padding: 2rem 2.4rem;
  }

  .slideout.profile-details .script-wrapper-body .script-head {
    font-weight: var(--font-bold);
    margin-bottom: 0.8rem;
    font-size: 1.3rem;
  }

  .slideout.profile-details .script-wrapper-body .script-text,
  .slideout.profile-details .script-wrapper-body .script-list {
    margin-bottom: 1.6rem;
    line-height: 2.2rem;
  }

  .slideout.profile-details .script-wrapper-body .script-list {
    list-style-type: disc;
    margin-left: 1.6rem;
  }

  .slideout.profile-details .script-wrapper-body .script-list-item {
    margin-bottom: 0.4rem;
  }

  .slideout.profile-details .script-wrapper-body .script-variable {
    padding: 0.1rem 0.8rem;
    border-radius: 25px;
    background-color: rgba(47, 187, 138, 0.14);
    color: var(--accent-color);
    white-space: nowrap;
  }

  .slideout.profile-details .call-log-back-link {
    font-size: 1.3rem;
    margin-bottom: 2rem;
    color: var(--text-color-primary);
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
  }

  .slideout.profile-details .call-log-back-link:hover {
    color: var(--link-color-hover);
  }

  .slideout.profile-details .call-log-back-link .fas {
    margin-right: 0.6rem;
    font-size: 1.5rem;
  }

  .slideout.profile-details .call-log-back-link .back-link-text {
    font-weight: var(--font-bold);
  }

  .slideout.profile-details .call-purpose-tag-wrapper,
  .slideout.profile-details .segment-tag-wrapper {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -ms-flex-wrap: wrap;
    flex-wrap: wrap;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
  }

  .slideout.profile-details .call-purpose-tag,
  .slideout.profile-details .segment-tag {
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
    max-width: fit-content;
    position: relative;
  }

  .slideout.profile-details .call-purpose-tag:hover {
    padding-right: 18px;
  }

  .slideout.profile-details .call-purpose-tag .close {
    position: absolute;
    right: 3px;
    top: 50%;
    transform: translateY(-50%);
    height: 100%;
    background: rgba(255, 255, 255, 0.658);
    border-radius: 50%;
    display: none;
  }

  .slideout.profile-details .new-purpose-input {
    border: none !important;
    width: 100%;
  }

  .slideout.profile-details .call-purpose-tag:hover .close {
    display: block;
  }

  .slideout.profile-details .call-purpose-tag .close img {
    height: 100%;
  }

  .slideout.profile-details .call-purpose-tag:hover {
    background: var(--neutral-color);
    cursor: pointer;
  }

  .slideout.profile-details .custom-fields-wrapper {
    padding: 1.2rem;
    margin-bottom: 0.8rem;
    border: 0.1rem solid var(--border-color-primary);
    border-radius: 0.6rem;
    background-color: var(--background-color-primary);
  }

  .slideout.profile-details .custom-fields-wrapper .static-content {
    min-width: 4rem;
  }

  .slideout.profile-details .custom-fields-wrapper .input-text.static-left {
    min-width: 8rem;
  }

  .slideout.profile-details .edit-variable .input-group {
    margin-bottom: 3rem;
  }

  .slideout.profile-details .edit-variable .input-group:last-child,
  .slideout.profile-details .edit-variable .input-sub-group:last-child {
    margin-bottom: 0;
  }

  .slideout.profile-details .edit-variable .input-sub-group:first-of-type {
    margin-top: 1.6rem;
  }

  .slideout.profile-details .variable-group {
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

  .slideout.profile-details .variable-group .delete-entry {
    -ms-flex-negative: 0;
    flex-shrink: 0;
  }

  .slideout.profile-details .variable-group .select-option {
    width: 92%;
  }

  .slideout.profile-details .variable-group ~ .input-text {
    width: 92%;
    margin-top: 0.8rem;
  }

  .slideout.profile-details .radio-select-group.for-sentiment {
    -webkit-box-pack: unset;
    -ms-flex-pack: unset;
    justify-content: unset;
  }

  .slideout.profile-details .radio-select-group.for-sentiment .radio-select-label {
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
    cursor: pointer;
    -webkit-transition: all 100ms ease-in-out;
    -o-transition: all 100ms ease-in-out;
    transition: all 100ms ease-in-out;
  }

  .slideout.profile-details .radio-select-group.for-sentiment .radio-select:checked + .radio-select-label {
    background: var(--background-color-primary);
    border-color: var(--border-color-button);
    -webkit-transform: scale(1.1);
    -ms-transform: scale(1.1);
    transform: scale(1.1);
  }

  .slideout.profile-details .checkbox-group {
    margin-top: 0;
    margin-bottom: 1.6rem;
    -webkit-box-align: start;
    -ms-flex-align: start;
    align-items: flex-start;
  }

  .slideout.profile-details .checkbox-label {
    margin-top: -0.3rem;
  }

  .slideout.profile-details .input-sub-group.with-date-block,
  .slideout.profile-details .input-sub-group.playbook-offset {
    margin-top: -0.8rem;
    margin-bottom: 1.6rem;
  }

  .slideout.profile-details .custom-date-block .static-input-group:first-child {
    margin-right: 1rem;
  }

  .slideout.profile-details .custom-date-block .input-text.static-left {
    width: 12rem;
    min-width: 12rem;
  }

  .slideout.profile-details .input-text.static-left.time-input {
    width: 8.6rem;
    min-width: 8.6rem;
  }

  .slideout.profile-details .custom-date-block,
  .slideout.profile-details .checkbox-group-wrapper {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    margin-left: 2rem;
  }

  /* ==== Attachments Slideout Styles ==== */
  .slideout.attachments-slideout.opened {
    width: 40rem;
  }

  .slideout.attachments-slideout .slideout-body {
    padding-top: 1.6rem;
    padding-bottom: 5.6rem;
  }

  .slideout-body .attachment-block:not(:last-child) {
    margin-bottom: 0.8rem;
  }

  .slideout-body .attachment-author {
    margin-bottom: 0.8rem;
    font-weight: var(--font-bold);
  }

  .slideout-body .attachment-card {
    width: 100%;
    background-color: var(--background-color-primary);
    border: 0.1rem solid var(--border-color-primary);
    border-radius: 0.6rem;
    margin-bottom: 1.6rem;
    padding: 0.8rem;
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

  .slideout-body .attachment-card:hover {
    background: var(--background-color-primary);
    cursor: pointer;
  }

  .slideout-body .attachment-card .attachment-preview {
    height: 4.8rem;
    width: 4.8rem;
    border-radius: 0.4rem;
    border: 0.1rem solid var(--border-color-primary);
    background: var(--background-color-primary);
    margin-right: 0.8rem;
    background-size: cover;
  }

  .slideout-body .attachment-card .attachment-details {
    width: calc(100% - 5.6rem);
  }

  .slideout-body .attachment-card .attachment-info {
    display: -ms-grid;
    display: grid;
    -ms-grid-columns: auto 1fr auto auto;
    grid-template-columns: auto 1fr auto auto;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
  }

  .slideout-body .attachment-card .attachment-icon {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    width: 1.4rem;
    height: 1.4rem;
  }

  .slideout-body .attachment-icon img {
    border-radius: 0.2rem;
  }

  .slideout-body .attachment-card .attachment-name {
    font-size: 1.3rem;
    width: 100%;
    padding: 0 0.4rem;
    white-space: nowrap;
    overflow: hidden;
    -o-text-overflow: ellipsis;
    text-overflow: ellipsis;
  }

  .slideout-body .attachment-card .attachment-download {
    display: none;
  }

  .slideout-body .attachment-card:hover .attachment-download {
    display: block;
  }

  .slideout-body .attachment-card .download-icon {
    border-radius: 5rem;
    width: 1.6rem;
    height: 1.6rem;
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
    -webkit-transition: background 140ms ease-in-out 0s;
    -o-transition: background 140ms ease-in-out 0s;
    transition: background 140ms ease-in-out 0s;
    background: var(--accent-color);
  }

  .slideout-body .attachment-card .download-icon:hover {
    cursor: pointer;
    background: #2b9056;
  }

  .slideout-body .attachment-card .attachment-size-date {
    font-size: 1.3rem;
    color: var(--text-color-secondary);
    margin-top: 0.2rem;
    width: 100%;
    white-space: nowrap;
    overflow: hidden;
    -o-text-overflow: ellipsis;
    text-overflow: ellipsis;
  }

  .slideout-body .attachment-label-wrapper {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
  }

  .slideout-body .attachment-label {
    border-radius: 0.2rem;
    margin-left: 0.4rem;
    margin-right: 0.4rem;
    width: 1.8rem;
    height: 1.8rem;
  }

  /* ==== Conversation Comments Slideout Styles ==== */
  .slideout.conversation-comments.opened {
    width: 40rem;
  }

  .slideout.conversation-comments .chat-conversation-wrapper {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-orient: vertical;
    -webkit-box-direction: normal;
    -ms-flex-direction: column;
    flex-direction: column;
    padding: 1.4rem 0;
    margin-right: 0.3rem;
  }

  .slideout.conversation-comments .chat-conversation-wrapper .chat-bubble {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-orient: vertical;
    -webkit-box-direction: normal;
    -ms-flex-direction: column;
    flex-direction: column;
    margin-bottom: 1.4rem;
  }

  .slideout.conversation-comments .chat-conversation-wrapper .chat-bubble.teammate-side {
    -webkit-box-align: start;
    -ms-flex-align: start;
    align-items: flex-start;
  }

  .slideout.conversation-comments .chat-conversation-wrapper .chat-bubble.agent-side {
    -webkit-box-align: end;
    -ms-flex-align: end;
    align-items: flex-end;
  }

  .slideout.conversation-comments .chat-bubble .chat-text {
    max-width: 80%;
    padding: 0.8rem 1.6rem;
    border: 0.1rem solid var(--border-color-primary);
    border-radius: 0.6rem;
    margin-bottom: 0.4rem;
  }

  .slideout.conversation-comments .chat-bubble.teammate-side .chat-text {
    background: var(--background-color-primary);
    border-bottom-left-radius: 0;
  }

  .slideout.conversation-comments .chat-bubble.agent-side .chat-text {
    border-bottom-right-radius: 0;
  }

  .slideout.conversation-comments .chat-bubble .agent-mention {
    background: #ffefe7;
    padding: 0.1rem 0.2rem;
    border-radius: 0.2rem;
  }

  .slideout.conversation-comments .chat-bubble .teammate-mention {
    background: #d2ebfd;
    padding: 0.1rem 0.2rem;
    border-radius: 0.2rem;
  }

  .slideout.conversation-comments .chat-bubble .chat-sendername-time {
    font-size: 1.3rem;
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    margin-top: 0.4rem;
    color: var(--text-color-secondary);
  }

  .slideout.conversation-comments .chat-bubble .chat-sender-avatar {
    width: 2.2rem;
    height: 2.2rem;
    border: 0.1rem solid var(--border-color-button);
  }

  .slideout.conversation-comments .chat-bubble.teammate-side .chat-sender-avatar {
    margin-right: 0.5rem;
  }

  .slideout.conversation-comments .chat-bubble.agent-side .chat-sender-avatar {
    margin-left: 0.5rem;
  }

  .slideout.conversation-comments .conversation-attachment-img {
    width: 14rem;
    height: 14rem;
    border-radius: 0.4rem;
    margin-top: 1rem;
    background-repeat: no-repeat;
    background-position: center center;
    background-size: cover;
    margin-bottom: 0.4rem;
  }

  .slideout.conversation-comments .conversation-attachment-img-overlay {
    height: 100%;
    width: 100%;
    position: relative;
    border-radius: 0.6rem;
    background: rgba(11, 16, 21, 0.35);
  }

  .slideout.conversation-comments .download-img-action {
    height: 2.6rem;
    width: 2.6rem;
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-pack: center;
    -ms-flex-pack: center;
    justify-content: center;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    background: var(--neutral-color);
    border: 0.1rem solid var(--border-color-button);
    cursor: pointer;
    border-radius: 5rem;
    position: absolute;
    right: 1.2rem;
    bottom: 1.2rem;
  }

  .slideout.conversation-comments .download-img-action:hover {
    background: var(--background-color-primary);
  }

  .slideout.conversation-comments .download-img-icon {
    width: 1.6rem;
  }

  .slideout.conversation-comments .comment-input-section {
    margin: 0 2rem 1rem;
  }

  .slideout.conversation-comments .file-upload-wrapper {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    min-height: 8rem;
    width: 90%;
    margin-top: 0.8rem;
    padding-left: 1.6rem;
    border: 0.1rem solid var(--border-color-button);
    border-radius: 0.6rem;
    color: var(--text-color-secondary);
    position: relative;
  }

  .slideout.conversation-comments .file-upload-icon-wrapper {
    height: 3.2rem;
    width: 3.2rem;
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: start;
    -ms-flex-align: start;
    align-items: flex-start;
    -webkit-box-pack: center;
    -ms-flex-pack: center;
    justify-content: center;
    margin-right: 1rem;
  }

  .slideout.conversation-comments .file-upload-icon {
    width: 3rem;
  }

  .slideout.conversation-comments .file-upload-name {
    font-weight: var(--font-bold);
    color: var(--text-color-secondary);
  }

  .slideout.conversation-comments .input-group {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
  }

  .slideout.conversation-comments .comment-input {
    padding: 1rem 0.8rem 1rem;
    border-top-left-radius: 0.4rem;
    border-top-right-radius: 0.4rem;
    resize: none;
    height: auto;
  }

  .slideout.conversation-comments .comment-input-actions {
    padding: 0.8rem;
    border: 0.1rem solid var(--border-color-button);
    border-top: 0;
    border-bottom-left-radius: 0.6rem;
    border-bottom-right-radius: 0.6rem;
  }

  .slideout.conversation-comments .comment-input-actions .action-icon-wrapper {
    height: 2.6rem;
    width: 2.6rem;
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

  .slideout.conversation-comments .comment-input-actions .action-icon {
    font-size: 1.6rem;
    color: #afb3b7;
  }

  .slideout.conversation-comments .comment-input-actions .action-icon-wrapper:hover {
    background: var(--background-color-primary);
    cursor: pointer;
  }

  .slideout.conversation-comments .comment-input-actions .action-icon-wrapper:hover .action-icon {
    color: var(--text-color-secondary);
  }

  /* ==== Calls Slideout Styles ==== */
  .slideout.profile-details .header-info .call-organizer {
    font-weight: var(--font-bold);
    font-size: 2rem;
  }

  .slideout.profile-details .header-info .call-info {
    color: var(--text-color-secondary);
    font-size: 1.3rem;
  }

  .slideout.profile-details .slideout-body.for-calls {
    margin: 0;
    padding: 0;
  }

  .slideout.profile-details .calls-slideout-body {
    display: none;
  }

  .slideout.profile-details .calls-slideout-body.is-active {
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
    font-size: 1.3rem;
  }

  .slideout.profile-details .calls-slideout-body .recording-controls-wrapper {
    padding: 2.4rem 2rem 1.6rem;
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
    background: var(--background-color-dark);
  }

  .slideout.profile-details .calls-slideout-body .recording-timetrack {
    margin: 1rem 1rem 1.6rem;
    padding: 0.1rem;
    height: 0.6rem;
    background: #3e4a57;
    width: 100%;
    position: relative;
  }

  .slideout.profile-details .calls-slideout-body .recording-timetrack::after {
    content: attr(data-duration);
    position: absolute;
    right: 0;
    top: 1rem;
    color: #f3f3f5;
  }

  .slideout.profile-details .calls-slideout-body .recording-timetrack::before {
    content: attr(data-current-time);
    position: absolute;
    left: 0;
    top: 1rem;
    color: #f3f3f5;
  }

  .slideout.profile-details .calls-slideout-body .recording-timetrack .time-indicator {
    height: 0.4rem;
    background: #f3f3f5;
    width: 60%;
  }

  .slideout.profile-details .calls-slideout-body .recording-controls {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
  }

  .slideout.profile-details .calls-slideout-body .recording-controls .recording-control {
    height: 4rem;
    width: 4rem;
    min-height: 4rem;
    min-width: 4rem;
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
    background: #162029;
    -webkit-transition: background-color 140ms ease-in-out 0s;
    -o-transition: background-color 140ms ease-in-out 0s;
    transition: background-color 140ms ease-in-out 0s;
  }

  .slideout.profile-details .calls-slideout-body .recording-controls .recording-control.play {
    height: 5.2rem;
    width: 5.2rem;
    min-height: 5rem;
    min-width: 5rem;
  }

  .slideout.profile-details .calls-slideout-body .recording-controls .recording-control:not(:last-of-type) {
    margin-right: 1rem;
  }

  .slideout.profile-details .calls-slideout-body .recording-controls .recording-control:hover,
  .slideout.profile-details .calls-slideout-body .recording-controls .recording-control:focus {
    background: #0c1116;
    cursor: pointer;
  }

  .slideout.profile-details .calls-slideout-body .recording-controls .recording-control:active {
    background: #162029;
  }

  .slideout.profile-details .calls-slideout-body .recording-controls .recording-control img {
    height: 2.5rem;
    width: 2.5rem;
  }

  .slideout.profile-details .calls-slideout-body .recording-controls .recording-control.play img {
    height: 3.8rem;
    width: 3.8rem;
  }

  .slideout.profile-details .calls-slideout-body .recording-transcripts-wrapper {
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
    padding: 1.4rem 1.8rem 1.4rem 2rem;
    margin-right: 0.3rem;
  }

  .slideout.profile-details .recording-transcripts-wrapper .transcript-bubble {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-orient: vertical;
    -webkit-box-direction: normal;
    -ms-flex-direction: column;
    flex-direction: column;
    margin-bottom: 1.4rem;
  }

  .slideout.profile-details .recording-transcripts-wrapper .transcript-bubble.agent-side {
    -webkit-box-align: start;
    -ms-flex-align: start;
    align-items: flex-start;
  }

  .slideout.profile-details .recording-transcripts-wrapper .transcript-bubble.customer-side {
    -webkit-box-align: end;
    -ms-flex-align: end;
    align-items: flex-end;
  }

  .slideout.profile-details .transcript-bubble .transcript-text {
    max-width: 80%;
    padding: 0.8rem 1.6rem;
    border: 0.1rem solid var(--border-color-button);
    border-radius: 0.6rem;
    margin-bottom: 0.4rem;
  }

  .slideout.profile-details .transcript-bubble.agent-side .transcript-text {
    background: var(--background-color-primary);
    border-bottom-left-radius: 0;
  }

  .slideout.profile-details .transcript-bubble.customer-side .transcript-text {
    border-bottom-right-radius: 0;
  }

  .slideout.profile-details .transcript-bubble .transcript-speakername-time {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    color: var(--text-color-secondary);
  }

  .slideout.profile-details .calls-slideout-body.call-disposition {
    padding-bottom: 2rem;
    margin-right: 0.3rem;
  }

  .slideout.profile-details .purpose-tag {
    font-size: 1.3rem;
    color: var(--text-color-secondary);
    padding: 0.2rem 1.2rem;
    border: 0.1rem solid var(--border-color-button);
    background: var(--background-color-primary);
    border-radius: 5rem;
  }

  .slideout.profile-details .calls-slideout-body .call-disposition-block {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-orient: vertical;
    -webkit-box-direction: normal;
    -ms-flex-direction: column;
    flex-direction: column;
    padding: 2rem 2.4rem 0;
  }

  .slideout.profile-details .call-disposition-block .call-disposition-head {
    font-weight: var(--font-bold);
    margin-bottom: 0.8rem;
  }

  .slideout.profile-details .call-disposition-block .call-disposition-info {
    color: var(--text-color-secondary);
    line-height: 1.9rem;
  }

  .slideout.profile-details .calls-slideout-body .action-link {
    font-size: 1.3rem;
  }

  .slideout.profile-details .calls-slideout-body .input-textarea {
    height: 6.8rem;
    margin-top: 0.8rem;
    padding-top: 0.6rem;
    padding-left: 0.8rem;
  }

  .slideout.profile-details .calls-slideout-body .call-log-card {
    border: 0.1rem solid var(--border-color-button);
    border-radius: 0.6rem;
    margin: 2rem 0 2rem;
  }

  .slideout.profile-details .calls-slideout-body .call-log-card-header {
    border-bottom: 0.1rem solid var(--border-color-button);
    background: var(--background-color-primary);
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    padding: 1.2rem 2rem;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    border-top-left-radius: 0.6rem;
    border-top-right-radius: 0.6rem;
  }

  .slideout.profile-details .calls-slideout-body .call-log-card-header-text {
    font-size: 1.3rem;
    font-weight: var(--font-bold);
    border: 0.1rem solid var(--border-color-button);
  }

  .slideout.profile-details .calls-slideout-body .call-log-card-body {
    padding: 1rem 2rem 0.6rem;
  }

  .slideout.profile-details .calls-slideout-body .call-log-block {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-orient: vertical;
    -webkit-box-direction: normal;
    -ms-flex-direction: column;
    flex-direction: column;
    padding: 0 0 1rem;
  }

  .slideout.profile-details .call-log-block .call-log-head {
    font-weight: var(--font-bold);
    margin-bottom: 0.6rem;
  }

  .slideout.profile-details .call-log-block .call-log-note {
    color: var(--text-color-secondary);
    line-height: 1.9rem;
  }

  .slideout.profile-details .calls-slideout-body.about {
    padding: 2rem;
    margin-right: 0.3rem;
  }

  .slideout.profile-details .calls-slideout-body .customer-info-block {
    margin-bottom: 1.4rem;
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
  }

  .slideout.profile-details .calls-slideout-body .customer-info-head {
    margin-right: auto;
  }

  .slideout.profile-details .calls-slideout-body .customer-info {
    color: var(--text-color-secondary);
  }

  .slideout.calls-slideout .profile-img-wrapper .profile-image {
    width: 13rem;
    border-radius: 0.4rem;
  }

  .slideout.calls-slideout .profile-details-preview {
    margin: 2rem -2rem 2rem;
    padding: 1.4rem 2.4rem;
    font-size: 1.3rem;
    text-align: left;
    border-top: 0.1rem solid var(--border-color-primary);
    border-bottom: 0.1rem solid var(--border-color-primary);
    background: var(--background-color-primary);
  }

  .slideout.calls-slideout .profile-details-preview .preview-wrapper {
    -webkit-box-orient: vertical;
    -webkit-box-direction: normal;
    -ms-flex-direction: column;
    flex-direction: column;
    -webkit-box-align: start;
    -ms-flex-align: start;
    align-items: flex-start;
  }

  .slideout.calls-slideout .profile-details-preview .preview-head {
    color: var(--text-color-secondary);
    margin-bottom: 0.2rem;
  }

  /* ==== Onboarding Slideout Styles ==== */
  .slideout.onboarding.opened {
    width: 40rem;
    background-color: var(--background-color-dark);
    color: var(--neutral-color);
  }

  .slideout.onboarding .button.is-link {
    color: #f3f3f5;
    background: #495461;
    border-color: transparent;
  }

  .slideout.onboarding .button.is-link:hover {
    background: #515e6d;
  }

  .slideout.onboarding .button.is-outlined {
    color: #f3f3f5;
    background: transparent;
    border: 0.2rem solid #495461;
  }

  .slideout.onboarding .button.is-outlined:hover {
    color: #f3f3f5;
    border-color: #515e6d;
  }

  .slideout.onboarding .button.is-outlined:focus:not(:active) {
    color: #f3f3f5;
  }

  .slideout.onboarding .slideout-header {
    background: #293645;
    border-bottom: none;
  }

  .slideout.onboarding .slideout-header .tasks-title {
    color: var(--neutral-color);
  }

  .slideout.onboarding .slideout-nav {
    border-bottom-color: #3e4a57;
  }

  .slideout.onboarding .slideout-nav .tabs a {
    color: #b1b1b5;
  }

  .slideout.onboarding .slideout-nav .tabs .is-active a {
    color: var(--neutral-color);
    border-bottom-color: var(--neutral-color);
  }

  .slideout.onboarding .slideout-nav .tabs .is-active a,
  .slideout.onboarding .slideout-nav .tabs a:hover {
    color: var(--neutral-color);
  }

  .slideout.onboarding .slideout-body::-webkit-scrollbar-track {
    background: transparent;
  }

  .slideout.onboarding .slideout-body::-webkit-scrollbar-thumb {
    background: #3e4a57;
  }

  .slideout.onboarding .slideout-body .onboarding-content {
    display: none;
  }

  .slideout.onboarding .slideout-body .onboarding-content.is-opened {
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
    padding-bottom: 8rem;
  }

  .slideout.onboarding .onboarding-content .onboarding-content-video-preview {
    height: 18rem;
    margin-bottom: 2.4rem;
    cursor: pointer;
  }

  .slideout.onboarding .onboarding-content .onboarding-content-video-wrapper {
    margin: 4rem 0;
  }

  .slideout.onboarding .onboarding-content .onboarding-content-video-caption {
    color: #b1b1b5;
  }

  .slideout.onboarding .onboarding-content .onboarding-content-header {
    border-bottom: 0.1rem solid #b1b1b5;
    padding: 0 1.2rem 2rem;
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-pack: justify;
    -ms-flex-pack: justify;
    justify-content: space-between;
  }

  .slideout.onboarding .onboarding-content .onboarding-content-header .header-text {
    font-size: 1.6rem;
  }

  .slideout.onboarding .onboarding-content .onboarding-content-header .setup-action-count {
    color: #b1b1b5;
  }

  .slideout.onboarding .onboarding-content .onboarding-content-item {
    padding: 2rem 1.2rem;
    border-bottom: 0.1rem solid #3e4a57;
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-pack: justify;
    -ms-flex-pack: justify;
    justify-content: space-between;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    color: #b1b1b5;
  }

  .slideout.onboarding .onboarding-content .onboarding-content-item.req-info {
    padding: 1.2rem;
    border-bottom: none;
    color: var(--neutral-color);
  }

  .slideout.onboarding .onboarding-content .onboarding-content-item .item-name {
    width: 88%;
    color: #b1b1b5;
    -webkit-transition: all 140ms ease-in-out 0s;
    -o-transition: all 140ms ease-in-out 0s;
    transition: all 140ms ease-in-out 0s;
  }

  .slideout.onboarding .onboarding-content .onboarding-content-item .item-name:hover {
    color: var(--neutral-color);
  }

  .slideout.onboarding .onboarding-content .onboarding-content-item.is-done .item-name {
    color: var(--neutral-color);
    font-weight: var(--font-bold);
  }

  .slideout.onboarding .onboarding-content .onboarding-content-item .item-icon {
    font-size: 1.8rem;
  }

  .slideout.onboarding .onboarding-content .onboarding-content-item.is-done .item-icon {
    color: var(--accent-color);
  }

  .slideout.onboarding .onboarding-content-item label {
    display: -webkit-inline-box;
    display: -ms-inline-flexbox;
    display: inline-flex;
    width: 100%;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    -webkit-box-orient: horizontal;
    -webkit-box-direction: reverse;
    -ms-flex-direction: row-reverse;
    flex-direction: row-reverse;
    -webkit-box-pack: justify;
    -ms-flex-pack: justify;
    justify-content: space-between;
  }

  .slideout.onboarding .onboarding-content-item input[type="checkbox"] {
    position: relative;
    -webkit-appearance: none;
    -moz-appearance: none;
    appearance: none;
    font-size: inherit;
    margin: 0;
    color: inherit;
    outline: none;
    font-family: "Font Awesome 5 Free";
    font-size: 1.8rem;
  }

  .slideout.onboarding .onboarding-content-item input[type="checkbox"]::after {
    content: "\f111";
    display: inline-block;
    text-align: center;
  }

  .slideout.onboarding .onboarding-content-item input[type="checkbox"]:checked::after {
    font-weight: 900;
  }

  .slideout.onboarding .onboarding-content-item input[type="checkbox"]:checked + .item-name {
    color: var(--neutral-color);
  }

  .slideout.onboarding .onboarding-content-item input[type="checkbox"]:checked::after {
    content: "\f058";
    color: var(--neutral-color);
  }

  .slideout.onboarding .onboarding-content-item.is-done input[type="checkbox"]:checked::after {
    color: var(--accent-color);
  }

  .slideout.onboarding .slideout-footer {
    background: #293645;
    border-top: none;
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -ms-flex-negative: 0;
    flex-shrink: 0;
    height: 6.4rem;
  }

  .slideout.onboarding .slideout-footer .button {
    width: 100%;
  }

  /* ==== Settings Slideout Styles ==== */
  .slideout.settings-slideout.opened {
    width: 58rem;
  }

  .slideout.settings-slideout .settings-divider {
    margin: 3.2rem -3rem;
    height: 0.1rem;
    background-color: var(--border-color-primary);
  }

  .slideout.settings-slideout .form-body {
    -webkit-box-flex: 1;
    -ms-flex-positive: 1;
    flex-grow: 1;
    padding: 2rem 2.4rem 2.6rem 3rem;
  }

  .slideout.settings-slideout .office-hours-tabs-wrapper {
    margin-bottom: 2.4rem;
  }

  .slideout.settings-slideout .custom-date-block {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    margin-top: 1.6rem;
    margin-bottom: 0.8rem;
  }

  .slideout.settings-slideout .radio-button-wrapper + .input-sub-group,
  .slideout.settings-slideout .checkbox-group + .input-sub-group {
    margin: 0.8rem 0 0;
  }

  .slideout.settings-slideout .input-sub-group p {
    margin: 0.8rem 0;
  }

  .slideout.settings-slideout .checkbox-group-wrapper .checkbox-group {
    margin: 0.6rem 1rem 1rem 0;
  }

  .slideout.settings-slideout .custom-date-block .input-text.static-left {
    width: 12rem;
    min-width: 12rem;
  }

  .slideout.settings-slideout .input-text.static-left.time-input,
  .slideout.settings-slideout .select-option.static-left.time-input {
    width: 8.6rem;
    min-width: 8.6rem;
  }

  .slideout.settings-slideout .custom-date-block .static-input-group {
    margin-right: 1rem;
  }

  .slideout.settings-slideout .static-input-group.small .input-text.static-left {
    width: 5rem;
    max-width: 5rem;
    text-align: center;
  }

  .slideout.settings-slideout .single-line.for-ivr-config-record .button {
    width: 100%;
    height: 3.4rem;
    font-size: 1.3rem;
  }

  .slideout.settings-slideout .single-line.for-ivr-config-record .button-icon {
    font-size: 1.6rem;
    margin-right: 0.8rem;
  }

  .slideout.settings-slideout .single-line.for-ivr-config-record .record-file-upload {
    width: 0.1px;
    height: 0.1px;
    opacity: 0;
    overflow: hidden;
    position: absolute;
    z-index: -1;
  }

  .slideout.settings-slideout .single-line.for-ivr-config-record .record-file-upload-btn {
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
    border-radius: 0.6rem;
    background: var(--neutral-color);
    -webkit-transition: all 140ms ease-in-out 0s;
    -o-transition: all 140ms ease-in-out 0s;
    transition: all 140ms ease-in-out 0s;
  }

  .slideout.settings-slideout .single-line.for-ivr-config-record .record-file-upload-btn:hover {
    border-color: var(--text-color-primary);
    color: var(--text-color-primary);
    cursor: pointer;
  }

  .slideout.settings-slideout .configure-keypress-block {
    margin-bottom: 2rem;
  }

  .slideout.settings-slideout .configure-keypress-block .single-line-child {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
  }

  .slideout.settings-slideout .configure-keypress-block .single-line-child.left {
    -webkit-box-pack: justify;
    -ms-flex-pack: justify;
    justify-content: space-between;
  }

  .slideout.settings-slideout .configure-keypress-block .keypress-number {
    height: 2.2rem;
    width: 2.2rem;
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-pack: center;
    -ms-flex-pack: center;
    justify-content: center;
    color: var(--text-color-primary);
    line-height: 2rem;
    border: 0.1rem solid var(--text-color-primary);
    border-radius: 5rem;
  }

  .slideout.settings-slideout .configure-keypress-block .single-line-child.left .select-option {
    width: 84%;
  }

  .slideout.settings-slideout .configure-keypress-block .single-line-child.right .select-option,
  .slideout.settings-slideout .configure-keypress-block .single-line-child.right .input-text {
    width: 82%;
    margin-right: 1.4rem;
  }

  .slideout.settings-slideout .configure-keypress-block .input-sub-group {
    padding-right: 5rem;
    margin-top: 0.4rem;
  }

  .slideout.settings-slideout .configure-keypress-block .text-back-wrapper {
    margin-left: 3.7rem;
    margin-right: 4.1rem;
    padding: 1.2rem;
    border: 0.1rem solid var(--border-color-primary);
    border-radius: 0.2rem;
    background-color: var(--background-color-primary);
  }

  .slideout.settings-slideout .configure-keypress-block .text-back-wrapper .input-sub-group {
    padding-right: 0;
  }

  .slideout.settings-slideout .text-back-wrapper .modal-separator.is-divider[data-content]::after {
    background-color: var(--background-color-primary);
  }

  .slideout.settings-slideout .text-back-wrapper .button-icon {
    font-size: 1.4rem;
  }

  .slideout.settings-slideout .text-back-wrapper .button-text {
    font-size: 1.3rem;
  }

  .slideout.settings-slideout .text-back-wrapper .record-file-upload-btn {
    background-color: var(--neutral-color);
  }

  /* ==== Import Errors Slideout Styles ==== */
  .slideout.import-errors.opened {
    width: 40rem;
  }

  .slideout.import-errors .slideout-body {
    padding-top: 2.4rem;
    padding-bottom: 5.6rem;
  }

  .slideout.import-errors .slideout-body {
    padding: 0 0 8rem 0;
    margin: 0 0.3rem 0 0;
  }

  .slideout.import-errors .error-row {
    padding: 2.4rem;
    border-bottom: 0.1rem solid var(--border-color-primary);
  }

  .slideout.import-errors .row-number {
    font-weight: var(--font-bold);
    margin-bottom: 1.6rem;
    font-size: 1.3rem;
  }

  .slideout.import-errors .row-error {
    font-size: 1.3rem;
    margin-top: -1rem;
    margin-bottom: 1.6rem;
  }

  .slideout.import-errors .row-error:last-child {
    margin-bottom: 0;
  }

  .slideout.import-errors .column-block:not(:last-child) {
    margin-bottom: 1.6rem;
  }

  .slideout.import-errors .column-block .column-name {
    color: var(--text-color-secondary);
    font-size: 1.3rem;
    margin-bottom: 0.8rem;
  }

  .slideout.import-errors .error-block {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: start;
    -ms-flex-align: start;
    align-items: flex-start;
  }

  .slideout.import-errors .column-block .error-block:not(:last-child) {
    margin-bottom: 0.4rem;
  }

  .slideout.import-errors .error-icon {
    width: 1.8rem;
    margin-right: 0.4rem;
    -ms-flex-negative: 0;
    flex-shrink: 0;
    -webkit-box-flex: 0;
    -ms-flex-positive: 0;
    flex-grow: 0;
  }

  /* ==== Create Campaign Slideout Styles ==== */
  .slideout.create-campaign-slideout.opened {
    width: 64rem;
  }

  .slideout.create-team.opened,
  .slideout.edit-team.opened {
    width: 47rem;
  }

  .slideout .rules-block-wrapper .rules-block {
    -ms-flex-wrap: wrap;
    flex-wrap: wrap;
    padding: 1.6rem 1.6rem 2rem;
  }

  .slideout .rules-block-wrapper .rules-label.first {
    width: 100%;
    margin-bottom: 0.8rem;
    line-height: 1.2;
  }

  .slideout .template-content-wrapper {
    border: 0.1rem solid var(--border-color-primary);
    border-radius: 0.6rem;
  }

  .slideout .unlink-template-notification {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-pack: justify;
    -ms-flex-pack: justify;
    justify-content: space-between;
    background: #fff4eb;
    border-bottom: 0.1rem solid var(--border-color-primary);
    padding: 1.4rem 2rem 1.4rem 1.4rem;
    border-top-left-radius: 0.6rem;
    border-top-right-radius: 0.6rem;
    margin-bottom: 2.4rem;
    line-height: 2rem;
    position: relative;
  }

  .slideout .unlink-template-notification .unlink-msg-wrapper {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
  }

  .slideout .unlink-template-notification.all-round {
    border-radius: 0.6rem;
    border: 0.1rem solid #e67e22;
  }

  .slideout .bottom-notification {
    background: var(--background-color-primary);
    border: 0.1rem solid var(--border-color-primary);
    padding: 1.6rem;
    border-radius: 0.6rem;
    line-height: 2rem;
  }

  .slideout .unlink-template-notification + .relay-modal-body.form-body {
    padding-top: 1.6rem;
  }

  .slideout .unlink-template-notification a,
  .slideout .bottom-notification a,
  .slideout .unlink-template-notification .notification-em {
    font-weight: var(--font-bold);
  }

  .slideout .unlink-template-notification .notification-close {
    position: absolute;
    top: 0.8rem;
    right: 0.8rem;
    cursor: pointer;
    font-size: 1.1rem;
    padding: 0.2rem;
  }

  .slideout .template-subject-title {
    font-weight: var(--font-bold);
    margin: 0 1.6rem;
  }

  .slideout .template-body {
    margin: 1.6rem;
  }

  .slideout .template-subject {
    border-bottom: 1px solid var(--border-color-primary);
    padding: 0 1.6rem 1.6rem;
    white-space: nowrap;
    transform: translateY(-8px);
    text-overflow: ellipsis;
    overflow: hidden;
    font-weight: bold;
    width: 100%;
  }

  .slideout .template-variable {
    font-style: italic;
  }

  /* ==== Setup Guide Slideout Styles ==== */
  .slideout.setup-guide.opened {
    width: 104rem;
  }

  .slideout.setup-guide .slideout-header {
    height: 7.2rem;
  }

  .slideout.setup-guide .slideout-body {
    margin: 0;
    padding: 0;
  }

  .slideout.setup-guide .guide-tabs-wrapper {
    padding: 2.4rem;
    border-bottom: 0.1rem solid var(--border-color-primary);
  }

  .slideout.setup-guide .guide-tabs-header {
    font-size: 1.5rem;
    margin-bottom: 2.4rem;
  }

  .slideout.setup-guide .guide-tabs-container {
    display: -ms-grid;
    display: grid;
    -ms-grid-columns: 1fr 1.6rem 1fr 1.6rem 1fr;
    grid-template-columns: repeat(3, 1fr);
    grid-gap: 1.6rem;
  }

  .slideout.setup-guide .guide-tabs-container .guide-tab-block {
    border: 0.1rem solid var(--border-color-button);
    border-radius: 0.6rem;
    padding: 1.6rem;
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    background: var(--neutral-color);
    -webkit-transition: all 140ms ease-in-out 0s;
    -o-transition: all 140ms ease-in-out 0s;
    transition: all 140ms ease-in-out 0s;
  }

  .slideout.setup-guide .guide-tabs-container .guide-tab-block.is-active {
    background: var(--text-color-primary);
    color: var(--neutral-color);
    border-color: var(--text-color-primary);
  }

  .slideout.setup-guide .guide-tabs-container .guide-tab-block.is-completed {
    background: var(--background-color-primary);
    color: var(--text-color-secondary);
  }

  .slideout.setup-guide .guide-tabs-container .guide-tab-block:hover {
    border-color: var(--text-color-primary);
    cursor: pointer;
  }

  .slideout.setup-guide .guide-tabs-container .guide-tab-block.is-active.is-completed {
    background: var(--text-color-primary);
    color: #afb3b7;
  }

  .slideout.setup-guide .guide-tab-block .guide-tab-select {
    height: 2.8rem;
    width: 2.8rem;
    -ms-flex-negative: 0;
    flex-shrink: 0;
    border: 0.1rem solid var(--border-color-button);
    border-radius: 5rem;
    margin-right: 1.6rem;
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    -webkit-box-pack: center;
    -ms-flex-pack: center;
    justify-content: center;
    background: var(--neutral-color);
    -webkit-transition: all 140ms ease-in-out 0s;
    -o-transition: all 140ms ease-in-out 0s;
    transition: all 140ms ease-in-out 0s;
  }

  .slideout.setup-guide .guide-tab-block:hover .guide-tab-select {
    border-color: var(--text-color-primary);
  }

  .slideout.setup-guide .guide-tab-block .guide-tab-inner {
    opacity: 0;
    background: var(--neutral-color);
    width: 1.8rem;
    height: 1.8rem;
    -ms-flex-negative: 0;
    flex-shrink: 0;
    border-radius: 5rem;
  }

  .slideout.setup-guide .guide-tab-block.is-active .guide-tab-select {
    background: var(--text-color-primary);
    border-color: var(--neutral-color);
  }

  .slideout.setup-guide .guide-tab-block.is-active .guide-tab-inner {
    opacity: 1;
  }

  .slideout.setup-guide .guide-tab-block .guide-tab-title {
    font-size: 1.5rem;
  }

  .slideout.setup-guide .guide-tab-block .guide-tab-subtext {
    color: var(--text-color-secondary);
  }

  .slideout.setup-guide .guide-tab-block.is-active .guide-tab-subtext {
    color: #afb3b7;
  }

  .slideout.setup-guide .guide-tab-block .completed-indicator {
    color: var(--accent-color);
    opacity: 0;
    margin-left: auto;
    font-size: 1.4rem;
  }

  .slideout.setup-guide .guide-tab-block.is-completed .completed-indicator {
    opacity: 1;
  }

  .slideout.setup-guide .guide-body {
    padding: 2.4rem;
    background: var(--background-color-primary);
  }

  .slideout.setup-guide .guide-body .guide-body-header {
    font-size: 1.5rem;
    margin-bottom: 0.4rem;
  }

  .slideout.setup-guide .guide-body .guide-body-subheader {
    margin-bottom: 1.6rem;
  }

  .slideout.setup-guide .guide-body .trial-rewards-wrapper {
    margin-bottom: 2.4rem;
    width: 64%;
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
  }

  .slideout.setup-guide .trial-rewards-wrapper .trial-rewards-label {
    margin-left: 0.8rem;
    -ms-flex-negative: 0;
    flex-shrink: 0;
  }

  .slideout.setup-guide .trial-rewards-wrapper .progress {
    height: 0.7rem;
    border-radius: 50rem;
    margin-bottom: 0 !important;
  }

  .slideout.setup-guide .trial-rewards-wrapper .progress::-webkit-progress-bar {
    background-color: #e8ecf1;
  }

  .slideout.setup-guide .trial-rewards-wrapper .progress::-webkit-progress-value {
    background-color: var(--accent-color);
    border-radius: 50rem;
  }

  .slideout.setup-guide .trial-rewards-wrapper .progress::-moz-progress-bar {
    background-color: var(--accent-color);
  }

  .slideout.setup-guide .trial-rewards-wrapper .progress::-ms-fill {
    background-color: var(--accent-color);
    border: none;
  }

  .slideout.setup-guide .guide-steps-wrapper {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
  }

  .slideout.setup-guide .guide-steps-wrapper .guide-steps-container {
    width: 64%;
    -ms-flex-negative: 0;
    flex-shrink: 0;
  }

  .slideout.setup-guide .guide-steps-wrapper .guide-step-block {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    padding: 1.6rem 2.4rem 1.6rem 1.6rem;
    border: 0.1rem solid var(--border-color-button);
    border-radius: 0.6rem;
    background: var(--neutral-color);
    margin-bottom: 1.6rem;
    -webkit-box-pack: justify;
    -ms-flex-pack: justify;
    justify-content: space-between;
    -webkit-transition: all 140ms ease-in-out 0s;
    -o-transition: all 140ms ease-in-out 0s;
    transition: all 140ms ease-in-out 0s;
  }

  .slideout.setup-guide .guide-steps-wrapper .guide-step-block:hover {
    border-color: var(--text-color-primary);
    cursor: pointer;
  }

  .slideout.setup-guide .guide-steps-wrapper .guide-step-block.is-completed {
    color: var(--text-color-secondary);
    background: var(--background-color-primary);
  }

  .slideout.setup-guide .guide-steps-wrapper .guide-step-block.is-completed:hover {
    border-color: var(--border-color-button);
    cursor: default;
  }

  .slideout.setup-guide .guide-step-block .step-title {
    margin-bottom: 0.2rem;
  }

  .slideout.setup-guide .guide-step-block .step-trial-reward {
    font-size: 1.3rem;
    color: var(--text-color-secondary);
  }

  .slideout.setup-guide .guide-step-block .step-completed-indicator {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
  }

  .slideout.setup-guide .guide-step-block .step-completed-checkbox {
    margin-right: 0.4rem;
  }

  .slideout.setup-guide .guide-steps-wrapper .guide-video-wrapper {
    padding-left: 1.6rem;
  }

  .slideout.setup-guide .guide-video-wrapper .header-text {
    margin-bottom: 1.6rem;
  }

  .slideout.setup-guide .guide-video-wrapper .video-container {
    margin-bottom: 0.8rem;
    border-radius: 0.6rem;
    width: 26rem;
  }

  /* ==== Notifications Slideout Styles ==== */
  .slideout.notifications.opened {
    width: 44rem;
  }

  .slideout.notifications .slideout-body {
    padding-top: 2.4rem;
    padding-bottom: 5.6rem;
  }

  .slideout.notifications .slideout-body {
    padding: 0 0 8rem 0;
    margin: 0 0.3rem 0 0;
  }

  .slideout.notifications .notification-row {
    padding: 2.4rem 1.2rem 1.2rem;
    border-bottom: 0.1rem solid var(--border-color-primary);
  }

  .slideout.notifications .notification-row .notification-row-header {
    margin-bottom: 0.8rem;
    margin-left: 1.2rem;
  }

  .slideout.notifications .notification-row .notification-block {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    position: relative;
    padding: 1.2rem;
    border-radius: 0.6rem;
    color: var(--text-color-secondary);
    background: var(--neutral-color);
    -webkit-transition: all 140ms ease-in-out 0s;
    -o-transition: all 140ms ease-in-out 0s;
    transition: all 140ms ease-in-out 0s;
  }

  .slideout.notifications .notification-row .notification-block:hover {
    background: var(--background-color-primary);
    cursor: pointer;
  }

  .slideout.notifications .notification-block .notification-avatar {
    width: 3.2rem;
    height: 3.2rem;
    margin-right: 1.6rem;
  }

  .slideout.notifications .notification-block .notification-time {
    width: 38%;
    text-align: right;
    margin-left: 0.8rem;
    font-size: 1.3rem;
  }

  .slideout.notifications .notification-block .notification-actions-wrapper {
    display: none;
  }

  .slideout.notifications .notification-row .notification-block.unread {
    color: var(--text-color-primary);
  }

  .slideout.notifications .notification-block.unread .notification-time {
    font-weight: var(--font-bold);
    color: var(--primary-color);
  }

  .slideout.notifications .notification-block:hover .notification-actions-wrapper {
    display: block;
    -ms-flex-negative: 0;
    flex-shrink: 0;
    position: absolute;
    right: 0.8rem;
    top: 1rem;
    padding: 0.4rem;
    background: var(--background-color-primary);
    -webkit-box-shadow: -8px 0px 24px 5px #f8fafb;
    box-shadow: -8px 0px 24px 5px #f8fafb;
  }

  .slideout footer.form-footer.level .button.is-rounded {
    border-radius: 99px;
  }

  /* ==== Workspaces Slideout Styles ==== */
  .workspace-menu {
    display: none;
  }

  .workspace-menu.is-opened {
    position: absolute;
    top: 0;
    background: var(--neutral-color);
    border-right: 0.1rem solid var(--border-color-primary);
    -webkit-box-shadow: 24px -5px 38px -32px rgba(0, 0, 0, 0.25);
    box-shadow: 24px -5px 38px -32px rgba(0, 0, 0, 0.25);
    width: 40rem;
    height: 100%;
    z-index: 1;
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-orient: vertical;
    -webkit-box-direction: normal;
    -ms-flex-direction: column;
    flex-direction: column;
  }

  .workspace-menu .workspace-header-wrapper {
    padding: 2.4rem 3.2rem 2.4rem;
    border-bottom: 0.1rem solid var(--border-color-primary);
  }

  .workspace-menu .workspace-header {
    font-size: 1.4rem;
    text-align: left;
    font-weight: var(--font-bold);
    margin-bottom: 1.6rem;
    position: relative;
  }

  .workspace-menu .close-button {
    position: absolute;
    top: 2.2rem;
    right: 4rem;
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

  .workspace-menu .close-button:hover {
    -webkit-filter: unset;
    filter: unset;
    cursor: pointer;
  }

  .workspace-header-wrapper .search-field {
    width: 100%;
    height: 3.2rem;
    font-size: 1.2rem;
    padding: 0.8rem 1rem 1.2rem 3.5rem !important;
  }

  .workspace-header-wrapper .search-icon {
    top: 0.4rem !important;
    margin-left: 0.6rem;
    color: #62676dd4 !important;
    font-size: 1.2rem !important;
  }

  .workspace-menu .workspace-block-wrapper {
    padding: 3.2rem 3.2rem 1.6rem;
    width: 100%;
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
    -webkit-box-flex: 1;
    -ms-flex-positive: 1;
    flex-grow: 1;
    overflow-y: auto;
  }

  .workspace-menu .more-workspaces {
    font-size: 1.2rem;
    margin-top: -1.6rem;
    margin-bottom: 2.4rem;
    -ms-flex-item-align: start;
    align-self: flex-start;
  }

  .workspace-menu .workspace-block {
    border: 0.1rem solid var(--border-color-primary);
    height: 7.2rem;
    width: 100%;
    max-width: 40rem;
    border-radius: 0.4rem;
    margin-bottom: 2.4rem;
    padding: 0 1.6rem;
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    -ms-flex-negative: 0;
    flex-shrink: 0;
    -webkit-transition: all 140ms ease-in-out 0s;
    -o-transition: all 140ms ease-in-out 0s;
    transition: all 140ms ease-in-out 0s;
  }

  .workspace-menu .workspace-block:hover {
    color: var(--text-color-primary);
    border-color: var(--text-color-primary);
    cursor: pointer;
  }

  .workspace-menu .workspace-block:hover .workspace-member-count {
    color: var(--text-color-primary);
  }

  .workspace-menu .workspace-block:active:not(:focus) {
    -webkit-box-shadow: 0 0 0 0.4rem #f0f6fb;
    box-shadow: 0 0 0 0.4rem #f0f6fb;
  }

  .workspace-menu .workspace-menu-footer {
    border-top: 0.1rem solid var(--border-color-primary);
    padding: 2.4rem 3.2rem;
  }

  .workspace-menu-footer .add-workspace-button {
    height: 4rem;
    width: 100%;
    -ms-flex-negative: 0;
    flex-shrink: 0;
  }

  .workspace-menu .workspace-block .workspace-img-wrapper {
    height: 4rem;
    width: 4rem;
    border-radius: 0.2rem;
    margin-right: 1.6rem;
    background-color: #87619e;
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

  .workspace-menu .workspace-block .workspace-img-wrapper::after {
    content: attr(data-workspace-initial);
    font-weight: var(--font-bold);
    font-size: 1.6rem;
    color: var(--neutral-color);
  }

  .workspace-menu .workspace-block .workspace-name {
    font-size: 1.3rem;
    font-weight: var(--font-bold);
    text-align: left;
  }

  .workspace-menu .workspace-block .workspace-member-count {
    color: var(--text-color-secondary);
    text-align: left;
    font-size: 1.3rem;
  }

  .workspace-menu .workspace-block .workspace-block-icon {
    margin-left: auto;
    margin-right: 0.4rem;
    font-size: 1.2rem;
    -webkit-transition: margin-right 300ms ease-in-out 0s;
    -o-transition: margin-right 300ms ease-in-out 0s;
    transition: margin-right 300ms ease-in-out 0s;
  }

  /* ==== Workspaces Slideout Styles ==== */
  .navigator-menu {
    display: none;
  }

  .navigator-menu .control.has-icons-right .icon {
    padding-top: 0;
  }

  .navigator-menu .input.search-field {
    padding: 0.2rem 1rem 0.4rem 1.6rem !important;
  }

  .navigator-menu.is-opened {
    position: absolute;
    top: 0;
    background: #fff;
    -webkit-box-shadow: 24px -5px 38px -32px rgba(0, 0, 0, 0.25);
    box-shadow: 24px -5px 38px -32px rgba(0, 0, 0, 0.25);
    width: 32rem;
    height: 100%;
    z-index: 1;
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-orient: vertical;
    -webkit-box-direction: normal;
    -ms-flex-direction: column;
    flex-direction: column;
    left: 6.6rem;
  }

  .navigator-menu.is-opened.is-dark {
    background: #293645;
    color: var(--neutral-color);
  }

  .navigator-menu .navigator-header-wrapper {
    padding: 2.4rem 2rem 1.6rem 2rem;
    border-bottom: 0.1rem solid var(--border-color-primary);
  }

  .navigator-menu.is-dark .navigator-header-wrapper {
    border-bottom: 0.1rem solid #3b4552;
  }

  .navigator-menu .navigator-header {
    font-size: 1.4rem;
    text-align: left;
    font-weight: var(--font-bold);
    margin-bottom: 2.6rem;
    position: relative;
  }

  .navigator-menu .close-button {
    position: absolute;
    top: 2.2rem;
    right: 3rem;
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

  .navigator-menu .close-button:hover {
    -webkit-filter: unset;
    filter: unset;
    cursor: pointer;
  }

  .navigator-menu.is-dark .close-button {
    -webkit-filter: invert(100%) sepia(100%) saturate(0%) hue-rotate(173deg) brightness(80%);
    filter: invert(100%) sepia(100%) saturate(0%) hue-rotate(173deg) brightness(80%);
  }

  .navigator-menu.is-dark .close-button:hover {
    -webkit-filter: invert(100%) sepia(100%) saturate(0%) hue-rotate(173deg) brightness(100%);
    filter: invert(100%) sepia(100%) saturate(0%) hue-rotate(173deg) brightness(100%);
  }

  .navigator-header-wrapper .search-field {
    width: 100%;
    height: 4rem;
    font-size: 1.3rem;
    padding: 0.4rem 1rem 0.4rem 1.6rem !important;
    background: #fff;
  }

  .navigator-header-wrapper .search-icon {
    top: 0.3rem !important;
    margin-left: 0.5rem;
    color: #62676dd4 !important;
    font-size: 1.2rem !important;
  }

  .navigator-menu .navigator-header-wrapper .input:focus {
    border: 2px solid #000515;
  }

  .navigator-menu.is-dark .navigator-header-wrapper .input {
    background-color: var(--background-color-dark);
    border-color: #3e4a57;
    color: var(--neutral-color);
  }

  .navigator-menu.is-dark .navigator-header-wrapper .input:focus {
    background-color: var(--background-color-dark) !important;
    border-color: #515e6d;
  }

  .navigator-menu .navigator-item-wrapper {
    padding: 1.2rem 2rem 1rem 1.2rem;
    -webkit-box-orient: vertical;
    -webkit-box-direction: normal;
    -ms-flex-direction: column;
    flex-direction: column;
    -webkit-box-flex: 1;
    -ms-flex-positive: 1;
    flex-grow: 1;
    overflow-y: auto;
    position: relative;
  }

  .navigator-menu .illustration-wrapper {
    background: #fff;
  }

  .navigator-menu .navigator-item-wrapper .wrapper-gradient {
    position: sticky;
    left: 0px;
    bottom: 0;
    height: 42px;
    -ms-flex-negative: 0;
    flex-shrink: 0;
    width: calc(100% + 2.4rem);
    margin-left: -1.2rem;
    margin-top: -2.4rem;
    background-image: -webkit-gradient(
      linear,
      left top,
      left bottom,
      from(rgba(245, 245, 245, 0)),
      to(rgb(245, 245, 245))
    );
    background-image: -o-linear-gradient(rgba(245, 245, 245, 0), rgb(245, 245, 245));
    background-image: linear-gradient(rgba(245, 245, 245, 0), rgb(245, 245, 245));
    pointer-events: none;
  }

  .navigator-menu.is-dark .navigator-item-wrapper .wrapper-gradient {
    background-image: -webkit-gradient(linear, left top, left bottom, from(rgba(41, 54, 69, 0)), to(rgb(41, 54, 69)));
    background-image: -o-linear-gradient(rgba(41, 54, 69, 0), rgb(41, 54, 69));
    background-image: linear-gradient(rgba(41, 54, 69, 0), rgb(41, 54, 69));
  }

  .navigator-menu.is-dark .navigator-item-wrapper::-webkit-scrollbar-track {
    background: transparent;
  }

  .navigator-menu.is-dark .navigator-item-wrapper::-webkit-scrollbar-thumb {
    background: #3e4a57;
  }

  .navigator-menu .navigator-item-wrapper .navigator-item {
    padding: 1.2rem;
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    color: #333;
    border-radius: 0.6rem;
    -webkit-transition: all 140ms ease-in-out 0s;
    -o-transition: all 140ms ease-in-out 0s;
    transition: all 140ms ease-in-out 0s;
    font-size: 1.2rem;
    margin-bottom: 0.4rem;
    margin-left: 1.2rem;
  }

  .navigator-menu .navigator-item-wrapper .navigator-item.disabled {
    cursor: not-allowed !important;
  }

  .navigator-menu .navigator-item-wrapper .upgrade-dropdown .upgrade-icon {
    position: absolute;
    right: 1.2rem;
  }

  .navigator-menu .navigator-item-wrapper .upgrade-dropdown:hover .upgrade-dropdown-content {
    min-width: 273px;
  }

  .navigator-menu .navigator-item-wrapper .navigator-icon {
    margin-right: 1.6rem;
    -ms-flex-negative: 0;
    flex-shrink: 0;
  }

  .navigator-menu .navigator-item-wrapper .nav-item-text {
    margin-right: 0.8rem;
    min-width: 10rem;
    max-width: 20rem;
    white-space: nowrap;
    overflow: hidden;
    -o-text-overflow: ellipsis;
    text-overflow: ellipsis;
  }

  .navigator-menu .navigator-item-wrapper .nav-item-count {
    margin-left: auto;
    -ms-flex-negative: 0;
    flex-shrink: 0;
  }

  .navigator-menu .navigator-item-wrapper .navigator-item.for-results {
    -webkit-box-pack: justify;
    -ms-flex-pack: justify;
    justify-content: space-between;
  }

  .navigator-menu .navigator-item-wrapper .navigator-item.is-active {
    color: var(--text-color-primary);
    font-weight: var(--font-bold);
  }

  .navigator-menu .navigator-item-wrapper .navigator-item:hover,
  .navigator-menu .navigator-item-wrapper .navigator-item.is-active {
    background: #efefef;
  }

  .navigator-menu.is-dark .navigator-item-wrapper .navigator-item {
    color: var(--neutral-color);
  }

  .navigator-menu.is-dark .navigator-item-wrapper .navigator-item:hover {
    background: rgb(77 88 100 / 0.6);
  }

  .navigator-menu.is-dark .navigator-item-wrapper .navigator-item.is-active {
    background: #4d5864;
    font-weight: var(--font-bold);
  }

  .navigator-menu .navigator-item-wrapper hr.nav-item-divider {
    /* width: calc(100% + 2.4rem); */
    margin: 1.2rem 0rem 1.2rem 2.4rem;
    height: 0.1rem;
    -ms-flex-negative: 0;
    flex-shrink: 0;
    background-color: var(--border-color-primary);
  }

  .navigator-menu.is-dark .navigator-item-wrapper hr.nav-item-divider {
    background-color: #3b4552;
  }

  .navigator-menu .navigator-item-wrapper .results-item {
    width: 72%;
    display: inline-block;
    overflow: hidden;
    -o-text-overflow: ellipsis;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .navigator-menu .navigator-item-wrapper .navigator-item-label {
    display: block;
    padding-top: 1.6rem;
    padding-left: 1.2rem;
    padding-bottom: 0.8rem;
    color: #999;
  }

  .navigator-menu .navigator-item-wrapper .attr-action {
    font-variant: all-small-caps;
    font-weight: var(--font-bold);
  }

  .navigator-menu .navigator-footer {
    padding: 1.6rem 1.2rem 2.4rem;
    color: var(--text-color-primary);
    /* background: var(--background-color-primary); */
    border-top: 1px solid var(--border-color-primary);
  }

  .navigator-menu .navigator-footer .footer-inner {
    background: #efefef;
    padding: 1.6rem 1.2rem;
    border-radius: 0.6rem;
  }

  .navigator-menu .navigator-footer .button,
  .navigator-menu .navigator-footer .button:active {
    width: 100%;
    margin-top: 0.8rem;
    border-radius: 0.4rem;
    color: var(--neutral-color);
    -ms-flex-negative: 0;
    flex-shrink: 0;
  }

  .navigator-menu.is-dark .navigator-footer {
    background: #293645;
    color: var(--neutral-color);
    border-top: none;
  }

  .navigator-menu.is-dark .navigator-footer .button,
  .navigator-menu.is-dark .navigator-footer .button:active {
    color: var(--text-color-primary);
    background: #ffffff;
    border-color: transparent;
  }

  .navigator-menu.is-dark .navigator-footer .button:hover {
    background-color: #f3f3f5;
  }

  .slideout-nested-text {
    padding-left: 3.5rem;
  }

  .slideout label[for="notification-audio"] {
    margin: 4px 0 12px;
    display: inline-block;
  }

  .admin-slideout .tabs a {
    font-size: 1.3rem;
  }

  .admin-slideout .tabs li.is-active a {
    border-color: #000515;
    color: #000515;
    font-weight: bold;
  }

  .admin-slideout .tabs li {
    margin-right: 2.4rem;
  }
`;
