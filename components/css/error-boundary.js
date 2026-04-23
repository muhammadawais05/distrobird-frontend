import css from "styled-jsx/css";

export default css.global`
  .error-page-nav-bar {
    height: 7rem;
    width: 100%;
    display: flex;
    justify-content: center;
    align-items: center;
    border-bottom: 1px solid var(--border-color-primary);
    background-color: #fff;
    box-shadow: 0 0 3px 0 rgba(98, 103, 109, 0.1);
  }

  .error-page-nav-bar .relay-branding {
    padding: 1rem;
  }

  .error-page-nav-bar .relay-branding img {
    height: 2.4rem;
  }

  /* ==== Empty States Styles ==== */
  .container.error-page {
    height: calc(100vh - 7rem);
  }

  .illustration-wrapper {
    height: 100%;
    width: 100%;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    text-align: center;
  }

  .illustration-wrapper .empty-state-illustration {
    height: 25rem;
  }

  .illustration-wrapper.dashboard .empty-state-illustration {
    height: 20rem;
  }

  .illustration-wrapper .empty-state-header {
    font-family: var(--font-bold);
    font-size: 1.8rem;
    margin-top: 1rem;
  }

  .illustration-wrapper .empty-state-text {
    font-size: 1.25rem;
    margin-top: 1rem;
    margin-bottom: 1rem;
    width: 55%;
  }

  .illustration-wrapper .button {
    margin-top: 1rem;
    height: 3.8rem;
  }

  .illustration-wrapper.small .empty-state-illustration {
    height: 10em;
    margin-top: 2em;
  }

  .illustration-wrapper.small .empty-state-header {
    font-size: 1.4em;
    margin-top: 1em;
  }
`;
