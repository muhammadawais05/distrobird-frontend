import css from "styled-jsx/css";

export default css.global`
  /*
* Prefixed by https://autoprefixer.github.io
* PostCSS: v8.3.6,
* Autoprefixer: v10.3.1
* Browsers: last 4 version
*/

  /*Campaigns Page Styles*/
  .campaign-block-wrapper {
    background-color: var(--background-color-primary);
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
    padding: 0 3rem 8rem 3rem;
    width: 100%;
    margin: 0 auto;
    height: 100%;
    max-width: calc(1240px + 6rem);
  }

  .campaign-block-wrapper.is-empty {
    background-color: #f5f5f5;
  }

  .campaign-block-wrapper.thin {
    padding: 0 0 7.4rem;
    margin: 0;
  }

  .campaign-block-wrapper.no-right-sp {
    padding: 0 0 0rem 3rem;
  }

  .campaign-block-wrapper.after-summary {
    margin-top: 2.2rem;
    border-top: 0.1rem solid var(--border-color-primary);
  }

  .campaign-block {
    border: 0.1rem solid var(--border-color-button);
    border-radius: 0.6rem;
    margin-bottom: 2rem;
    max-width: 1240px;
  }

  .campaign-block.rm-margin {
    margin-bottom: 0rem;
  }

  .campaign-block.disabled {
    opacity: 0.7;
  }

  .level-item.campaign-stats {
    padding-right: 4rem;
  }

  .campaign-stats-wrapper .level-item.campaign-stats:not(.is-narrow) {
    flex-grow: unset !important;
  }

  .campaign-inner.is-empty {
    width: 100% !important;
    height: 100% !important;
    margin-bottom: 0 !important;
  }

  .dashboard-body {
    -webkit-box-orient: vertical;
    -webkit-box-direction: normal;
    -ms-flex-direction: column;
    flex-direction: column;
  }

  /* ==== Campaign Block Body Styles ==== */
  .campaign-body {
    padding: 2.2rem 2.5rem;
    background: var(--neutral-color);
    border-top-left-radius: 0.6rem;
    border-top-right-radius: 0.6rem;
    overflow: auto;
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    -webkit-transition: background-color 140ms ease-in-out 0s;
    -o-transition: background-color 140ms ease-in-out 0s;
    transition: background-color 140ms ease-in-out 0s;
  }

  .campaign-body:hover {
    background-color: rgba(255, 248, 239, 0.6);
  }

  .campaign-body .level {
    width: 100%;
  }

  .campaign-stats-wrapper {
    padding: 1.6rem 2.5rem;
    border-top: 0.1rem solid var(--border-color-button);
  }

  .campaign-body .campaign-details,
  .campaign-body .campaign-stats,
  .campaign-stats-wrapper .campaign-stats {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-orient: vertical;
    -webkit-box-direction: normal;
    -ms-flex-direction: column;
    flex-direction: column;
    -webkit-box-align: start;
    -ms-flex-align: start;
    align-items: center;
  }

  .campaign-block .campaign-body .level-item.campaign-details {
    align-items: flex-start;
  }

  .campaign-body .campaign-stats {
    margin-left: 4rem;
  }

  .campaign-stats-wrapper .level-item.campaign-stats {
    /* margin-right: 5.6rem; */
    align-items: center;
  }

  .campaign-body .level-left .campaign-stats {
    margin-left: 1.4rem;
    padding-left: 1.8rem;
    border-left: 0.1rem solid var(--border-color-primary);
  }

  .level-item.campaign-stats:last-child {
    padding-right: 0;
  }

  .campaign-stats-wrapper .level-item.campaign-stats:last-child {
    margin-right: 0;
  }

  .campaign-body .campaign-details .campaign-name,
  .campaign-body .campaign-stats .stat-number,
  .campaign-stats-wrapper .campaign-stats .stat-number {
    font-size: 1.4rem;
    font-weight: var(--font-bold);
    color: var(--text-color-primary);
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
  }

  .campaign-body .campaign-details .campaign-created-due,
  .campaign-body .campaign-stats .stat-type,
  .campaign-stats-wrapper .campaign-stats .stat-type {
    font-size: 1.2rem;
    margin-top: 0.3rem;
    color: var(--text-color-secondary);
  }

  .campaign-body .campaign-details .campaign-created-due {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
  }

  .campaign-body .campaign-details .campaign-created-due-separator {
    margin: 0 0.4rem;
  }

  .campaign-body .campaign-details .campaign-date-created-wrapper,
  .campaign-body .campaign-details .campaign-date-due-wrapper {
    color: var(--text-color-primary);
  }

  .campaign-body .campaign-details .campaign-date-created,
  .campaign-body .campaign-details .campaign-date-due,
  .campaign-body .campaign-details .campaign-time-due {
    color: var(--text-color-secondary);
  }

  .campaign-body .campaign-stats .assigned-team-member-wrapper {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
  }

  .campaign-body .campaign-stats .assigned-team-member {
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
    font-size: 1.1rem;
  }

  .campaign-body .campaign-stats .assigned-team-member:not(:first-of-type) {
    margin-left: -1rem;
  }

  .campaign-body .campaign-stats .assigned-team-member-count {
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
    margin-left: -1rem;
    z-index: 10;
  }

  /* ==== Campaign Block Progress Bar Styles ==== */
  .campaign-block .progress-bar-wrapper {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    width: 100%;
    margin-top: 0.4rem;
  }

  .campaign-block .progress-bar-label {
    font-size: 1.1rem;
    margin-right: 0.8rem;
    color: var(--text-color-primary);
  }

  .campaign-block .progress {
    width: 100%;
    height: 0.7rem;
    border-radius: 30rem;
    margin-bottom: 0 !important;
  }

  .campaign-block .progress::-webkit-progress-bar {
    background-color: #e8ecf1;
  }

  .campaign-block .progress::-webkit-progress-value {
    background-color: #e67e22;
    border-radius: 30rem;
  }

  .campaign-block .progress::-moz-progress-bar {
    background-color: #e67e22;
  }

  .campaign-block .progress::-ms-fill {
    background-color: #e67e22;
    border: none;
  }

  .campaign-block .send-type-label {
    font-size: 1.1rem;
    padding: 0.2rem 0.8rem;
    border: 0.1rem solid var(--border-color-primary);
    border-radius: 5rem;
    background-color: var(--background-color-primary);
    color: var(--text-color-primary);
    margin-top: -1.4rem;
  }

  /* ==== Campaign Block Footer Styles ==== */
  .campaign-footer {
    background-color: var(--background-color-primary);
    border-top: 0.1rem solid var(--border-color-button);
    border-bottom-left-radius: 0.6rem;
    border-bottom-right-radius: 0.6rem;
    padding: 1.4rem 2.5rem;
  }

  .campaign-footer .toggle-block {
    margin-top: 0;
    margin-bottom: 0;
  }

  .campaign-block.has-variant .campaign-footer {
    border-bottom-left-radius: 0;
    border-bottom-right-radius: 0;
  }

  .campaign-footer .sequence-label {
    font-size: 1.1rem;
    padding: 0.2rem 0.8rem;
    border: 0.1rem solid var(--border-color-button);
    border-radius: 5rem;
    background-color: var(--background-color-primary);
  }

  .campaign-footer .status-label {
    font-size: 1.1rem;
    padding: 0.2rem 1rem;
    border: 0.1rem solid var(--text-color-primary);
    border-radius: 5rem;
    background-color: var(--neutral-color);
  }

  .campaign-footer .status-label.scheduled {
    background-color: #ffdd5726;
    color: #8d7000;
    border-color: #c9a412;
  }

  .campaign-footer .status-label.in-progress,
  .campaign-footer .status-label.active {
    background-color: #cee4dd66;
    color: #008a5b;
    border-color: #007d5399;
  }

  .campaign-footer .status-label.completed {
    background-color: #eaeaea;
  }

  .campaign-footer .status-label.paused {
    background-color: #fff6f6;
    color: #ff303a;
    border-color: rgb(255 124 130);
  }

  .campaign-footer .status-label.draft {
    background-color: transparent;
    color: #000515;
    border-color: var(--border-color-primary);
  }

  .campaign-footer .toggle-block {
    margin-right: 2.5rem;
  }

  /* ==== Disabled Campaign Block Styles ==== */
  .campaign-block.disabled .campaign-body,
  .campaign-block.disabled .campaign-footer {
    background: var(--background-color-primary);
    color: var(--text-color-secondary);
    cursor: default;
  }

  .campaign-block.disabled .campaign-name,
  .campaign-block.disabled .stat-number,
  .campaign-block.disabled .campaign-date-created-wrapper,
  .campaign-block.disabled .campaign-date-due-wrapper {
    color: var(--text-color-secondary);
  }

  .campaign-block.disabled .campaign-icon img,
  .campaign-block.disabled .assigned-team-member {
    -webkit-filter: grayscale(1);
    filter: grayscale(1);
    border-color: var(--background-color-primary);
  }

  .campaign-block.disabled .assigned-team-member-count {
    background: var(--text-color-secondary);
    border-color: var(--background-color-primary);
  }

  .campaign-block.disabled .campaign-footer .sequence-label,
  .campaign-block.disabled .campaign-footer .status-label {
    border: 0.1rem solid var(--border-color-primary);
  }

  .campaign-block.disabled .button[disabled] {
    cursor: default;
  }

  .campaign-block.disabled .button[disabled]:hover {
    color: var(--text-color-primary);
    border-color: var(--border-color-button);
  }

  /* ==== Create Campaign Styles ==== */
  .campaign-title.input-text {
    font-size: 1.45rem;
    border-color: transparent;
    padding-left: 0.4rem;
    padding-right: 0.4rem;
    margin-right: 1rem;
    border-bottom: 0.1rem dashed var(--border-color-button);
  }

  .campaign-title.input-text:focus,
  .campaign-title.input-text:active {
    background: transparent;
    border-color: transparent;
    border-bottom-color: var(--border-color-hover);
  }

  .campaign-option-wrapper {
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
  }

  .campaign-option-wrapper .campaign-option-block {
    width: 30rem;
    height: 20.5rem;
    border: 0.1rem solid var(--border-color-button);
    border-radius: 0.2rem;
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

  .campaign-option-wrapper .campaign-option-block:not(:last-of-type) {
    margin-right: 2rem;
  }

  .campaign-option-wrapper .campaign-option-block:hover,
  .campaign-option-wrapper .campaign-option-block:focus {
    border-color: var(--primary-color);
    background: var(--background-color-primary);
    cursor: pointer;
    border-bottom-width: 0.8rem;
  }

  .campaign-option-wrapper .campaign-option-block:active {
    -webkit-box-shadow: 0 0 0 0.16rem rgba(50, 115, 220, 0.25);
    box-shadow: 0 0 0 0.16rem rgba(50, 115, 220, 0.25);
  }

  .campaign-option-wrapper .campaign-option-block .campaign-option-icon {
    height: 4rem;
    margin-bottom: 2rem;
  }

  .campaign-option-wrapper .campaign-option-block .campaign-option-title {
    font-size: 1.4rem;
    margin-bottom: 0.4rem;
  }

  .campaign-option-wrapper .campaign-option-block .campaign-option-desc {
    font-size: 1.3rem;
    line-height: 1.6rem;
    color: var(--text-color-secondary);
  }

  .campaign-block-wrapper.select-audience .filters-section {
    width: 100%;
  }

  .campaign-block-wrapper.select-audience .table.x-scroll th,
  .campaign-block-wrapper.select-audience .table.x-scroll td {
    min-width: 18rem;
    white-space: nowrap;
    text-align: left;
  }

  .campaign-notification-wrapper {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-orient: vertical;
    -webkit-box-direction: normal;
    -ms-flex-direction: column;
    flex-direction: column;
    font-size: 1.3rem;
    background: #293645;
    color: #f3f3f5;
    padding: 1.4rem;
    border-radius: 0.4rem;
    line-height: 2rem;
    margin: 2rem 3rem 0;
  }

  .campaign-notification-wrapper.twin {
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
  }

  .campaign-notification-wrapper.variant-notification {
    margin: 0;
  }

  .campaign-notification-wrapper .campaign-notification-em {
    font-weight: var(--font-bold);
    color: var(--neutral-color);
  }

  .campaign-notification-wrapper .notification-emoji {
    font-size: 2rem;
    margin-right: 0.8rem;
  }

  .campaign-notification-wrapper .button {
    color: #f3f3f5;
    background: #495461;
    border-color: transparent;
    height: 3.4rem;
    margin-left: auto;
  }

  .campaign-notification-wrapper .button:hover {
    background: #4d5864;
  }

  .campaign-body.campaign-step .level-left {
    width: 62%;
  }

  .campaign-body.campaign-step .level-right {
    width: 32%;
  }

  .campaign-body .level-left .variant-label-wrapper {
    margin-right: 2rem;
    margin-top: -0.8rem;
  }

  .campaign-body .level-left .campaign-icon {
    margin-right: 2rem;
    margin-top: -0.4rem;
  }

  .campaign-body .level-left .campaign-icon img {
    width: 2.6rem;
  }

  .campaign-body .campaign-message-wrapper {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    width: calc(100% - 4.6rem);
  }

  .campaign-body .campaign-message-wrapper,
  .campaign-body .campaign-start-date-wrapper {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-orient: vertical;
    -webkit-box-direction: normal;
    -ms-flex-direction: column;
    flex-direction: column;
    -webkit-box-align: start;
    -ms-flex-align: start;
    align-items: flex-start;
  }

  .campaign-body .campaign-message-preview,
  .campaign-body .campaign-start-date-txt {
    display: inline-block;
    width: 100%;
    white-space: nowrap;
    overflow: hidden;
    -o-text-overflow: ellipsis;
    text-overflow: ellipsis;
    font-size: 1.2rem;
    margin-top: 0.3rem;
    color: var(--text-color-secondary);
  }

  .campaign-body .campaign-subject,
  .campaign-body .campaign-start-date {
    font-size: 1.4rem;
    font-weight: var(--font-bold);
    color: var(--text-color-primary);
  }

  .campaign-body .campaign-subject {
    white-space: nowrap;
    max-width: 600px;
    text-overflow: ellipsis;
    overflow: hidden;
  }

  .campaign-body .variant-label {
    font-size: 1rem;
    padding: 0.2rem 0.8rem;
    border-radius: 5rem;
    font-family: var(--font-black);
  }

  .campaign-body .variant-label.main {
    border: 0.1rem solid #d87218;
    background-color: #f6e9de;
    color: #d87218;
  }

  .campaign-body .variant-label.variant {
    border: 0.1rem solid var(--accent-color);
    background-color: #dbf3d9;
    color: var(--accent-color);
  }

  .campaign-block.variant {
    position: relative;
    border-top: 0;
    border-top-right-radius: 0;
    border-top-left-radius: 0;
  }

  .campaign-block.variant .campaign-body {
    background-color: var(--background-color-primary);
  }

  .campaign-block.has-variant {
    margin-bottom: 0;
    border-bottom-left-radius: 0;
    border-bottom-right-radius: 0;
  }

  button.button.del {
    background-color: #fff6f6 !important;
    color: #ff303a !important;
    border-color: rgb(255 124 130) !important;
  }

  .campaign-block.variant .campaign-variant-actions {
    margin-left: auto;
  }

  .step-info {
    font-size: 1.3rem;
    margin-bottom: 2.2rem;
    margin-left: 2.5rem;
    font-weight: var(--font-bold);
    color: var(--text-color-secondary);
    padding-top: 1.6rem;
  }

  .campaign-draft-label {
    color: #8da2b7;
    background: #edf9ff;
    padding: 0.2rem 1rem;
    border: 0.1rem solid #8da2b7;
    font-size: 1rem;
    font-weight: var(--font-bold);
    border-radius: 5rem;
  }

  .campaigns.actions-bar {
    font-size: 1.3rem;
    z-index: 4;
  }

  .campaigns.actions-bar .level {
    width: 100%;
  }

  .campaigns.actions-bar .campaign-step-wrapper:not(:last-child) {
    margin-right: 4.4rem;
  }

  .campaigns.actions-bar .campaign-step-wrapper .step-status {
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
    background: #c3ceda;
    color: var(--neutral-color);
    margin-right: 1rem;
  }

  .campaigns.actions-bar .campaign-step-wrapper.current .step-status {
    background: var(--primary-color);
  }

  .campaigns.actions-bar .campaign-step-wrapper.done .step-status {
    background: var(--accent-color);
  }

  .campaigns.actions-bar .campaign-step-wrapper .step-name {
    color: var(--text-color-secondary);
  }

  .campaigns.actions-bar .campaign-step-wrapper.current .step-name,
  .campaigns.actions-bar .campaign-step-wrapper.done .step-name {
    color: var(--text-color-primary);
  }

  .campaigns.actions-bar .button.is-link {
    background-color: var(--accent-color);
    border-color: var(--accent-color);
  }

  .add-step-wrapper {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    padding: 1.4rem 2.5rem;
    background: var(--background-color-primary);
    border: 0.1rem dashed var(--border-color-button);
    border-radius: 0.2rem;
    margin-bottom: 2rem;
  }

  .add-step-wrapper .add-step {
    width: 100%;
    height: 3.8rem;
  }

  .audience-block {
    width: 100%;
    border: 0.1rem solid var(--border-color-primary);
    border-radius: 0.4rem;
    margin-bottom: 4rem;
    -webkit-transition: all 140ms ease-in-out 0s;
    -o-transition: all 140ms ease-in-out 0s;
    transition: all 140ms ease-in-out 0s;
  }

  .audience-block .audience-block-head {
    border-top-right-radius: 0.4rem;
    border-top-left-radius: 0.4rem;
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    height: 5rem;
    background-color: var(--background-color-primary);
    border-bottom: 0.1rem solid var(--border-color-primary);
    padding: 0 2rem;
    font-size: 1.4rem;
  }

  .audience-block .audience-block-head .audience-block-title {
    padding: 0.2rem 0.8rem;
    border: 0.1rem solid var(--border-color-button);
    border-radius: 5rem;
    background-color: var(--background-color-primary);
    font-size: 1.3rem;
  }

  .audience-block .audience-block-body {
    border-radius: 0.2rem;
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-orient: vertical;
    -webkit-box-direction: normal;
    -ms-flex-direction: column;
    flex-direction: column;
    font-size: 1.3rem;
  }

  .audience-block .audience-block-body .table-wrapper {
    padding: 0;
    margin-right: 0;
  }

  .exclusions-block-wrapper {
    overflow-y: auto;
    margin-top: 2.2rem;
    border-top: 0.1rem solid var(--border-color-primary);
    padding: 2rem 3rem;
    width: calc(100% - 0.8rem);
  }

  .exclusions-block {
    width: 100%;
    border: 0.1rem solid var(--border-color-primary);
    border-radius: 0.6rem;
    margin-bottom: 0 rem;
    max-height: 24rem;
    min-height: 5rem;
    -webkit-transition: all 140ms ease-in-out 0s;
    -o-transition: all 140ms ease-in-out 0s;
    transition: all 140ms ease-in-out 0s;
    -ms-flex-negative: 0;
    flex-shrink: 0;
  }

  .exclusions-block.is-opened {
    border-color: #000515;
  }

  .exclusions-block:not(.is-opened):hover,
  .exclusions-block.is-opened:hover .exclusions-block-head {
    border-color: #000515;
    cursor: pointer;
  }

  .exclusions-block .exclusions-label {
    padding: 0.2rem 0.8rem;
    border-radius: 5rem;
    text-align: center;
    display: inline-block;
  }

  .exclusions-block .exclusions-label.all {
    width: 10.4rem;
  }

  .exclusions-block .exclusions-label.included {
    color: var(--accent-color);
    border: 0.1rem solid var(--accent-color);
    background-color: rgba(39, 174, 96, 0.08);
    text-transform: capitalize;
  }

  .exclusions-block .exclusions-label.excluded {
    color: var(--accent-color-two);
    border: 0.1rem solid var(--accent-color-two);
    background-color: #ffeded;
    text-transform: capitalize;
  }

  .exclusions-block .exclusions-block-head {
    border-radius: 0.6rem;
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    height: 5rem;
    background-color: var(--background-color-primary);
    padding: 0 2.4rem;
    font-size: 1.4rem;
  }

  .exclusions-block.is-opened .exclusions-block-head {
    border-bottom: 0.1rem solid #000515;
    border-bottom-left-radius: 0;
    border-bottom-right-radius: 0;
  }

  .exclusions-block .exclusions-block-head .exclusions-head-text {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    margin-left: 3.2rem;
    margin-right: 0.8rem;
    -webkit-transition: all 140ms ease-in-out 0s;
    -o-transition: all 140ms ease-in-out 0s;
    transition: all 140ms ease-in-out 0s;
  }

  .exclusions-block.is-opened .exclusions-block-head .exclusions-head-text,
  .exclusions-block:hover .exclusions-block-head .exclusions-head-text {
    color: #000515;
  }

  .exclusions-block .exclusions-block-head .button {
    margin-left: auto;
  }

  .exclusions-head-text .input-text {
    font-size: 1.3rem;
    text-align: center;
    width: 4rem;
    border-color: transparent;
    padding-left: 0.4rem;
    padding-right: 0.4rem;
    margin-left: 0.4rem;
    margin-right: 0.4rem;
    background: var(--background-color-primary);
    border-bottom: 0.1rem dashed var(--border-color-button);
  }

  .exclusions-head-text .input-text:focus,
  .exclusions-head-text .input-text:active {
    border-color: transparent;
    border-bottom-color: var(--border-color-hover);
    outline: none;
  }

  .exclusions-block .exclusions-block-head .exclusions-count {
    font-weight: var(--font-bold);
    font-size: 1.3rem;
    margin-right: 0.4rem;
    margin-top: 0.3rem;
  }

  .exclusions-block .exclusions-block-body {
    border-radius: 0.2rem;
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-orient: vertical;
    -webkit-box-direction: normal;
    -ms-flex-direction: column;
    flex-direction: column;
    padding: 0 0 0rem 2.4rem;
    font-size: 1.3rem;
    max-height: 30rem;
    overflow-y: auto;
  }

  .exclusions-block .exclusions-block-row {
    height: 6.4rem;
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    -ms-flex-negative: 0;
    flex-shrink: 0;
    padding-right: 2.4rem;
  }

  .exclusions-block .exclusions-block-row:not(:last-of-type) {
    border-bottom: 0.1rem solid var(--border-color-primary);
  }

  .exclusions-block .exclusions-block-column {
    width: 24rem;
    white-space: nowrap;
    overflow: hidden;
    -o-text-overflow: ellipsis;
    text-overflow: ellipsis;
    margin-right: 1rem;
  }

  .exclusions-block .exclusions-block-column:nth-child(3) {
    width: 18rem;
  }

  .exclusions-block .exclusions-block-column:last-of-type {
    width: 14rem;
    margin-left: auto;
    margin-right: 0;
    text-align: right;
  }

  .exclusions-block .exclusions-block-column .customer-group {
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
  }

  .exclusions-block .exclusions-block-column .customer-group .customer-avatar {
    width: 2.6rem;
    height: 2.6rem;
    border-radius: 50%;
    margin-right: 0;
  }

  .exclusions-block .exclusions-block-column .customer-group .customer-name {
    margin-left: 1rem;
    white-space: nowrap;
    overflow: hidden;
    -o-text-overflow: ellipsis;
    text-overflow: ellipsis;
    margin: 0 1rem;
    text-align: left;
  }

  .campaign-msg-review-wrapper {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    height: 100%;
  }

  .campaign-msg-review-wrapper .audience-review-list-wrapper {
    border-right: 0.1rem solid var(--border-color-primary);
    width: 32rem;
    padding: 0;
    background-color: #ffffff;
    height: 100%;
  }

  .campaign-msg-review-wrapper .audience-review-list-wrapper .search-wrapper {
    width: 100%;
    padding: 0 2rem;
    height: 6rem;
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-orient: vertical;
    -webkit-box-direction: normal;
    -ms-flex-direction: column;
    flex-direction: column;
    -webkit-box-pack: center;
    -ms-flex-pack: center;
    justify-content: center;
    border-bottom: 0.1rem solid var(--border-color-primary);
  }

  .campaign-block-wrapper .input.search-field {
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
    -webkit-transition: border-color 140ms ease-in-out 0s;
    -o-transition: border-color 140ms ease-in-out 0s;
    transition: border-color 140ms ease-in-out 0s;
  }

  .campaign-block-wrapper .input.search-field::-webkit-input-placeholder {
    color: #999;
  }

  .campaign-block-wrapper .input.search-field::-moz-placeholder {
    color: #999;
  }

  .campaign-block-wrapper .input.search-field:-ms-input-placeholder {
    color: #999;
  }

  .campaign-block-wrapper .input.search-field::-ms-input-placeholder {
    color: #999;
  }

  .campaign-block-wrapper .input.search-field::placeholder {
    color: #999;
  }

  .campaign-block-wrapper .search-icon {
    top: 0.3rem !important;
    margin-left: 0.5em;
    color: #62676dd4 !important;
    font-size: 1.2rem !important;
  }

  .campaign-block-wrapper .input.search-field:focus,
  .campaign-block-wrapper .input.search-field:active {
    border-color: var(--border-color-hover);
    -webkit-box-shadow: none;
    box-shadow: none;
  }

  .campaign-msg-review-wrapper .audience-review-list-wrapper .audience-review-list {
    height: calc(100% - 6rem);
    overflow-y: auto;
  }

  .campaign-msg-review-wrapper .audience-review-list .audience-review-list-item {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    height: 8rem;
    padding: 0 2rem;
    border-bottom: 0.1rem solid var(--border-color-primary);
    -webkit-transition: background-color 140ms ease-in-out 0s;
    -o-transition: background-color 140ms ease-in-out 0s;
    transition: background-color 140ms ease-in-out 0s;
  }

  .campaign-msg-review-wrapper .audience-review-list .audience-review-list-item:hover,
  .campaign-msg-review-wrapper .audience-review-list .audience-review-list-item.is-active {
    background-color: var(--background-color-primary);
    cursor: pointer;
  }

  .campaign-msg-review-wrapper .audience-review-list-item .campaign-member-avatar {
    width: 4rem;
    height: 4rem;
    border-radius: 0.2rem;
    margin-right: 1rem;
  }

  .campaign-msg-review-wrapper .audience-review-list-item .campaign-member-name {
    font-size: 1.3rem;
  }

  .campaign-msg-review-wrapper .audience-review-list-item .campaign-member-contact {
    font-size: 1.3rem;
    color: var(--text-color-secondary);
  }

  .campaign-msg-review-wrapper .audience-review-list-item .campaign-member-name,
  .campaign-msg-review-wrapper .audience-review-list-item .campaign-member-contact {
    width: 22.4rem;
    white-space: nowrap;
    overflow: hidden;
    -o-text-overflow: ellipsis;
    text-overflow: ellipsis;
  }

  .campaign-msg-review-wrapper .steps-review-wrapper {
    overflow-y: auto;
    background: var(--background-color-primary);
    padding: 2rem 3rem;
    width: calc(100% - 32.2rem);
  }

  .campaign-msg-review-wrapper .steps-review-wrapper .step-message-block {
    padding: 1.6rem 0 2rem 3.2rem;
    position: relative;
    border-left: 0.1rem solid #e67e22;
  }

  .campaign-msg-review-wrapper .steps-review-wrapper .step-message-block:last-of-type {
    border-color: transparent;
  }

  .campaign-msg-review-wrapper .steps-review-wrapper .step-message-block::before {
    content: attr(msg-day);
    position: absolute;
    left: 3.2rem;
    font-weight: var(--font-bold);
    color: var(--text-color-secondary);
    top: -0.5rem;
    display: block;
    font-size: 1.3rem;
  }

  .campaign-msg-review-wrapper .steps-review-wrapper .step-message-block::after {
    width: 1rem;
    height: 1rem;
    display: block;
    top: 0;
    position: absolute;
    left: -0.6rem;
    border-radius: 5rem;
    content: "";
    background: #e67e22;
  }

  .campaign-msg-review-wrapper .steps-review-wrapper .step-message-content {
    background: var(--neutral-color);
    border: 0.1rem solid var(--border-color-primary);
    border-radius: 0.4rem;
    margin-top: 1.6rem;
  }

  .campaign-msg-review-wrapper .steps-review-wrapper .content-header {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    background: var(--background-color-primary);
    border-bottom: 0.1rem solid var(--border-color-primary);
    border-top-left-radius: 0.4rem;
    border-top-right-radius: 0.4rem;
    height: 4.8rem;
    padding: 0 3rem;
  }

  .campaign-msg-review-wrapper .steps-review-wrapper .step-message-variant {
    font-size: 1rem;
    padding: 0.2rem 0.8rem;
    border-radius: 5rem;
    border: 0.1rem solid var(--accent-color);
    background-color: #dbf3d9;
    color: var(--accent-color);
  }

  .campaign-msg-review-wrapper .steps-review-wrapper .step-message-variant.main {
    border: 0.1rem solid #d87218;
    background-color: #f6e9de;
    color: #d87218;
  }

  .campaign-msg-review-wrapper .steps-review-wrapper .content-body {
    padding: 2rem 3rem;
    font-size: 1.3rem;
    margin: 0;
    width: 100%;
  }

  .campaign-msg-review-wrapper .content-body .template-subject-title {
    font-weight: var(--font-bold);
  }

  .campaign-msg-review-wrapper .content-body .template-body {
    line-height: 2rem;
  }

  .campaign-msg-review-wrapper .content-body .template-variable {
    font-style: italic;
  }

  .campaign-msg-review-wrapper .content-body .conversation-content-input {
    margin: 0;
  }

  .campaign-msg-review-wrapper .steps-review-wrapper .content-footer {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    border-top: 0.1rem solid var(--border-color-primary);
    height: 4.8rem;
    padding: 0 3rem;
  }

  .assign-channel-block {
    width: 96%;
    max-width: 96rem;
    background: var(--neutral-color);
    border: 0.1rem solid var(--border-color-primary);
    border-radius: 0.4rem;
    margin-bottom: 2.4rem;
  }

  .assign-channel-block-header {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    background: var(--background-color-primary);
    border-bottom: 0.1rem solid var(--border-color-primary);
    border-top-left-radius: 0.4rem;
    border-top-right-radius: 0.4rem;
    height: 4.8rem;
    padding: 0 2.4rem;
  }

  .assign-channel-block .assign-channel-block-header .header-text {
    font-size: 1.3rem;
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    margin-right: 0.4rem;
  }

  .assign-channel-block .assign-channel-block-header .header-label {
    height: 2rem;
    width: 2rem;
    display: inline-block;
    color: var(--neutral-color);
    text-align: center;
    line-height: 1.8rem;
    margin-right: 0.8rem;
    border-radius: 5rem;
    background-color: #d87218;
  }

  .assign-channel-block .assign-channel-block-body {
    padding: 2.4rem;
    font-size: 1.3rem;
    width: 100%;
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
  }

  .assign-channel-block .assign-channel-block-body .body-content {
    padding-right: 6.4rem;
    width: 50%;
  }

  .assign-channel-block .assign-channel-block-body .body-content.right {
    padding-left: 0.8rem;
    padding-right: 0;
    width: 50%;
  }

  .assign-channel-block .assign-channel-block-body .input-label {
    margin-bottom: 0.8rem;
  }

  .assign-channel-block .assign-channel-block-body .input-sub-group:first-child {
    margin-top: 0;
  }

  .assign-channel-block .assign-channel-block-body .input-sub-group.inline {
    padding-left: 2rem;
  }

  .assign-channel-block .assign-channel-block-body .custom-date-block,
  .assign-channel-block .assign-channel-block-body .checkbox-group-wrapper {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    margin-left: 2rem;
  }

  .assign-channel-block .assign-channel-block-body .custom-date-block .input-text.static-left {
    width: 12rem;
    min-width: 12rem;
  }

  .assign-channel-block .assign-channel-block-body .input-text.static-left.time-input {
    width: 8.6rem;
    min-width: 8.6rem;
  }

  .assign-channel-block .assign-channel-block-body .input-desc-text {
    display: block;
    margin-top: 1.6rem;
    margin-bottom: 0.8rem;
  }

  .assign-channel-block .assign-channel-block-body .input-desc-text:first-of-type:not(:last-of-type) {
    margin-top: 0;
  }

  .assign-channel-block .assign-channel-block-body .input-desc-em {
    font-weight: var(--font-bold);
  }

  .assign-channel-block .assign-channel-block-body .checkbox-group:first-child {
    margin-top: 0;
  }

  .campaign-block-wrapper .channel-type-block {
    border: 0.1rem solid var(--border-color-primary);
    border-radius: 0.2rem;
    padding: 1rem 2.4rem;
    height: 7.2rem;
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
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

  .campaign-block-wrapper .channel-type-block:not(:last-of-type) {
    margin-bottom: 2rem;
  }

  .campaign-block-wrapper .channel-type-block .assigned-teammember-avatar-wrapper {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
  }

  .campaign-block-wrapper .channel-type-block .assigned-teammember-avatar {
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

  .campaign-block-wrapper .channel-type-block .assigned-teammember-avatar:not(:first-of-type) {
    margin-left: -1.3rem;
  }

  .campaign-block-wrapper .channel-type-block .assigned-teammember-count {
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
    margin-left: -1.3rem;
  }

  .campaign-block-wrapper .channel-type-block .channel-type-details-wrapper {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-orient: vertical;
    -webkit-box-direction: normal;
    -ms-flex-direction: column;
    flex-direction: column;
    width: calc(100% - 4rem);
    overflow: hidden;
    margin-left: 0.8rem;
  }

  .campaign-block-wrapper .channel-type-block .channel-type-details {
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

  .campaign-block-wrapper .channel-type-block .channel-type-details.single {
    display: block;
    width: 100%;
    white-space: nowrap;
    overflow: hidden;
    -o-text-overflow: ellipsis;
    text-overflow: ellipsis;
  }

  .campaign-block-wrapper .channel-type-block .channel-type-details-left {
    font-size: 1.3rem;
    width: 58%;
    white-space: nowrap;
    overflow: hidden;
    -o-text-overflow: ellipsis;
    text-overflow: ellipsis;
  }

  .campaign-block-wrapper .channel-type-block .channel-type-details-right {
    font-size: 1.3rem;
    color: var(--text-color-secondary);
    width: 38%;
    text-align: right;
    white-space: nowrap;
    overflow: hidden;
    -o-text-overflow: ellipsis;
    text-overflow: ellipsis;
  }

  .campaign-block-wrapper .channel-type-block .assigned-teammember-info {
    font-size: 1.3rem;
    margin-top: 0.2rem;
    color: var(--text-color-secondary);
    width: 100%;
    white-space: nowrap;
    overflow: hidden;
    -o-text-overflow: ellipsis;
    text-overflow: ellipsis;
  }

  .campaign-block-wrapper .channel-type-block .assigned-teammember-info .info-head {
    color: var(--text-color-primary);
  }

  .campaign-block-wrapper .channel-type-block .delete-block {
    position: absolute;
    top: 0;
    right: 0;
    font-size: 1.3rem;
    padding: 0.4rem 0.6rem;
    color: var(--text-color-secondary);
    display: none;
  }

  .campaign-block-wrapper .channel-type-block:hover {
    cursor: pointer;
    background-color: var(--background-color-primary);
  }

  .campaign-block-wrapper .channel-type-block:hover .delete-block {
    cursor: pointer;
    display: block;
    background-color: var(--background-color-primary);
  }

  .assign-channel-block .assign-channel-block-body .campaign-notification-wrapper {
    margin: 0 0 2rem;
  }

  .assign-channel-block .assign-channel-block-body .campaign-notification-wrapper:last-child,
  .settings-block .campaign-notification-wrapper {
    margin: 0;
  }

  .assign-channel-block .assign-channel-block-body .checkbox-group {
    margin-top: 1rem;
  }

  .assign-channel-block .assign-channel-block-body .recipients-preview-top,
  .assign-channel-block .assign-channel-block-body .recipients-preview-bottom {
    margin-bottom: 0.8rem;
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
  }

  .assign-channel-block .assign-channel-block-body .recipients-preview-avatar-wrapper,
  .assign-channel-block .assign-channel-block-body .recipients-preview-avatar {
    margin-right: 0.8rem;
    height: 4rem;
    width: 4rem;
    border-radius: 0.2rem;
  }

  .assign-channel-block .assign-channel-block-body .recipients-preview-avatar-wrapper.empty {
    border: 0.2rem solid var(--border-color-button);
  }

  .assign-channel-block .conversation-content-input {
    width: 100%;
    margin: 0;
  }

  .interpunct-lg {
    font-size: 2rem;
    vertical-align: middle;
    color: #000515;
  }

  .exclusions-head-text {
    min-height: 3.8rem;
    line-height: 3.8rem;
  }

  .close-btn-icon {
    position: absolute;
    top: 50%;
    display: none;
    background: rgba(255, 255, 255, 0.7);
    height: 24px;
    border-radius: 50%;
    transform: translateY(-50%);
    width: 24px;
    right: 3px;
  }

  .close-btn-icon img {
    width: 18px;
  }

  .button:hover .close-btn-icon {
    display: flex;
    align-items: center;
    justify-content: center;
  }

  .campaign-block:last-of-type .upgrade-dropdown .upgrade-dropdown-content {
    bottom: 110%;
    left: unset;
    right: 0;
  }
`;
