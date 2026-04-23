import css from "styled-jsx/css";

export default css`
  /*Campaign Block Styles*/
  .number-search-wrapper {
    padding: 2em 5em;
  }

  .number-search-form {
    padding: 1.5em 4em;
  }

  .number-search-form select {
    height: 2.6em;
    border-radius: 0;
    font-size: 1.25em;
    margin-bottom: 1.2em;
    padding-left: 1.2em;
    -moz-appearance: menulist-button;
    -webkit-appearance: menulist-button;
  }

  .number-search-form select:focus,
  .number-search-form select:hover {
    outline: 0;
    border-color: #0f55eb;
    box-shadow: none;
  }

  .number-search-form select:last-child {
    margin-bottom: 0;
  }

  .number-search-field .input {
    height: 2.6em;
    width: 85%;
    margin-bottom: 1.4em;
    border-radius: 0;
    font-size: 1.25em;
    padding-left: 1.2em;
    box-shadow: none;
    border-color: #dbdbdb;
    border-radius: 0;
    color: #303e56;
  }

  .number-search-field .input:focus {
    outline: 0;
    border-color: #0f55eb;
    box-shadow: none;
  }

  .number-search-field .button {
    height: 2.6em;
    width: 85%;
    margin-bottom: 1.4em;
  }

  .number-search-field .number-search-alert {
    height: auto;
    background-color: rgba(255, 226, 179, 0.6);
    color: #8f5100;
    font-family: "Atlas-Bold", sans-serif;
    text-align: center;
    font-size: 1.15em;
    padding: 8px 10px;
  }

  .number-search-details-wrapper {
    margin-top: 2em;
  }
`;
