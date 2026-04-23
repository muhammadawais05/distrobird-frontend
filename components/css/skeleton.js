import css from "styled-jsx/css";

export default css.global`
  .item-row-skeleton {
    position: relative;
    left: calc(0px + 3rem);
    top: calc(0px + 3rem);
    height: 133px;
    margin-bottom: 2.8rem;
    width: calc(100% - 6rem);
  }

  .container-skeleton {
      position: relative,
      height: 577px,
      width: 100%,
      overflow: "auto",
      will-change: transform,
      direction: ltr
  }
`;
