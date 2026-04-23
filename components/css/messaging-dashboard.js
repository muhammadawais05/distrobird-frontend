import css from "styled-jsx/css";

export default css.global`
  /*
* Prefixed by https://autoprefixer.github.io
* PostCSS: v8.3.6,
* Autoprefixer: v10.3.1
* Browsers: last 4 version
*/

  /* ==== Inbox Global Styles ==== */
  #main-wrapper {
    position: relative;
  }

  .dashboard-body {
    -webkit-box-orient: horizontal;
    -webkit-box-direction: normal;
    -ms-flex-direction: row;
    flex-direction: row;
  }

  /* ==== Conversation List Wrapper ==== */
  .conversation-list-wrapper {
    width: 30%;
    padding: 0;
    height: 100%;
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-orient: vertical;
    -webkit-box-direction: normal;
    -ms-flex-direction: column;
    flex-direction: column;
  }

  section.conversation-list-wrapper .conversation-block-wrapper .conversation-block {
    background: #fff;
  }

  section.conversation-list-wrapper .conversation-block-wrapper .conversation-block:hover,
  section.conversation-list-wrapper .conversation-block-wrapper .conversation-block.is-active {
    background: #f5f5f5;
  }

  .conversation-block-wrapper .comments-reply-wrapper {
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
  }

  @media all and (min-width: 1400px) {
    .conversation-list-wrapper {
      width: 25%;
    }
  }

  .dashboard-wrapper.has-inline-slideout .conversation-list-wrapper {
    width: 30%;
  }

  .conversation-list-tag-wrapper {
    height: 6rem;
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-pack: justify;
    -ms-flex-pack: justify;
    justify-content: space-between;
    padding: 1.6rem 2rem;
    border-bottom: 0.1rem solid var(--border-color-primary);
    margin-bottom: 0;
  }

  .conversation-list-tag-wrapper .dropdown:not(:last-child) {
    margin-right: 2rem;
  }

  .conversation-list-tag-wrapper .dropdown .dropdown-trigger {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    font-weight: var(--font-bold);
    color: #000515;
    height: 3.5rem;
  }

  .conversation-list-tag-wrapper .dropdown .dropdown-trigger > span {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    margin-right: 1rem;
    white-space: nowrap;
  }

  .conversation-list-tag-wrapper .dropdown .dropdown-trigger > span i.fa-inbox {
    margin-right: 1rem;
  }

  .conversation-list-tag-wrapper .fliters-input {
    height: 3.2rem;
    margin-right: 0.8rem;
    font-size: 1.25rem;
    padding: 0.6rem 1rem;
  }

  .conversation-list-tag-wrapper .conversation-list-tag {
    height: 2.2rem;
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    padding: 0 1.8rem;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    background-color: var(--background-color-primary);
    border: 0.1rem solid var(--border-color-button);
    border-radius: 0.2em;
    cursor: pointer;
  }

  .conversation-filter-wrapper {
    height: 4.8rem;
    padding: 0 2rem;
    border-bottom: 0.1rem solid var(--border-color-primary);
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-pack: justify;
    -ms-flex-pack: justify;
    justify-content: space-between;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    font-size: 1.15rem;
  }

  .conversation-filter-wrapper .input-text {
    border: none;
    outline: none;
    width: auto;
    padding-left: 0;
  }

  .conversation-filter-wrapper .filter-text {
    text-align: right;
  }

  .conversation-block-wrapper {
    overflow-x: hidden;
    overflow-y: auto;
    -webkit-box-flex: 1;
    -ms-flex-positive: 1;
    flex-grow: 1;
  }

  .conversation-block-wrapper.is-empty {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-pack: center;
    -ms-flex-pack: center;
    justify-content: center;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    font-size: 6.4rem;
    color: var(--border-color-primary);
  }

  .conversation-block-wrapper::-webkit-scrollbar-track {
    background-color: var(--background-color-primary);
  }

  .conversation-block {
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
    padding: 1.6rem 2rem;
    font-size: 1.2rem;
    border-bottom: 0.1rem solid var(--border-color-primary);
    position: relative;
    -webkit-transition: background-color 140ms ease-in-out 0s;
    -o-transition: background-color 140ms ease-in-out 0s;
    transition: background-color 140ms ease-in-out 0s;
    cursor: pointer;
  }

  .media + .media {
    border-top: none;
    padding-top: 0;
  }

  .conversation-block.is-active {
    background-color: var(--background-color-grey);
  }

  .conversation-block.unread {
    background-color: var(--background-color-primary);
    position: relative;
  }

  .conversation-block.for-calls {
    min-height: 10.4rem;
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
  }

  .conversation-block .conversation-top-line {
    -ms-flex-negative: 0;
    flex-shrink: 0;
  }

  .conversation-block .conversation-top-line .media-left {
    margin-right: 1.4rem;
    width: 3.4rem;
    height: 3.4rem;
  }

  .conversation-block .conversation-top-line .sender-avatar {
    width: 3.4rem;
    height: 3.4rem;
    border-radius: 5rem;
    z-index: 1;
  }

  .conversation-block .conversation-top-line .unread-count {
    padding: 0.2rem 0.6rem;
    background-color: #27ae60;
    color: var(--neutral-color);
    font-weight: var(--font-bold);
    font-size: 0.9rem;
    border-radius: 5rem;
    margin-left: 0.5rem;
    display: none;
  }

  .conversation-block.unread .conversation-top-line .unread-count {
    display: block;
  }

  .conversation-block .conversation-top-line .conversation-sender-time {
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    display: -ms-grid;
    display: grid;
    -ms-grid-columns: auto 1fr auto auto;
    grid-template-columns: auto 1fr auto auto;
    margin-bottom: 1rem;
  }

  .conversation-block .conversation-top-line .sender-name,
  .conversation-block .conversation-top-line .sender-number {
    font-size: 1.15rem;
    color: var(--text-color-secondary);
    font-weight: var(--font-bold);
    line-height: 1;
    padding: 0.3rem 0.6rem 0.3rem 0;
    width: 100%;
    white-space: nowrap;
    overflow: hidden;
    -o-text-overflow: ellipsis;
    text-overflow: ellipsis;
  }

  .conversation-block.is-active .conversation-top-line .sender-name,
  .conversation-block.is-active .conversation-top-line .sender-number {
    color: var(--text-color-secondary);
  }

  .conversation-block.unread .conversation-top-line .sender-name,
  .conversation-block.unread .conversation-top-line .sender-number {
    font-weight: var(--font-bold);
    color: var(--text-color-primary);
  }

  .conversation-block .conversation-top-line .conversation-date-time {
    color: var(--text-color-secondary);
    font-size: 1.1rem;
    text-align: right;
  }

  .conversation-block.is-active .conversation-top-line .conversation-date-time,
  .conversation-block.unread .conversation-top-line .conversation-date-time {
    color: var(--text-color-primary);
  }

  .conversation-block .conversation-top-line .conversation-checkbox {
    display: none;
    margin-right: 0.5rem;
  }

  .conversation-block:hover .conversation-top-line .conversation-checkbox,
  .conversation-block .conversation-checkbox:checked {
    display: block;
  }

  .conversation-block .conversation-top-line .conversation-subject,
  .conversation-block .conversation-top-line .sender-name {
    margin-top: 0.4rem;
    color: var(--text-color-secondary);
    font-size: 1.3rem;
    font-weight: var(--font-bold);
    white-space: nowrap;
    overflow: hidden;
    -o-text-overflow: ellipsis;
    text-overflow: ellipsis;
  }

  .conversation-block.is-active .conversation-top-line .conversation-subject,
  .conversation-block.is-active .conversation-top-line .sender-name {
    color: var(--text-color-secondary);
  }

  .conversation-block.unread .conversation-top-line .conversation-subject,
  .conversation-block.unread .conversation-top-line .sender-name {
    color: var(--text-color-primary);
  }

  .conversation-block.unsnoozed .conversation-subject {
    color: #e67e22;
    font-weight: var(--font-bold);
    white-space: nowrap;
    overflow: hidden;
    -o-text-overflow: ellipsis;
    text-overflow: ellipsis;
  }

  .conversation-block .conversation-preview {
    margin-top: 1rem;
    white-space: nowrap;
    overflow: hidden;
    -o-text-overflow: ellipsis;
    text-overflow: ellipsis;
  }

  .conversation-block .attachment-icon {
    width: 1.2rem;
    margin-bottom: -0.1rem;
  }

  .conversation-block .call-icon {
    width: 0.9rem;
    margin-right: 0.2rem;
  }

  .conversation-block .voicemail-icon {
    width: 1.7rem;
    margin-right: 0.2rem;
    margin-bottom: -0.4rem;
  }

  .conversation-block .media-content {
    width: calc(100% - 4.6rem);
  }

  .conversation-block .agent-reply-wrapper {
    margin-top: 1.2rem;
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    padding-left: 0.6rem;
    color: var(--text-color-secondary);
  }

  .conversation-block .agent-assigned-wrapper {
    margin-top: 1.2rem;
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    padding-left: 0.6rem;
    color: var(--text-color-secondary);
  }

  .comments-reply-wrapper {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: start;
    -ms-flex-align: start;
    align-items: flex-start;
    margin-top: 0.4rem;
  }

  .comments-reply-inner-wrapper {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    -webkit-box-pack: justify;
    -ms-flex-pack: justify;
    justify-content: space-between;
    position: relative;
  }

  .comment-wrapper-inner-right .button {
    display: block;
    width: 36px;
    border: 0;
    background: transparent;
    cursor: pointer;
    border-radius: 5px;
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-pack: center;
    -ms-flex-pack: center;
    justify-content: center;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    margin-left: 1rem;
  }

  .comment-wrapper-inner-right .button img {
    height: 32px;
    width: 32px;
    max-width: unset !important;
    cursor: pointer;
  }

  .comment-wrapper-inner-right .divider {
    display: block;
    height: 25px;
    width: 1px;
    background: #e0e0e0;
    margin: 0 1.6rem;
  }

  .comment-wrapper-inner-right .button:hover {
    background: #dbdcdc;
  }

  .comment-wrapper-inner-right {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
  }

  .conversation-content.collapsed .comments-reply-wrapper {
    margin-top: 0.8rem;
  }

  .comments-reply-wrapper .commenter-wrapper {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
  }

  .comments-reply-wrapper .commenter {
    min-height: 2.4rem;
    min-width: 2.4rem;
    height: 2.4rem;
    width: 2.4rem;
    font-size: 1rem;
    border: 0.2rem solid var(--neutral-color);
    border-radius: 50%;
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
  }

  .comments-reply-wrapper .commenter.has-count {
    min-height: 2.4rem;
    min-width: 2.4rem;
    height: 2.4rem;
    width: 2.4rem;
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
  }

  .comments-reply-wrapper .commenter:not(:first-child) {
    margin-left: -1rem;
  }

  .comment-footer {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-pack: start;
    -ms-flex-pack: start;
    justify-content: flex-start;
    -webkit-box-align: start;
    -ms-flex-align: start;
    align-items: flex-start;
    padding-top: 1rem;
    padding-left: 3.3rem;
    width: calc(100% - 6rem);
  }

  .comment-footer span.interpunct {
    font-size: 2rem;
    padding: 0 0.6rem;
    line-height: 1.6rem;
  }

  .conversation-block.is-active .comments-reply-wrapper .commenter {
    border-color: var(--background-color-grey);
  }

  .conversation-block .comments-reply-wrapper {
    -webkit-box-pack: start;
    -ms-flex-pack: start;
    justify-content: flex-start;
  }

  .conversation-block.unread .comments-reply-wrapper .commenter {
    border-color: var(--background-color-primary);
  }

  .comments-reply-wrapper .comments-reply-text,
  .conversation-comments-wrapper .comments-reply-text {
    margin-left: 0.4rem;
    color: var(--text-color-secondary);
    font-size: 1.2rem;
    white-space: nowrap;
  }

  .conversation-block.is-active .comments-reply-text {
    color: var(--text-color-primary);
  }

  .conversation-comments-wrapper .comments-reply-text.close {
    padding: 1px 0.8rem;
    border: 1px solid #ff4f4f;
    border-radius: 66px;
    margin: 0.7rem 0 !important;
    font-size: 11px;
    display: inline-block;
    color: #ff4f4f;
  }

  /* ==== Conversation Content Wrapper ==== */
  .conversation-content-wrapper {
    width: 70%;
    height: 100%;
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-orient: vertical;
    -webkit-box-direction: normal;
    -ms-flex-direction: column;
    flex-direction: column;
    position: relative;
  }

  @media all and (min-width: 1400px) {
    .conversation-content-wrapper {
      width: 75%;
    }
  }

  .dashboard-wrapper.has-inline-slideout .conversation-content-wrapper {
    width: 70%;
  }

  .conversation-content-header {
    height: 6rem;
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -ms-flex-negative: 0;
    flex-shrink: 0;
    -webkit-box-pack: justify;
    -ms-flex-pack: justify;
    justify-content: space-between;
    -webkit-box-align: end;
    -ms-flex-align: end;
    align-items: flex-end;
    padding: 0.4rem 2rem;
    border-bottom: 0.1rem solid var(--border-color-primary);
  }

  .conversation-content-header .header-actions {
    margin-left: auto;
  }

  .conversation-content-header .header-action.date-filter {
    margin-left: 0.8rem;
  }

  .conversation-content-header .header-action.date-filter .calendar-filter-icon {
    margin-right: 0.2rem;
  }

  .header-action .button.is-outlined:not(.is-small) {
    border-color: transparent;
    font-weight: var(--font-bold);
  }

  .header-action .button.is-outlined:focus:not(:active) {
    outline: none;
    -webkit-box-shadow: none;
    box-shadow: none;
  }

  .header-action.tags .button {
    padding-left: 1.6rem;
  }

  .header-action.sort {
    margin-right: -0.5rem;
  }

  .header-action .more-actions {
    border-color: transparent;
    padding-right: 1.2rem;
    padding-left: 1.2rem;
    -webkit-transition: all 140ms ease-in-out 0s;
    -o-transition: all 140ms ease-in-out 0s;
    transition: all 140ms ease-in-out 0s;
    color: var(--text-color-primary);
  }

  .header-action .more-actions.sort {
    padding-right: 0.8rem;
    padding-left: 0.8rem;
    color: var(--text-color-primary);
  }

  .header-action .more-actions i.options-icon {
    padding-top: 0;
    font-size: 2.1rem;
    color: var(--text-color-primary);
  }

  .header-action .button.is-outlined.more-actions:hover {
    background: var(--background-color-primary);
    border-color: transparent;
  }

  .header-action .more-actions:focus:not(:active) {
    -webkit-box-shadow: none;
    box-shadow: none;
    outline: none;
    border-color: transparent;
  }

  .conversation-filter-menu {
    background: var(--background-color-primary);
    border-bottom: 0.1rem solid var(--border-color-primary);
    position: relative;
  }

  .conversation-filter-menu .conversation-filter-inner {
    padding: 1.6rem 4rem;
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -ms-flex-negative: 0;
    flex-shrink: 0;
    overflow-y: auto;
    overflow-x: unset;
    -ms-overflow-style: none;
  }

  .conversation-filter-menu .conversation-filter-inner::-webkit-scrollbar {
    display: none;
  }

  .conversation-filter-menu .dropdown:not(:last-child) {
    margin-right: 0.8rem;
  }

  .conversation-filter-menu .checkbox-select-group {
    -ms-flex-wrap: unset;
    flex-wrap: unset;
    padding-right: 2.4rem;
  }

  .conversation-filter-menu .checkbox-select-label {
    margin-right: 0.8rem;
    height: 3.2rem;
  }

  .conversation-filter-menu .calendar-filter-icon {
    font-size: 1.3rem;
    padding-top: 0;
  }

  .conversation-filter-menu .filter-stat-group {
    font-size: 1.25rem;
    margin-right: 4rem;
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
    -ms-flex-negative: 0;
    flex-shrink: 0;
  }

  .conversation-filter-menu .filter-stat-group .data-head {
    font-size: 1.45rem;
    font-weight: var(--font-bold);
  }

  .conversation-filter-menu p.data-text {
    font-size: 1.1rem;
  }

  .conversation-filter-menu .filter-scroll-action {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    padding: 1rem;
    background: var(--background-color-primary);
    height: 100%;
    position: absolute;
    top: 0;
  }

  .conversation-filter-menu .filter-scroll-action:hover {
    cursor: pointer;
    background: var(--background-color-primary);
    -webkit-transition: all 140ms ease-in-out 0s;
    -o-transition: all 140ms ease-in-out 0s;
    transition: all 140ms ease-in-out 0s;
  }

  .conversation-filter-menu .filter-scroll-action.left {
    left: 0;
    -webkit-box-shadow: 8px 0px 24px 0px var(--background-color-primary);
    box-shadow: 8px 0px 24px 0px var(--background-color-primary);
  }

  .conversation-filter-menu .filter-scroll-action.right {
    right: 0;
    -webkit-box-shadow: -8px 0px 24px 0px var(--background-color-primary);
    box-shadow: -8px 0px 24px 0px var(--background-color-primary);
  }

  .conversation-content-section {
    border-left: 0.1rem solid var(--border-color-primary);
    // -webkit-box-flex: 1;
    // -ms-flex-positive: 1;
    // flex-grow: 1;
    background: var(--background-color-primary);
    /* position: relative; */
  }

  .conversation-content-section.bt-space {
    padding-bottom: 45px;
  }

  .conversation-content-section .date-separator {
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
    padding-top: 0.8rem;
    /* padding-left: 8.4rem; */
    position: sticky;
    top: 1.4rem;
    z-index: 10;
    margin-bottom: -1.8rem;
  }

  .conversation-content-section .date-separator .dropdown {
    margin-left: 15px;
  }

  .conversation-content-section .date-separator .date-label {
    font-size: 1.15rem;
    color: var(--text-color-primary);
    padding: 0.4rem 1rem;
    border: 0.2rem solid #e67e22;
    border-radius: 5rem;
    background: var(--neutral-color);
    width: 15rem;
    text-align: center;
  }

  .conversation-content-section .separator-border {
    background: #e67e22;
    height: 0.2rem;
    margin: 0.3rem -2.4rem 4rem;
  }

  .conversation-alert-count {
    font-weight: bold;
    display: inline-flex;
    align-items: center;
    color: #000515;
    background: #fff;
    border: 2px solid #000515;
    position: absolute;
    top: 81px;
    left: 50%;
    z-index: 17;
    transform: translateX(-50%);
    margin-left: 5px;
    border-radius: 66px;
  }

  .conversation-alert-count .icon {
    color: #219653;
  }

  .conversation-alert-count .close {
    padding: 0 6px;
    /* width: 20px; */
    cursor: pointer;
    height: 26px;
    display: flex;
    align-items: center;
    justify-content: center;
    border-radius: 0 66px 66px 0;
  }

  .conversation-alert-count .close:hover {
    background-color: #f5f5f5;
  }

  .conversation-alert-count .close img {
    width: 20px;
  }

  .conversation-alert-count .conversion-alert-count-content {
    padding: 0px 6px 0 8px;
    height: 26px;
    cursor: pointer;
    display: inline-flex;
    align-items: center;
  }

  .conversation-content-section .conversation-loader-wrapper {
    color: var(--text-color-secondary);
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
    padding: 2.4rem 0;
    font-style: italic;
    position: absolute;
    background: #f5f5f5;
    z-index: 100;
    left: 0;
    top: 0;
    opacity: 0.7;
  }

  .conversation-content-section .conversation-loader-wrapper.bottom {
    top: unset;
    bottom: 0;
  }

  .conversation-content-section .conversation-loader-wrapper p {
    font-weight: var(--font-black);
    color: #000;
  }

  .conversation-timestamp {
    padding-right: 12px;
    margin-right: 12px;
    border-right: 1px solid rgba(0, 0, 0, 0.281);
  }

  .conversation-timestamp.bold {
    font-weight: bold;
    margin-bottom: 6px;
    display: inline-block;
  }

  .conversation-timestamp.no-header {
    border-right: 1px solid rgba(0, 0, 0, 0);
  }

  .timeline-block {
    padding-bottom: 3.2rem;
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    width: 100%;
  }

  .timeline-block .timeline-branch {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-orient: vertical;
    -webkit-box-direction: normal;
    -ms-flex-direction: column;
    flex-direction: column;
    width: 4.4rem;
    margin-right: 0.1rem;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    margin-bottom: -3.4rem;
  }

  .timeline-block .timeline-branch .timeline-time {
    height: 12px;
    min-height: 12px;
    min-width: 12px;
    width: 12px;
    border-radius: 50%;
    background: #000000;
    border: 2px solid #f5f5f5;
    margin-top: 3px;
  }

  .timeline-block.is-new .timeline-branch .timeline-time {
    background: #e67e22;
  }

  .timeline-block.is-new .timeline-branch .timeline-time {
    color: #e67e22;
  }

  .timeline-block.is-sticky {
    position: sticky;
    bottom: 0;
    z-index: 1000;
  }

  .timeline-block .timeline-branch .timeline-stem {
    height: 100%;
    width: 0.2rem;
    background: var(--border-color-button);
  }

  .timeline-block.is-new .timeline-branch .timeline-stem {
    background: #e67e22;
    width: 0.2rem;
  }

  .timeline-block.no-stem .timeline-branch .timeline-stem {
    background: transparent;
  }

  .timeline-block .conversation-content-block {
    width: calc(100% - 7rem);
  }

  .timeline-block .timeline-topic-wrapper {
    width: calc(100% - 7rem);
    border: 0.2rem solid #e67e22;
    border-radius: 0.6rem;
  }

  .timeline-block .timeline-topic-wrapper .timeline-topic-head {
    width: 100%;
    display: -ms-grid;
    display: grid;
    -ms-grid-columns: 1fr 1.6rem auto 1.6rem auto;
    grid-template-columns: 1fr auto auto;
    grid-column-gap: 1.6rem;
    padding: 1.6rem 1.6rem 1.6rem;
    background: var(--neutral-color);
    border-bottom: 0.2rem solid #e67e22;
    border-top-left-radius: 0.6rem;
    border-top-right-radius: 0.6rem;
    -webkit-transition: all 140ms ease-in-out 0s;
    -o-transition: all 140ms ease-in-out 0s;
    transition: all 140ms ease-in-out 0s;
  }

  .timeline-block .timeline-topic-wrapper .timeline-topic-head:hover {
    cursor: pointer;
    background: var(--background-color-primary);
  }

  .timeline-block .timeline-topic-wrapper.collapsed .timeline-topic-head {
    border-bottom: none;
    border-radius: 0.6rem;
  }

  .timeline-block .timeline-topic-head .timeline-topic-details {
    display: -ms-grid;
    display: grid;
  }

  .timeline-block .timeline-topic-head .timeline-topic {
    width: 100%;
    white-space: nowrap;
    overflow: hidden;
    -o-text-overflow: ellipsis;
    text-overflow: ellipsis;
  }

  .timeline-block .timeline-topic-head .timeline-topic-participant {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    margin-top: 0.4rem;
  }

  .timeline-block .timeline-topic-head .participant-wrapper {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
  }

  .timeline-block .timeline-topic-head .participant-avatar {
    min-height: 2.4rem;
    min-width: 2.4rem;
    height: 2.4rem;
    width: 2.4rem;
    font-size: 1rem;
    border: 0.2rem solid var(--neutral-color);
    border-radius: 50%;
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
  }

  .timeline-block .timeline-topic-head .participant-avatar.has-count {
    min-height: 2.4rem;
    min-width: 2.4rem;
    height: 2.4rem;
    width: 2.4rem;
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
  }

  .timeline-block .timeline-topic-head .participant-avatar:not(:first-child) {
    margin-left: -1rem;
  }

  .timeline-block .timeline-topic-head .participant-name {
    margin-left: 0.4rem;
    color: var(--text-color-secondary);
  }

  .timeline-block .timeline-topic-head .timeline-topic-icons {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: start;
    -ms-flex-align: start;
    align-items: flex-start;
  }

  .timeline-block .timeline-topic-head .icon-wrapper {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    margin-left: 0.8rem;
    color: var(--text-color-secondary);
  }

  .timeline-block .timeline-topic-head .icon-wrapper svg {
    margin-right: 0.4rem;
  }

  .timeline-block .timeline-topic-head .icon-wrapper svg path {
    fill: var(--text-color-secondary);
  }

  .timeline-block .timeline-topic-head .conversation-more {
    margin-top: 0.1rem;
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
  }

  .timeline-block .timeline-topic-wrapper .timeline-topic-body {
    padding: 0.8rem 1.6rem 1.6rem;
  }

  .timeline-block .timeline-topic-wrapper.collapsed .timeline-topic-body {
    display: none;
  }

  .timeline-block .timeline-topic-wrapper .conversation-content-block {
    width: 100%;
  }

  .conversation-content-block:not(:last-child) {
    margin-bottom: 3.2rem;
  }

  .conversation-label {
    font-size: 1.25rem;
    font-weight: var(--font-bold);
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    width: 84%;
    margin-bottom: 8px;
  }

  .conversation-label .call-icon {
    width: 0.9rem;
    margin-right: 0.8rem;
  }

  .conversation-label .label-right {
    margin-left: auto;
    font-family: var(--font-regular);
  }

  .conversation-content {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-orient: vertical;
    -webkit-box-direction: normal;
    -ms-flex-direction: column;
    flex-direction: column;
    font-size: 1.25rem;
    position: relative;
    border: 0.1rem solid var(--border-color-primary);
    border-radius: 0.6rem;
  }

  .conversation-content.for-notification {
    -webkit-box-shadow: none;
    box-shadow: none;
    border-color: var(--border-color-button);
  }

  .conversation-content:not(:last-child) {
    margin-bottom: 3rem;
  }

  .conversation-content.call-notification .recording-wrapper {
    width: 88%;
  }

  .conversation-content.call-notification.has-note {
    border-bottom-left-radius: 0;
    border-bottom-right-radius: 0;
  }

  .conversation-content-block .call-note-wrapper {
    border: 0.1rem solid var(--border-color-button);
    border-top: none;
    border-bottom-left-radius: 0.6rem;
    border-bottom-right-radius: 0.6rem;
    padding: 1.6rem;
    font-size: 1.25rem;
    width: 84%;
  }

  .conversation-content-progress {
    width: 100%;
    border-radius: 0 0 16px 16px;
    overflow: hidden;
    background-color: #4d586423;
  }

  .conversation-content-progress div {
    width: 100%;
    background: #e67e22;
    border-radius: 2px;
    display: flex;
    justify-content: center;
    height: 5px;
    transition: all 0.3s linear;
  }

  .conversation-content-block .call-note-wrapper .call-note-details:not(:last-of-type) {
    margin-bottom: 1.2rem;
  }

  .conversation-content.voicemail .conversation-content-head .voicemail-wrapper {
    margin-bottom: 1.6rem;
  }

  .conversation-content.voicemail .voicemail-wrapper .voicemail-header {
    margin-bottom: 0.4rem;
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
  }

  .conversation-content.voicemail .voicemail-wrapper .voicemail-icon {
    height: 2.2rem;
    margin-right: 0.4rem;
  }

  .conversation-content .conversation-content-head {
    width: 100%;
    display: -ms-grid;
    display: grid;
    -ms-grid-columns: 1fr 1.6rem auto 1.6rem auto;
    grid-template-columns: 1fr auto auto;
    grid-auto-rows: auto;
    grid-column-gap: 1.6rem;
    padding: 2.4rem;
    background-color: var(--neutral-color);
    border-top-left-radius: 0.6rem;
    border-top-right-radius: 0.6rem;
    -webkit-transition: background-color 140ms ease-in-out 0s;
    -o-transition: background-color 140ms ease-in-out 0s;
    transition: background-color 140ms ease-in-out 0s;
  }

  .conversation-content.collapsed .conversation-content-head,
  .conversation-content.for-notification .conversation-content-head {
    border-bottom: none;
    border-radius: 0.6rem;
    -ms-grid-columns: 1fr auto;
    grid-template-columns: 1fr auto;
    padding: 1.6rem;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
  }

  .conversation-content.for-notification.voicemail .conversation-content-head {
    -webkit-box-align: end;
    -ms-flex-align: end;
    align-items: flex-end;
  }

  .conversation-content.collapsed .conversation-content-head {
    -ms-grid-columns: 1fr auto auto;
    grid-template-columns: 1fr auto auto;
  }

  .conversation-content.collapsed .conversation-content-head .conversation-msg-count {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    font-size: 1rem;
    background: var(--accent-color);
    padding: 0.1rem 0.5rem;
    border-radius: 55px;
    color: white;
  }

  .conversation-content.collapsed .conversation-msg-count svg {
    margin-right: 0.4rem;
  }

  .conversation-content.for-campaign .conversation-content-head {
    width: 100%;
    display: -ms-grid;
    display: grid;
    -ms-grid-columns: auto 1.6rem 8rem;
    grid-template-columns: auto 8rem;
    grid-column-gap: 1.6rem;
  }

  .conversation-content-input .conversation-content-head {
    -ms-grid-columns: auto 1fr auto;
    grid-template-columns: auto 1fr auto;
    padding: 1.6rem 2.4rem;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
  }

  .conversation-content.for-notification .conversation-content-head {
    background-color: var(--background-color-primary);
  }

  .conversation-content .conversation-content-head:hover {
    background-color: var(--background-color-primary);
    cursor: pointer;
  }

  .conversation-content.for-notification .conversation-content-head:hover {
    background-color: var(--background-color-primary);
    cursor: default;
  }

  .conversation-content.conversation-content-input .conversation-content-head:hover {
    background-color: var(--neutral-color);
    cursor: default;
  }

  .conversation-content .conversation-content-head .conversation-author-avatar {
    height: 3rem;
  }

  .conversation-content .conversation-author-avatar .team-member {
    width: 3rem;
    height: 3rem;
    border-radius: 5rem;
  }

  .conversation-content .conversation-author-avatar img.team-member {
    border-radius: 50%;
  }

  .conversation-content .conversation-author-details .recepients-details,
  .conversation-content .conversation-author-details .send-date-time {
    font-size: 1.15rem;
    color: var(--text-color-secondary);
  }

  .conversation-content .conversation-author-details .send-date-time {
    margin-top: 0.4rem;
  }

  .conversation-content .conversation-subject-wrapper {
    width: 100%;
    white-space: nowrap;
    overflow: hidden;
    -o-text-overflow: ellipsis;
    text-overflow: ellipsis;
    font-weight: var(--font-bold);
  }

  .conversation-content .conversation-author-details .dropdown-trigger {
    margin-left: 0.8rem;
  }

  .conversation-content .conversation-content-head .conversation-author-details,
  .conversation-content .conversation-content-head .conversation-campaign-details {
    display: -ms-grid;
    display: grid;
  }

  .conversation-content .conversation-author-details .conversation-author-name,
  .conversation-content .conversation-campaign-details .conversation-campaign-name {
    margin-bottom: 0.2rem;
    width: 100%;
    white-space: nowrap;
    overflow: hidden;
    -o-text-overflow: ellipsis;
    text-overflow: ellipsis;
  }

  .conversation-content .conversation-author-details .conversation-snippet,
  .conversation-content .conversation-campaign-details .conversation-snippet {
    color: var(--text-color-secondary);
    width: 100%;
    white-space: nowrap;
    overflow: hidden;
    -o-text-overflow: ellipsis;
    text-overflow: ellipsis;
  }

  .conversation-typing-indicator {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    color: var(--text-color-secondary);
  }

  .conversation-content.collapsed .conversation-content-head .conversation-typing-indicator,
  .conversation-content.collapsed .conversation-content-head .conversation-msg-count {
    margin-top: 1.6rem;
  }

  .conversation-content-head .conversation-details {
    margin-left: 0.4rem;
  }

  .conversation-content-head .conversation-reply-action,
  .conversation-content-head .conversation-more {
    margin-top: 0.4rem;
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
  }

  .conversation-content-head .conversation-more.for-record-player {
    margin-top: 0;
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    color: var(--primary-color);
  }

  .conversation-content-head .conversation-more.for-record-player svg {
    margin-top: 0.2rem;
    margin-left: 0.3rem;
  }

  .conversation-content-head .conversation-more.for-record-player:hover {
    cursor: pointer;
    color: var(--link-color-hover);
  }

  .conversation-content-head .conversation-more.for-record-player path {
    -webkit-transition: background-color 140ms ease-in-out 0s;
    -o-transition: background-color 140ms ease-in-out 0s;
    transition: background-color 140ms ease-in-out 0s;
  }

  .conversation-content-head .conversation-more.for-record-player:hover path {
    fill: var(--link-color-hover);
  }

  .conversation-content-head .conversation-more.for-voicemail {
    margin-bottom: 0.7rem;
    margin-top: 0;
  }

  .conversation-tag-wrapper {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    -ms-flex-wrap: wrap;
    flex-wrap: wrap;
    padding: 1.6rem 2.4rem 0;
    margin: 0 -2.4rem 0;
  }

  .conversation-block .conversation-tag-wrapper {
    border-top: none;
    padding: 0.8rem 2.4rem 0;
  }

  .conversation-content .tag-acw-wrapper {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-pack: justify;
    -ms-flex-pack: justify;
    justify-content: space-between;
    padding: 1.6rem 0 0;
  }

  .conversation-content .conversation-tag-wrapper {
    border-top: none;
    padding: 0;
    margin: 0;
  }

  .conversation-content .acw-seen-wrapper {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    margin-left: auto;
    -ms-flex-negative: 0;
    flex-shrink: 0;
  }

  .conversation-content .acw-timer {
    font-size: 1.1rem;
    font-weight: var(--font-bold);
    color: var(--text-color-secondary);
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    -ms-flex-negative: 0;
    flex-shrink: 0;
    height: 2.4rem;
    padding: 0 1rem;
    border: 0.1rem solid var(--border-color-button);
    background: var(--background-color-primary);
    border-radius: 5rem;
    margin-left: 1rem;
  }

  .conversation-content .acw-timer .far {
    font-size: 1.4rem;
    margin-right: 0.4rem;
  }

  .conversation-content .conversation-content-body {
    background: var(--neutral-color);
    border-radius: 0.6rem;
  }

  .conversation-content .conversation-content-body .conversation-message-wrapper {
    border: 0.1rem solid var(--border-color-primary);
    border-radius: 1.6rem;
    margin: 0 -0.1rem;
    -webkit-box-shadow: 0px 0px 10px rgba(98, 103, 109, 0.1);
    box-shadow: 0px 0px 10px rgba(98, 103, 109, 0.1);
    padding-top: 1.6rem;
  }

  .conversation-content .conversation-content-body .conversation-message-wrapper:not(:last-child) {
    margin-bottom: 0.8rem;
  }

  .conversation-content .conversation-content-body .conversation-message-wrapper.collapsed {
    border: none;
    -webkit-box-shadow: none;
    box-shadow: none;
    padding-top: 0rem;
    margin-bottom: 0rem;
  }

  .conversation-content .conversation-content-body .conversation-message-wrapper.collapsed .conversation-message-owner {
    display: none;
  }

  .conversation-content .conversation-content-body .conversation-message-wrapper .conversation-message-owner {
    display: inline-block;
  }

  /* .conversation-content .conversation-content-body .conversation-message-wrapper.collapsed .conversation-message-head{
  display: grid;
} */

  .conversation-content .conversation-message-wrapper .conversation-message-head {
    width: 100%;
    display: -ms-grid;
    display: grid;
    -ms-grid-columns: 1fr 1.6rem auto 1.6rem auto;
    grid-template-columns: 1fr auto auto;
    grid-auto-rows: auto;
    grid-column-gap: 1.6rem;
    padding: 1.2rem 2.4rem 1.6rem;
    cursor: pointer;
    -webkit-transition: all 140ms ease-in-out 0s;
    -o-transition: all 140ms ease-in-out 0s;
    transition: all 140ms ease-in-out 0s;
  }

  .conversation-content .conversation-content-body .conversation-message-wrapper.main {
    border: 2px solid #000515;
  }

  .conversation-content-body .conversation-message-wrapper .conversation-message-head p.conversation-message-snippet {
    display: none;
  }

  .conversation-content-body
    .conversation-message-wrapper.collapsed
    .conversation-message-head
    p.conversation-message-snippet {
    display: block;
  }

  .conversation-content .conversation-message-head .dropdown {
    display: -ms-grid;
    display: grid;
  }

  .conversation-content .conversation-message-head .conversation-message-owner {
    width: 100%;
    white-space: nowrap;
    overflow: hidden;
    -o-text-overflow: ellipsis;
    text-overflow: ellipsis;
  }

  .conversation-content .conversation-message-head .conversation-message-actions {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    -ms-flex-negative: 0;
    flex-shrink: 0;
  }

  .conversation-content .conversation-message-head .conversation-reply-action {
    cursor: pointer;
    width: 2.8rem;
    height: 1.7rem;
    border-radius: 0.1rem;
    margin-left: 1rem;
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-pack: center;
    -ms-flex-pack: center;
    justify-content: center;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    -webkit-transition: all 140ms ease-in-out 0s;
    -o-transition: all 140ms ease-in-out 0s;
    transition: all 140ms ease-in-out 0s;
  }

  .conversation-content .conversation-message-head .conversation-more {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    margin-top: 0.1rem;
    margin-left: 1rem;
  }

  .conversation-content .conversation-message-head .conversation-message-date {
    text-align: right;
  }

  .conversation-content .conversation-message-wrapper.collapsed .conversation-message-head {
    padding: 1.4rem 2.4rem;
    -ms-grid-columns: 7fr 1fr;
    grid-template-columns: 7fr 1fr;
    color: var(--text-color-secondary);
  }

  .conversation-content .conversation-message-wrapper.collapsed .conversation-message-snippet {
    width: 100%;
    white-space: nowrap;
    overflow: hidden;
    -o-text-overflow: ellipsis;
    text-overflow: ellipsis;
  }

  .conversation-content .conversation-message-wrapper .conversation-message-body {
    line-height: 2rem;
    padding: 0 2.4rem 1.2rem;
  }

  .conversation-content .conversation-message-wrapper.collapsed .conversation-message-body {
    display: none;
  }

  .conversation-content .conversation-content-body .inline-replies-container {
    margin-top: 2rem;
  }

  .conversation-content .conversation-content-body .inline-replies-container.top {
    margin-bottom: 2.4rem;
    margin-top: 0;
  }

  .conversation-content .inline-replies-container .inline-replies-head {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-pack: justify;
    -ms-flex-pack: justify;
    justify-content: space-between;
  }

  .conversation-content .inline-replies-head i {
    font-size: 1rem;
    margin-left: 0.2rem;
  }

  .conversation-content .inline-replies-container .inline-replies-wrapper {
    border: 0.1rem solid var(--border-color-primary);
    border-radius: 0.6rem;
    padding: 2.4rem;
    margin-top: 1.6rem;
  }

  .conversation-content .inline-replies-wrapper .reply-block {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    cursor: pointer;
    -webkit-transition: all 140ms ease-in-out 0s;
    -o-transition: all 140ms ease-in-out 0s;
    transition: all 140ms ease-in-out 0s;
  }

  .conversation-content .inline-replies-wrapper .reply-block:hover {
    color: var(--text-color-secondary);
  }

  .conversation-content .inline-replies-wrapper .reply-block:not(:last-of-type) {
    margin-bottom: 2.4rem;
  }

  .conversation-content .inline-replies-wrapper .reply-content {
    display: block;
    width: calc(100% - 4.3rem);
  }

  .conversation-content .inline-replies-wrapper .sender-avatar-wrapper {
    min-width: 2.4rem;
    min-height: 2.4rem;
    width: 2.4rem;
    height: 2.4rem;
    margin-right: 1rem;
    margin-top: 1.1rem;
  }

  .conversation-content .inline-replies-wrapper .sender-avatar {
    width: 2.4rem;
    height: 2.4rem;
    font-size: 1.2rem;
    border-radius: 5rem;
  }

  .conversation-content .inline-replies-wrapper .details-wrapper {
    color: var(--text-color-secondary);
    margin-bottom: 0.3rem;
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
  }

  .conversation-content .details-wrapper .reply-link {
    margin-left: auto;
  }

  .conversation-content .inline-replies-wrapper .message-wrapper {
    width: 100%;
    white-space: nowrap;
    overflow: hidden;
    -o-text-overflow: ellipsis;
    text-overflow: ellipsis;
  }

  .conversation-content .reply-block.is-opened .message-wrapper {
    white-space: normal;
  }

  .conversation-content .conversation-content-body .attachment-wrapper {
    border-top: 0.1rem solid var(--border-color-primary);
    line-height: 2rem;
    padding-top: 0.8rem;
    margin-top: 1.6rem;
  }

  .conversation-content .attachment-wrapper .info-header {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-pack: justify;
    -ms-flex-pack: justify;
    justify-content: space-between;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    padding-bottom: 0.8rem;
  }

  .conversation-content .attachment-wrapper .attachment-container {
    display: none;
  }

  .conversation-content .attachment-wrapper .attachment-container.is-opened {
    display: -ms-grid;
    display: grid;
    grid-template-columns: repeat(auto-fill, 18rem);
    grid-gap: 0.8rem;
  }

  .conversation-content .attachment-wrapper .attachment-block {
    border: 0.1rem solid var(--border-color-button);
    border-radius: 1.4rem;
    padding: 0.8rem;
    background: var(--background-color-primary);
  }

  .conversation-content .attachment-wrapper .attachment-preview {
    height: 9.6rem;
    width: 100%;
    border-radius: 0.7rem;
    border: 0.1rem solid var(--border-color-primary);
    margin-bottom: 0.8rem;
    background-size: cover;
  }

  .conversation-content .attachment-wrapper .attachment-info {
    display: -ms-grid;
    display: grid;
    -ms-grid-columns: auto 1fr auto auto;
    grid-template-columns: auto 1fr auto auto;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    font-size: 1.15rem;
    color: var(--text-color-secondary);
  }

  .conversation-content .attachment-wrapper .attachment-icon {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    width: 1.6rem;
    height: 1.6rem;
  }

  .conversation-content .attachment-wrapper .attachment-icon img {
    border-radius: 0.2rem;
  }

  .conversation-content .attachment-wrapper .attachment-name {
    width: 100%;
    white-space: nowrap;
    overflow: hidden;
    -o-text-overflow: ellipsis;
    text-overflow: ellipsis;
    padding-left: 0.2rem;
  }

  .conversation-content .attachment-wrapper .attachment-size {
    padding-left: 0.2rem;
    padding-right: 0.2rem;
  }

  .conversation-content .attachment-block .attachment-download {
    display: none;
  }

  .conversation-content .attachment-block:hover .attachment-download {
    display: block;
  }

  .conversation-content .attachment-wrapper .download-icon {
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

  .conversation-content .attachment-wrapper .download-icon:hover {
    cursor: pointer;
    background: #2b9056;
  }

  .conversation-content .conversation-content-footer {
    padding: 1.4rem 2rem;
    background: var(--neutral-color);
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    border-radius: 0.6rem;
  }

  .conversation-content .conversation-content-footer .button {
    margin-right: 0.8rem;
  }

  .conversation-content .conversation-seen-indicator {
    margin-left: 0.8rem;
    font-size: 1.15rem;
  }

  .conversation-content .send-date-time {
    font-size: 1.15rem;
    color: var(--text-color-secondary);
  }

  .conversation-content .comments-indicator-group {
    margin-left: 0.8rem;
    color: var(--text-color-secondary);
    font-size: 1.15rem;
  }

  .followup-reminder-group {
    padding: 1.6rem 2rem;
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    font-size: 1.25rem;
  }

  .conversation-content-input.inline-reply .followup-reminder-group {
    padding: 1.6rem 2rem 1rem;
  }

  .input-group.followup-reminder-group .checkbox-group {
    margin-right: 0.8rem;
    font-size: 1.25rem;
    margin-top: 0.3rem;
  }

  .conversation-comments-wrapper {
    background: var(--background-color-primary);
    width: 100%;
  }

  .conversation-content + .conversation-comments-wrapper {
    margin-top: -1.4rem;
    border-radius: 6px;
    padding-bottom: 2.4rem;
    padding-right: 2.4rem;
  }

  .conversation-comments-wrapper .comment-btn {
    height: 23px;
    font-size: 1.2rem;
    padding: 0.2rem 0 0 0;
    font-weight: var(--font-black);
    cursor: POINTER;
    display: inline-block;
  }

  .conversation-comments-wrapper.collapsed {
    height: 4rem !important;
    overflow: hidden !important;
  }

  .conversation-comments-wrapper.collapsed .conversation-content + .conversation-tag-wrapper {
    margin-top: -2.4rem;
    padding-top: 0.4rem;
  }

  .conversation-comments-wrapper.no-comment {
    display: none;
  }

  .timeline-block:hover .conversation-comments-wrapper.no-comment {
    display: block;
  }

  .conversation-comments-wrapper .comments-reply-wrapper {
    margin-bottom: 0.8rem;
    padding-bottom: 6px;
  }

  .conversation-comments-wrapper .comments-reply-text:hover {
    color: var(--text-color-primary);
  }

  .conversation-comments-wrapper .comments-reply-wrapper .commenter {
    border-color: var(--background-color-primary);
  }

  .conversation-comments-wrapper .conversation-comments-header {
    padding: 0rem 0 1rem;
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    background: var(--background-color-primary);
    padding-left: 6rem;
    width: 84%;
  }

  .conversation-comments-wrapper .conversation-comments-header .comments-count {
    font-size: 1.15rem;
    color: var(--text-color-secondary);
  }

  .conversation-comments-wrapper .conversation-comments-body {
    padding: 1.6rem 0;
    background: var(--background-color-primary);
    padding-left: 2.4rem;
    width: 84%;
  }

  .conversation-tag-container {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: start;
    -ms-flex-align: start;
    align-items: flex-start;
    -ms-flex-wrap: wrap;
    flex-wrap: wrap;
    padding-left: 1.5rem;
    border-left: 1px solid var(--border-color-primary);
    margin-left: 1.5rem;
  }

  .comment-block-wrapper {
    font-size: 1.25rem;
  }

  .comment-block-wrapper:not(:last-child) {
    margin-bottom: 1.6rem;
  }

  .comment-block-wrapper.same-time {
    margin-bottom: 0;
  }

  .comment-block-wrapper.same-time.bottom.last {
    margin-bottom: 1.6rem;
  }

  .timeline-block .sms-block-wrapper,
  .timeline-block .chat-block-wrapper {
    font-size: 1.25rem;
    width: calc(100% - 7rem);
  }

  .sms-block-wrapper:not(:last-child),
  .chat-block-wrapper:not(:last-child) {
    margin-bottom: 1.6rem;
  }

  .comment-block-wrapper .comment-block {
    width: 100%;
    display: -ms-grid;
    display: grid;
    -ms-grid-columns: 2.6rem 0.8rem auto 0.8rem minmax(16%, 1fr);
    grid-template-columns: 2.6rem auto minmax(16%, 1fr);
    grid-auto-rows: auto;
    -ms-grid-rows: auto 0.4rem auto;
    grid-template-areas:
      "avatar bubble actions"
      ". reactions .";
    grid-column-gap: 0.8rem;
    grid-row-gap: 0.4rem;
    -webkit-box-align: end;
    -ms-flex-align: end;
    align-items: flex-end;
  }

  .comment-block-wrapper .comment-block.has-editor {
    -ms-grid-columns: 2.6rem auto;
    grid-template-columns: 2.6rem auto;
    grid-template-areas: "avatar bubble";
    padding: 1.6rem 0;
  }

  .comment-block-wrapper .comment-block.has-attachment {
    grid-template-areas:
      "avatar bubble actions"
      ". date-time ."
      ". reactions .";
  }

  .comment-block-wrapper .comment-block.has-typing-indicator {
    -ms-grid-columns: auto;
    grid-template-columns: auto;
  }

  .sms-block-wrapper .sms-block,
  .chat-block-wrapper .chat-block {
    width: 100%;
    display: -ms-grid;
    display: grid;
    -ms-grid-columns: auto 0.8rem minmax(20%, 1fr);
    grid-template-columns: auto minmax(20%, 1fr);
    grid-auto-rows: auto;
    grid-template-areas:
      "bubble actions"
      "tags tags"
      "comments comments";
    grid-column-gap: 0.8rem;
    -webkit-box-align: end;
    -ms-flex-align: end;
    align-items: flex-end;
  }

  .comment-block .comment-author-avatar {
    -ms-grid-row: 1;
    -ms-grid-column: 1;
    width: 2.6rem;
    height: 2.6rem;
    font-size: 1.25rem;
    border-radius: 5rem;
    grid-area: avatar;
    border: 1px solid #bdbdbd;
  }

  .comment-block.has-editor .comment-avatar-wrapper {
    -ms-flex-item-align: start;
    align-self: flex-start;
    margin-top: 0.1rem;
  }

  .comment-block .comment-bubble {
    -ms-grid-row: 1;
    -ms-grid-column: 3;
    border: 0.1rem solid var(--border-color-button);
    border-radius: 1.4rem 1.4rem 1.4rem 0.4rem;
    grid-area: bubble;
    padding: 1rem 1.6rem 0.4rem;
    background: var(--background-color-grey);
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-orient: vertical;
    -webkit-box-direction: normal;
    -ms-flex-direction: column;
    flex-direction: column;
    min-width: 20rem;
  }

  .comment-block.has-editor .comment-bubble {
    padding: 0;
    background: transparent;
    border: none;
  }

  .comment-block.has-attachment .comment-bubble {
    -ms-grid-row: 1;
    -ms-grid-column: 3;
    border: none;
    border-radius: 0;
    grid-area: bubble;
    padding: 0;
    background: transparent;
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-orient: vertical;
    -webkit-box-direction: normal;
    -ms-flex-direction: column;
    flex-direction: column;
  }

  .sms-block .sms-bubble,
  .chat-block .chat-bubble {
    -ms-grid-row: 1;
    -ms-grid-column: 3;
    border-radius: 1.4rem 1.4rem 1.4rem 0.4rem;
    grid-area: bubble;
    padding: 1rem 1.6rem;
    background: var(--background-color-dark);
    color: #f3f3f5;
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-orient: vertical;
    -webkit-box-direction: normal;
    -ms-flex-direction: column;
    flex-direction: column;
    margin-bottom: 0.4rem;
  }

  .sms-block .sms-bubble.inbound,
  .chat-block .chat-bubble.inbound {
    border: 0.1rem solid var(--text-color-primary);
    background: var(--neutral-color);
    color: var(--text-color-primary);
  }

  .comment-bubble .typing-indicator {
    padding: 1rem 0 1.4rem;
    margin-right: 0;
  }

  .chat-bubble .typing-indicator {
    padding: 1rem 0 0.6rem;
  }

  .chat-bubble.inbound .typing-indicator {
    margin-right: 0;
  }

  .comment-bubble .typing-indicator span,
  .chat-bubble.inbound .typing-indicator span {
    background: var(--text-color-primary);
  }

  .chat-bubble .typing-indicator span {
    background: var(--neutral-color);
  }

  .timeline-block.same-time {
    padding-bottom: 2.4rem;
  }

  .timeline-block.same-time.bottom.last {
    padding-bottom: 3.2rem;
  }

  .comment-block-wrapper.same-time.bottom .comment-bubble,
  .timeline-block.same-time.bottom .sms-block .sms-bubble,
  .timeline-block.same-time.bottom .chat-block .chat-bubble {
    border-radius: 0.4rem 1.4rem 1.4rem 0.4rem;
  }

  .comment-block.has-attachment .image-attachment,
  .sms-block.has-attachment .image-attachment,
  .chat-block.has-attachment .image-attachment {
    border-radius: 1.4rem;
    border: 0.1rem solid var(--border-color-button);
  }

  .comment-block.has-attachment .download-attachment,
  .sms-block.has-attachment .download-attachment,
  .chat-block.has-attachment .download-attachment {
    border-radius: 5rem;
    width: 2rem;
    height: 2rem;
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
    margin-left: -3.4rem;
    margin-right: 1.4rem;
    margin-bottom: 0.3rem;
    -webkit-box-shadow: 0px 1px 4px 0px rgba(40, 45, 51, 0.42);
    box-shadow: 0px 1px 4px 0px rgba(40, 45, 51, 0.42);
  }

  .comment-block.has-attachment .download-attachment:hover,
  .sms-block.has-attachment .download-attachment:hover,
  .chat-block.has-attachment .download-attachment:hover {
    cursor: pointer;
    background: #2b9056;
  }

  .comment-block.has-attachment .comment-bubble-top,
  .sms-block.has-attachment .sms-bubble-top,
  .chat-block.has-attachment .chat-bubble-top {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    -webkit-box-pack: justify;
    -ms-flex-pack: justify;
    justify-content: space-between;
    margin-bottom: 0.4rem;
  }

  .comment-block .comment-author-name,
  .sms-block .sms-author-name,
  .chat-block .chat-top {
    margin-bottom: 0.2rem;
  }

  .chat-block .chat-top {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
  }

  .chat-block .chat-top .user-avatar {
    margin-right: 0.8rem;
    width: 2rem;
    height: 2rem;
    font-size: 1.15rem;
    border-radius: 50%;
  }

  .chat-block .chat-top .read-status {
    margin-left: 0.2rem;
  }

  .comment-block .comment-text,
  .sms-block .sms-text,
  .chat-block .chat-text {
    line-height: 1.8rem;
  }

  .comment-block .comment-date-time {
    margin-top: 0.8rem;
    color: var(--text-color-secondary);
    width: 96%;
    white-space: nowrap;
    overflow: hidden;
    -o-text-overflow: ellipsis;
    text-overflow: ellipsis;
    font-size: 1.1rem;
  }

  .comment-block.has-editor .comment-date-time {
    font-size: 1.2rem;
  }

  .comment-block.has-attachment .comment-date-time {
    -ms-grid-row: 2;
    -ms-grid-column: 2;
    grid-area: date-time;
    margin-top: 0.4rem;
    margin-bottom: 0.4rem;
  }

  .sms-block .conversation-tag-wrapper,
  .chat-block .conversation-tag-wrapper {
    -ms-grid-row: 2;
    -ms-grid-column: 1;
    -ms-grid-column-span: 3;
    grid-area: tags;
    border-top: none;
    padding: 0;
    margin: 0.8rem 0 0;
  }

  .sms-block .conversation-comments-wrapper,
  .chat-block .conversation-comments-wrapper {
    -ms-grid-row: 3;
    -ms-grid-column: 1;
    -ms-grid-column-span: 3;
    grid-area: comments;
  }

  .comment-block .comment-actions-wrapper,
  .sms-block .sms-actions-wrapper,
  .chat-block .chat-actions-wrapper {
    -ms-grid-row: 1;
    -ms-grid-column: 5;
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    -ms-flex-negative: 0;
    flex-shrink: 0;
    visibility: hidden;
    grid-area: actions;
  }

  .comment-block:hover .comment-actions-wrapper,
  .sms-block:hover .sms-actions-wrapper,
  .chat-block:hover .chat-actions-wrapper,
  .comment-block.is-active .comment-actions-wrapper,
  .sms-block.is-active .sms-actions-wrapper,
  .chat-block.is-active .chat-actions-wrapper {
    visibility: visible;
  }

  .comments-reply-wrapper .comment-action,
  .comment-block .comment-action,
  .sms-block .sms-action,
  .chat-block .chat-action {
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
    border-radius: 5rem;
    width: 2.6rem;
    height: 2.6rem;
    -webkit-transition: background 140ms ease-in-out 0s;
    -o-transition: background 140ms ease-in-out 0s;
    transition: background 140ms ease-in-out 0s;
    cursor: pointer;
    background: transparent;
  }

  .comments-reply-wrapper .comment-action:hover,
  .comment-block .comment-action:hover {
    background-color: var(--background-color-grey);
  }

  .sms-block .sms-action:hover,
  .chat-block .chat-action:hover {
    background: var(--neutral-color);
  }

  .comment-block .comment-action-icon,
  .sms-block .sms-action-icon,
  .chat-block .chat-action-icon {
    height: 1.4rem;
  }

  .comments-reply-wrapper .comment-action-icon {
    height: 1.6rem;
    margin-top: -0.3rem;
  }

  .comment-block .comment-action-icon.add {
    height: 1.6rem;
    margin-left: 0.3rem;
  }

  .comment-block .comment-action-icon.download {
    height: 1.6rem;
    margin-top: 0.1rem;
  }

  .comment-block .comment-reactions-wrapper {
    -ms-grid-row: 3;
    -ms-grid-column: 3;
    grid-area: reactions;
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -ms-flex-wrap: wrap;
    flex-wrap: wrap;
    margin-top: 0.4rem;
  }

  .comment-block .comment-reaction {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    line-height: 1.2rem;
    border: 0.1rem solid var(--border-color-button);
    border-radius: 5rem;
    padding: 0.4rem 0.6rem;
    margin: 0 0.4rem 0.4rem 0;
    color: var(--text-color-secondary);
    -webkit-transition: background 140ms ease-in-out 0s;
    -o-transition: background 140ms ease-in-out 0s;
    transition: background 140ms ease-in-out 0s;
  }

  .comment-block .comment-reaction:hover {
    background-color: var(--background-color-grey);
    cursor: pointer;
  }

  .comment-block .comment-reaction-emoji {
    height: 1.4rem;
    margin-right: 0.6rem;
  }

  .comment-block .emoji-mart-emoji {
    display: -webkit-inline-box;
    display: -ms-inline-flexbox;
    display: inline-flex;
    margin-right: 0.5rem;
  }

  .comment-block .comment-reaction-emoji.add {
    height: 1.6rem;
    margin-left: 0.3rem;
    margin-right: 0.3rem;
    margin-top: -0.4rem;
  }

  .conversation-comments-wrapper .conversation-comments-input {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: end;
    -ms-flex-align: end;
    align-items: flex-end;
    width: calc(100% - 3rem);
    background: var(--background-color-primary);
    padding-left: 2.38rem;
    width: 84%;
  }

  .conversation-comments-wrapper .conversation-comments-input .comment-sender-avatar {
    height: 2.6rem;
    width: 2.6rem;
    font-size: 1.25rem;
    border-radius: 5rem;
    margin-right: 0.8rem;
    margin-bottom: 0.3rem;
  }

  .conversation-comments-wrapper .conversation-content-input.for-comments {
    width: calc(100% - 3.4rem);
    -webkit-box-flex: 1;
    -ms-flex-positive: 1;
    flex-grow: 1;
    margin: 0;
    -webkit-box-shadow: none;
    box-shadow: none;
    border-radius: 0.6rem;
    position: relative;
    background-color: var(--background-color-grey);
    border: 0.1rem solid var(--border-color-button);
  }

  .conversation-content-input.for-comments .input-group {
    overflow: auto;
    max-height: 32rem;
    -webkit-box-orient: vertical;
    -webkit-box-direction: reverse;
    -ms-flex-direction: column-reverse;
    flex-direction: column-reverse;
  }

  .conversation-content-input.for-comments .input-group::-webkit-scrollbar-thumb {
    background: #cdd2e0;
    border-radius: 5rem;
  }

  .conversation-content-input.for-comments .input-group::-webkit-scrollbar-track {
    background: transparent;
    border-radius: 0;
  }

  .conversation-comments-wrapper .conversation-content-input .input-textarea.for-comments {
    background-color: var(--background-color-grey);
    border-top-left-radius: 5rem;
    border-bottom-left-radius: 5rem;
    height: 3rem;
    padding: 0.4rem 1.2rem;
    margin-right: 10rem;
  }

  .conversation-comments-wrapper .conversation-content-input .textarea-actions.for-comments {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    position: absolute;
    bottom: 0.2rem;
    right: 0;
    border: none;
    width: auto;
    padding: 0.2rem 1.2rem;
    background-color: transparent;
  }

  .conversation-comments-wrapper .conversation-content-input .textarea-actions .options-icon-wrapper {
    width: 2.6rem;
    height: 2.6rem;
    border-radius: 5rem;
  }

  .conversation-content-input-wrapper {
    padding: 2.4rem;
    border-left: 0.1rem solid var(--border-color-primary);
    border-top: 0.1rem solid var(--border-color-primary);
  }

  footer.conversation-content-input-wrapper {
    padding: 2.4rem 2.4rem 2.4rem 8.4rem;
    border-left: 0.1rem solid var(--border-color-primary);
    border-top: none;
    background: transparent;
    position: absolute;
    width: 100%;
    bottom: 0;
    z-index: 40;
  }

  .conversation-content-input {
    margin: 0 3.2rem 3.2rem;
    border: 0.1rem solid var(--border-color-primary);
    background-color: var(--neutral-color);
    border-radius: 0.6rem;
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
    -webkit-box-shadow: none;
    box-shadow: none;
  }

  .conversation-content-input.is-dark {
    background-color: var(--background-color-dark);
    border-color: var(--background-color-dark);
  }

  .conversation-content-input.sms-min {
    margin: 0;
    width: auto;
  }

  .conversation-content-input.sms-flow {
    width: 100%;
  }

  .conversation-content-input.minimized {
    margin: 0 auto;
    width: 16rem;
    height: 4rem;
    border-radius: 5rem;
    -webkit-transition: all 140ms ease-in-out 0s;
    -o-transition: all 140ms ease-in-out 0s;
    transition: all 140ms ease-in-out 0s;
  }

  .conversation-content-input.minimized:hover {
    background: #4d5864;
    border-color: #4d5864;
  }

  footer.conversation-content-input-wrapper .conversation-content-input.sms-min {
    -webkit-box-shadow: 0 3.5px 0.4px -5px rgba(0, 0, 0, 0.016), 0 7.8px 2.5px -5px rgba(0, 0, 0, 0.025),
      0 13.6px 7.6px -5px rgba(0, 0, 0, 0.032), 0 18.5px 18.2px -5px rgba(41, 54, 69, 0.1),
      0 39.5px 42.1px -5px rgba(0, 0, 0, 0.05), 0 91px 98px -5px rgba(0, 0, 0, 0.07);
    box-shadow: 0 3.5px 0.4px -5px rgba(0, 0, 0, 0.016), 0 7.8px 2.5px -5px rgba(0, 0, 0, 0.025),
      0 13.6px 7.6px -5px rgba(0, 0, 0, 0.032), 0 18.5px 18.2px -5px rgba(41, 54, 69, 0.1),
      0 39.5px 42.1px -5px rgba(0, 0, 0, 0.05), 0 91px 98px -5px rgba(0, 0, 0, 0.07);
  }

  .conversation-content-input.inline-reply {
    margin: 0.8rem 0 0;
    border: none;
    border-top: 0.1rem solid var(--border-color-primary);
    border-radius: 0;
    border-bottom-left-radius: 1.6rem;
    border-bottom-right-radius: 1.6rem;
  }

  .conversation-content-input.for-comments {
    background-color: var(--background-color-grey);
  }

  .conversation-content-input .email-details-wrapper {
    /* border-bottom: none; */
    background: var(--neutral-color);
    border-top-left-radius: 0.6rem;
    border-top-right-radius: 0.6rem;
    color: var(--text-color-primary);
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    font-size: 1.1rem;
  }

  .conversation-content-input.inline-reply .email-details-wrapper {
    border-bottom: none;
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

  .conversation-content-input .email-details-wrapper .email-details-group input {
    -webkit-box-flex: 1;
    -ms-flex: 1;
    flex: 1;
    background: transparent;
    border: none;
    font-family: "Atlas", sans-serif;
  }

  .conversation-content-input .email-details-wrapper .email-details-input-group {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    padding: 0rem !important;
  }

  .conversation-content-input .email-details-wrapper .email-details-input-group:last-child {
    padding: 2rem 2rem 1rem 2rem;
  }

  .conversation-content-input .email-details-wrapper .email-details-input-group:not(:last-of-type) {
    border-bottom: 1px solid #e0e0e0;
    margin: 0 2rem;
  }

  .conversation-content-input .email-details-wrapper .email-details-input-group.last {
    border-bottom: 1px solid #e0e0e0;
  }

  .conversation-content-input .email-details-wrapper .email-details-input-group.sp {
    margin: 0 0 !important;
    padding: 1rem 2rem;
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

  .conversation-content-input .email-details-wrapper .email-details-input {
    border-color: transparent;
    height: 2rem;
    width: 73%;
    background: transparent;
    color: var(--text-color-primary);
  }

  .conversation-content-input .email-details-wrapper .conversation-more {
    margin-left: auto;
  }

  .conversation-content-input .email-details-wrapper .email-details-input:active,
  .conversation-content-input .email-details-wrapper .email-details-input:focus {
    -webkit-box-shadow: none;
    box-shadow: none;
    outline: none;
  }

  .conversation-content-input .email-details-wrapper .recipient-tag {
    font-size: 1.1rem;
    color: var(--text-color-secondary);
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    height: 2rem;
    padding: 0 0.8rem;
    border: 0.1rem solid var(--border-color-primary);
    background: var(--neutral-color);
    font-weight: var(--font-bold);
    border-radius: 5rem;
    margin: 0.4rem 0.6rem 0.4rem 0;
    -webkit-transition: background-color 140ms ease-in-out 0s;
    -o-transition: background-color 140ms ease-in-out 0s;
    transition: background-color 140ms ease-in-out 0s;
  }

  .conversation-content-input .email-details-wrapper .recipient-tag:hover {
    cursor: pointer;
    background: var(--background-color-primary);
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

  .conversation-content-input .input-textarea {
    border: none;
    border-top-left-radius: 0.6rem;
    border-top-right-radius: 0.6rem;
    -webkit-box-shadow: none;
    box-shadow: none;
    color: var(--text-color-primary);
    font-size: 1.25rem;
    padding: 1.2rem 2rem 1rem;
    height: auto;
    resize: none;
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

  .conversation-content-input.sms-min .input-group.email-input {
    height: 18rem;
  }

  .conversation-content-input .textarea-actions {
    border-bottom-left-radius: 0.6rem;
    border-bottom-right-radius: 0.6rem;
    padding: 1.2rem 2rem 1.2rem;
    background-color: #ffffff;
    width: 100%;
    position: relative;
    z-index: 111111;
  }

  .conversation-content-input.inline-reply .textarea-actions {
    border-bottom-left-radius: 1.6rem;
    border-bottom-right-radius: 1.6rem;
    border-top: none;
  }

  .conversation-content-input .textarea-actions.thin {
    padding: 0 2rem 1.2rem;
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

  .conversation-content-input.is-dark .textarea-actions .button.is-link:hover {
    background: #515e6d;
  }

  .conversation-content-input.is-dark .textarea-actions .button.is-link {
    color: #f3f3f5;
    background: #6ece9d;
    border-color: transparent;
    height: 3.5rem;
    color: #000515;
  }

  .conversation-content-input.is-dark .textarea-actions .button.is-link.disabled:hover,
  .conversation-content-input.is-dark .textarea-actions .button.is-link.disabled {
    background: rgb(68, 122, 104);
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

  .conversation-content-input .textarea-actions .send-action-text,
  .conversation-content-input .textarea-actions .send-later {
    font-size: 1.15rem;
  }

  .conversation-content-input .textarea-actions .send-trigger {
    border-top-right-radius: 0;
    border-bottom-right-radius: 0;
  }

  .conversation-content-input .textarea-actions .send-options {
    border-top-left-radius: 0;
    border-bottom-left-radius: 0;
    border-left-color: transparent;
  }

  .conversation-content-input .textarea-actions .send-options:hover,
  .conversation-content-input .textarea-actions .send-options:focus {
    border-left-color: var(--primary-color);
  }

  .conversation-content-input.is-dark .textarea-actions .send-action-text {
    color: #f3f3f5;
  }

  .conversation-content-input .textarea-actions .channel-switcher {
    margin-left: 0.8rem;
  }

  .conversation-content-input.is-dark .textarea-actions .channel-switcher {
    color: #f3f3f5;
  }

  .conversation-content-input .textarea-actions .channel-switcher.has-error,
  .conversation-content-input.is-dark .textarea-actions .channel-switcher.has-error {
    /* color: #FF647C; */
    background-color: #dc3545;
    border: 1px solid #dc3545;
    color: #fff;
    padding-left: 2rem;
    padding-right: 2rem;
    display: inline-block;
    line-height: 3.5rem;
    height: 3.5rem;
    border-radius: 66px;
  }

  .conversation-content-input.is-dark .textarea-actions .channel-switcher.has-error .dropdown-text span,
  .conversation-content-input .textarea-actions .channel-switcher.has-error .dropdown-text span {
    position: absolute;
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    font-weight: var(--font-bold);
    padding-left: 16px;
    padding-right: 16px;
    border-radius: 4px;
    right: -33px;
    height: 35px;
    bottom: 160%;
    white-space: nowrap;
    background: #293645;
    color: #dc3545;
  }

  .conversation-content-input .textarea-actions .channel-switcher.has-error .dropdown-text span {
    background: #fff;
    border: 1px solid #eee;
    z-index: 40;
  }

  .dropdown-text span {
    display: none;
  }

  .conversation-content-input.is-dark .textarea-actions .channel-switcher.has-error .dropdown-text,
  .conversation-content-input .textarea-actions .channel-switcher.has-error .dropdown-text {
    position: relative;
    color: #fff;
  }

  .conversation-content-input.is-dark .textarea-actions .channel-switcher:hover {
    color: #afb3b7;
  }

  .conversation-content-input .button[disabled] {
    cursor: default;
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

  .conversation-content-input .textarea-actions.thin .options-icon-wrapper {
    height: 2.8rem;
    width: 2.8rem;
  }

  .conversation-content-input .textarea-actions .qtip:before {
    font-size: 1.15rem;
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

  .conversation-content-input .textarea-actions.thin .options-icon {
    font-size: 1.4rem;
  }

  .conversation-content-input .textarea-actions .options-icon-wrapper:hover {
    background: var(--background-color-primary);
    cursor: pointer;
  }

  .conversation-content-input .textarea-actions.for-comments .options-icon-wrapper:hover {
    background: #cbcccc;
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

  .conversation-content-input.minimized .textarea-actions {
    border-top: none;
    border-radius: 5rem;
    height: inherit;
    padding: 1.2rem 1rem 1.2rem 0.8rem;
    -webkit-transition: all 140ms ease-in-out 0s;
    -o-transition: all 140ms ease-in-out 0s;
    transition: all 140ms ease-in-out 0s;
  }

  .conversation-content-input.minimized .textarea-actions:hover {
    background: #4d5864;
    cursor: pointer;
  }

  .conversation-content-input.minimized .compose-text {
    font-size: 1.25rem;
    font-weight: var(--font-bold);
    color: var(--neutral-color);
  }

  .conversation-content-input.minimized .textarea-actions .options-icon-wrapper {
    margin-right: 0rem !important;
  }

  .conversation-content-input.minimized .textarea-actions .options-icon-wrapper:hover {
    background: unset;
    cursor: pointer;
  }

  /* ==== Ongoing Call Wrapper ==== */
  .ongoing-call-wrapper {
    background: var(--background-color-primary);
    border-bottom: 0.1rem solid var(--border-color-primary);
    padding: 1.6rem 2.3rem;
    width: 100%;
  }

  .ongoing-call-wrapper .ongoing-call-inner {
    display: -ms-grid;
    display: grid;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    -ms-grid-columns: auto 1fr auto;
    grid-template-columns: auto 1fr auto;
    font-size: 1.25rem;
    -ms-flex-negative: 0;
    flex-shrink: 0;
    height: 6.4rem;
    background: var(--background-color-dark);
    border-radius: 0.6rem;
    color: #f3f3f5;
    padding: 0 1.6rem;
    width: 100%;
  }

  .ongoing-call-wrapper.has-progress-bar .ongoing-call-inner {
    border-bottom-left-radius: 0.1rem;
    border-bottom-right-radius: 0.1rem;
  }

  .ongoing-call-wrapper .call-participants-wrappper {
    padding: 0.4rem 1.6rem 0.4rem 0;
  }

  .ongoing-call-wrapper .call-participants-wrappper .call-participants-trigger {
    border-radius: 5rem;
    padding-right: 1.2rem;
    padding-left: 0.8rem;
  }

  .ongoing-call-wrapper .call-participants-trigger .participant-avatar-wrapper {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
  }

  .ongoing-call-wrapper .call-participants-trigger .participant-avatar {
    min-height: 2.4rem;
    min-width: 2.4rem;
    height: 2.4rem;
    width: 2.4rem;
    border: 0.1rem solid #495461;
    border-radius: 50%;
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
  }

  .ongoing-call-wrapper .call-participants-trigger .participant-avatar:not(:first-of-type) {
    margin-left: -1.2rem;
  }

  .ongoing-call-wrapper .call-participants-trigger .participant-count {
    min-height: 2.4rem;
    min-width: 2.4rem;
    height: 2.4rem;
    width: 2.4rem;
    border: 0.1rem solid #495461;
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
    font-size: 1.15rem;
  }

  .ongoing-call-wrapper .call-recipient-avatar {
    height: 4.2rem;
    width: 4.2rem;
    border-radius: 0.4rem;
    margin-right: 1.6rem;
  }

  .ongoing-call-wrapper .recipient-teammate-wrapper {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
  }

  .ongoing-call-wrapper .recipient-teammate-avatar {
    margin-right: 0.8rem;
    width: 4.8rem;
  }

  .ongoing-call-wrapper .call-time-script-wrapper {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-orient: vertical;
    -webkit-box-direction: normal;
    -ms-flex-direction: column;
    flex-direction: column;
    overflow: hidden;
  }

  .ongoing-call-wrapper .call-time-script-wrapper.for-callbar {
    border-left: 0.2rem solid #e69822;
    padding-left: 1.6rem;
  }

  .ongoing-call-wrapper .call-time-script-wrapper.for-status {
    overflow: visible;
  }

  .ongoing-call-wrapper .call-title {
    white-space: nowrap;
    overflow: hidden;
    -o-text-overflow: ellipsis;
    text-overflow: ellipsis;
    margin-right: 0.8rem;
  }

  .ongoing-call-wrapper .call-title,
  .ongoing-call-wrapper .acw-time {
    margin-bottom: 0.2rem;
    font-size: 1.15rem;
    letter-spacing: 0;
  }

  .ongoing-call-wrapper .acw-time.past {
    color: #ff4f4f;
  }

  .ongoing-call-wrapper .call-options-wrapper {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
  }

  .ongoing-call-wrapper .call-options-trigger {
    font-weight: var(--font-bold);
    color: var(--neutral-color);
  }

  .ongoing-call-wrapper .call-options-trigger:hover {
    color: #afb3b7;
  }

  .ongoing-call-wrapper .call-action-wrapper {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    margin-left: auto;
  }

  .ongoing-call-wrapper .progress {
    width: 100%;
    height: 0.3rem;
    border-radius: 6rem;
    border-top-left-radius: 0;
    border-top-right-radius: 0;
    margin-top: -0.1rem;
    margin-bottom: 0 !important;
  }

  .ongoing-call-wrapper .progress::-webkit-progress-bar {
    background-color: #e8ecf1;
  }

  .ongoing-call-wrapper .progress::-webkit-progress-value {
    background-color: #e67e22;
    border-radius: 30rem;
  }

  .ongoing-call-wrapper .progress::-moz-progress-bar {
    background-color: #e67e22;
  }

  .ongoing-call-wrapper .progress::-ms-fill {
    background-color: #e67e22;
    border: none;
  }

  .call-action-wrapper .call-action {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    -webkit-box-pack: center;
    -ms-flex-pack: center;
    justify-content: center;
    height: 3.8rem;
    width: 3.8rem;
    border-radius: 0.6rem;
    -webkit-transition: background-color 140ms ease-in-out 0s;
    -o-transition: background-color 140ms ease-in-out 0s;
    transition: background-color 140ms ease-in-out 0s;
  }

  .call-action-wrapper .call-action:not(:last-child) {
    margin-right: 1.6rem;
  }

  .call-action-wrapper .call-action:hover {
    background: #4d5864;
    cursor: pointer;
  }

  .call-action-wrapper .call-action.is-active {
    background: #4d5864;
  }

  .call-action-wrapper .call-action.for-end-call {
    background: #ce0000;
    margin-left: 0.4rem;
  }

  .call-action-wrapper .call-action.for-end-call:hover {
    background: #ba0202;
  }

  .call-action-wrapper .call-action.for-accept-call {
    background: var(--accent-color);
  }

  .call-action-wrapper .call-action.for-accept-call:hover {
    background: #3a9861;
  }

  .call-action-wrapper .call-action.for-accept-call:active {
    background: var(--accent-color);
    -webkit-box-shadow: 0 0 0 0.125em rgba(39, 174, 96, 0.25);
    box-shadow: 0 0 0 0.125em rgba(39, 174, 96, 0.25);
  }

  .call-action-wrapper .call-action .call-action-icon {
    width: 2.4rem;
  }

  .call-action-wrapper .call-action.for-grey {
    color: #f3f3f5;
    background: #495461;
    width: 8.8rem;
    border: none;
  }

  .call-action-wrapper .call-action.for-grey:hover {
    background: #515e6d;
  }

  .call-action-wrapper .call-action.for-next-call {
    background: var(--accent-color);
    width: 8.8rem;
  }

  .call-action-wrapper .call-action.for-next-call:hover {
    background: #3a9861;
  }

  .call-action-wrapper .call-action.for-next-call:active {
    background: var(--accent-color);
    -webkit-box-shadow: 0 0 0 0.125em rgba(39, 174, 96, 0.25);
    box-shadow: 0 0 0 0.125em rgba(39, 174, 96, 0.25);
  }

  .conversation-content-section .duplicate-contact-wrapper {
    width: 80%;
    margin: 5.6rem auto 0;
  }

  .conversation-content-section .duplicate-contact-wrapper .duplicate-contact-header {
    text-align: center;
    margin-bottom: 3.2rem;
  }

  .conversation-content-section .duplicate-contact-wrapper .duplicate-contact-card {
    border: 0.1rem solid var(--border-color-primary);
    border-radius: 0.6rem;
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    padding: 1.2rem;
    width: 100%;
    max-width: 46.4rem;
    margin: 0 auto 3.2rem;
    -webkit-box-shadow: 0px 2px 10px 0px #eaeef1;
    box-shadow: 0px 2px 10px 0px #eaeef1;
  }

  .conversation-content-section .duplicate-contact-wrapper .duplicate-contact-avatar {
    height: 3.8rem;
    width: 3.8rem;
    border-radius: 0.6rem;
    margin-right: 0.8rem;
  }

  .conversation-content-section .duplicate-contact-wrapper .duplicate-contact-name {
    margin-bottom: 0.2rem;
  }

  .conversation-content-section .duplicate-contact-wrapper .duplicate-contact-action {
    margin-left: auto;
    height: 3.8rem;
  }

  .comments-count {
    padding-left: 2rem;
    font-size: 11px;
  }

  .more-comments {
    padding: 2px 12px;
    border-radius: 66px;
    margin-left: 2rem;
    font-size: 11px;
    white-space: nowrap;
  }

  .conversation-content-wrapper .input-group .input-textarea:focus {
    border: 0px solid var(--background-color-dark);
    -webkit-box-shadow: none;
    box-shadow: none;
    outline: none;
  }

  .relay-modal .conversation-content-wrapper .input-group .input-textarea:focus {
    border: 2px solid var(--background-color-dark);
    -webkit-box-shadow: none;
    box-shadow: none;
    outline: none;
  }

  .actions-bar.is-fixed {
    position: fixed;
    left: unset;
    right: 0;
    width: calc(75% - 23rem);
    bottom: 0;
    -webkit-transform: translateX(0);
    -ms-transform: translateX(0);
    transform: translateX(0);
  }

  .hide {
    display: none !important;
  }

  .conversation-alert-accordion {
    border: 0.1rem solid #d87218;
    background-color: #f6e9de;
    border-radius: 8px;
    padding: 24px;
    margin: 1.6rem 3rem;
  }

  .conversation-alert-title {
    font-weight: var(--font-bold);
    font-size: 1.8rem;
    margin-bottom: 0.4rem;
  }

  .error-img {
    width: 24px;
    margin-bottom: 8px;
  }
`;
