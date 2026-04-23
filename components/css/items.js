import css from "styled-jsx/css";

export default css.global`
  /*Items Page Styles*/
  .item-block-wrapper {
    background-color: var(--background-color-primary);
    overflow: unset;
    display: flex;
    flex-direction: column;
    flex-grow: 1;
  }

  .item-block-wrapper.is-empty {
    background-color: var(--neutral-color);
  }

  .item-container {
    max-width: 100%;
    scrollbar-width: auto;
  }

  .item-container::-webkit-scrollbar {
    width: 1.2rem;
    height: 1.2rem;
  }

  .item-inner {
    margin-bottom: 4.8rem;
  }

  .item-inner.is-empty {
    width: 100%;
    height: 100%;
    margin-bottom: 0;
  }

  .item-block {
    border: 0.1rem solid var(--border-color-button);
    border-radius: 0.6rem;
  }

  .item-body {
    padding: 1.6rem 2.4em;
    background: var(--neutral-color);
    border-top-left-radius: 0.6rem;
    border-top-right-radius: 0.6rem;
    display: flex;
    align-items: center;
    transition: background-color 140ms ease-in-out 0s;
  }

  .item-body:hover {
    background-color: rgba(255, 248, 239, 0.6);
    color: #333;
  }

  .item-body .level {
    width: 100%;
  }

  .item-body .level .item-icon {
    margin-right: 2.6rem;
    margin-top: -0.4rem;
  }

  .item-body .level .item-icon img {
    width: 2.8rem;
  }

  .item-body .item-details,
  .item-body .item-stats {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
  }

  .item-body .item-stats {
    margin-left: 6rem;
  }

  .item-body .level-left .item-stats {
    margin-left: 1.4rem;
    padding-left: 1.8rem;
    border-left: 0.1rem solid var(--border-color-primary);
  }

  .item-body .item-details .item-name,
  .item-body .item-stats .stat-number {
    font-size: 1.4rem;
    font-family: var(--font-bold);
    color: var(--text-color-primary);
  }

  .item-body .item-details .item-date-created,
  .item-body .item-stats .stat-type {
    font-size: 1.2rem;
    margin-top: 0.2rem;
    color: var(--text-color-secondary);
  }

  .item-body .item-details .item-date-created {
    color: var(--text-color-primary);
  }

  .item-body .item-details .item-date-created span {
    color: var(--text-color-secondary);
  }

  .item-body .item-stats .item-clients {
    display: flex;
    align-items: center;
  }

  .item-body .item-stats .item-client {
    min-height: 2.6rem;
    min-width: 2.6rem;
    height: 2.6rem;
    width: 2.6rem;
    border: 0.2rem solid var(--neutral-color);
    border-radius: 50%;
    display: flex;
    align-items: center;
  }

  .item-body .item-stats .item-client:not(:first-of-type) {
    margin-left: -0.8em;
  }

  .item-body .item-stats .item-client-count {
    min-height: 2.6rem;
    min-width: 2.6rem;
    height: 2.6rem;
    width: 2.6rem;
    border: 0.2rem solid var(--neutral-color);
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    background: var(--accent-color);
    color: var(--neutral-color);
    font-family: var(--font-bold);
    font-size: 1rem;
    margin-left: -1rem;
    z-index: 10;
  }

  .item-footer {
    background-color: var(--background-color-primary);
    border-top: 0.1rem solid var(--border-color-button);
    border-bottom-left-radius: 0.6rem;
    border-bottom-right-radius: 0.6rem;
    padding: 1.4rem 2.4rem;
  }

  .item-footer .toggle-block {
    margin-right: 2.5rem;
  }

  /* ==== Disabled Item Block Styles ==== */
  .item-block.disabled .item-body,
  .item-block.disabled .item-footer {
    background: var(--background-color-primary);
    color: var(--text-color-secondary);
    cursor: default;
  }

  .item-block.disabled .item-name,
  .item-block.disabled .stat-number,
  .item-block.disabled .item-date-created {
    color: var(--text-color-secondary);
  }

  .item-block.disabled .item-icon img,
  .item-block.disabled .item-client {
    filter: grayscale(1);
    border-color: var(--background-color-primary);
  }

  .item-block.disabled .item-client-count {
    background: var(--text-color-secondary);
    border-color: var(--background-color-primary);
  }

  .item-block.disabled .button[disabled] {
    cursor: default;
  }

  .item-block.disabled .button[disabled]:hover {
    color: var(--text-color-primary);
    border-color: var(--border-color-button);
  }
`;
