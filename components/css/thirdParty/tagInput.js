import css from "styled-jsx/css";

export default css.global`
  .react-tags {
    position: relative;
    padding: 0;
    border: none;
    border-radius: unset;

    /* shared font styles */
    font-size: 1em;
    line-height: 1.2;

    /* clicking anywhere will focus the input */
    cursor: text;
  }

  .react-tags.is-focused {
    border-color: #b1b1b1;
  }

  .react-tags__selected {
    display: inline-flex;
  }

  .react-tags__selected-tag {
    display: inline-block;
    box-sizing: border-box;

    /* match the font styles */
    font-size: 1.15rem;
    line-height: 2rem;

    color: var(--text-color-primary);
    height: 2.4rem;
    padding: 0 1.2rem;
    border: 0.1rem solid var(--border-color-button);
    background: var(--background-color-primary);
    border-radius: 5rem;
    margin: 0.4rem 0.6rem 0.4rem 0;
    transition: background-color 140ms ease-in-out 0s;
    max-width: 100%;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .react-tags__selected-tag:after {
    content: "\2715";
    color: #aaa;
    margin-left: 8px;
  }

  .react-tags__selected-tag:hover,
  .react-tags__selected-tag:focus {
    background: var(--neutral-color);
    cursor: pointer;
  }

  .react-tags__search {
    display: inline-block;

    /* match tag layout */
    padding: 7px 2px;
    margin-bottom: 6px;

    /* prevent autoresize overflowing the container */
    max-width: 100%;
  }

  @media screen and (min-width: 30em) {
    .react-tags__search {
      /* this will become the offsetParent for suggestions */
      position: relative;
    }
  }

  .react-tags__search input {
    /* prevent autoresize overflowing the container */
    max-width: 100%;

    /* remove styles and layout from this element */
    margin: 0;
    padding: 0;
    border: 0;
    outline: none;

    /* match the font styles */
    font-size: inherit;
    line-height: inherit;
    color: var(--text-color-primary);
    background: transparent;
  }

  .react-tags__search input::-ms-clear {
    display: none;
  }

  .react-tags__search-input::placeholder {
    color: var(--text-color-secondary);
  }

  .react-tags__suggestions {
    position: absolute;
    top: 100%;
    left: 0;
    width: 100%;
    z-index: 20;
  }

  @media screen and (min-width: 30em) {
    .react-tags__suggestions {
      width: 240px;
    }
  }

  .react-tags__suggestions ul {
    margin: 4px -1px;
    list-style: none;
    background: white;
    padding: 0.8rem;
    box-shadow: 1px 1px 6px 1px rgb(98 103 109 / 10%);
    border: 0.1rem solid var(--border-color-primary);
    border-radius: 0.4rem;
  }

  .react-tags__suggestions li {
    padding: 1.2rem 1.6rem;
    border-bottom: none;
    border-radius: 0.6rem;
    font-family: var(--font-regular);
    width: 100%;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .react-tags__suggestions li mark {
    text-decoration: unset;
    background: none;
    font-weight: normal;
    font-family: var(--font-bold);
  }

  .react-tags__suggestions li:hover {
    cursor: pointer;
    background: var(--background-color-primary);
  }

  .react-tags__suggestions li.is-active {
    background: #b7cfe0;
  }

  .react-tags__suggestions li.is-disabled {
    opacity: 0.5;
    cursor: auto;
  }
`;
