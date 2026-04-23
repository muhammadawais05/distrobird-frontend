import css from "styled-jsx/css";

export default css.global`
  /* ==== Radial Loader Styles ==== */
  .lds-ring {
    display: inline-block;
    position: relative;
    width: 64px;
    height: 64px;
  }

  .lds-ring div {
    box-sizing: border-box;
    display: block;
    position: absolute;
    width: 51px;
    height: 51px;
    margin: 6px;
    border: 6px solid var(--border-color-button);
    border-radius: 50%;
    animation: lds-ring 1.2s cubic-bezier(0.5, 0, 0.5, 1) infinite;
    border-color: var(--border-color-button) transparent transparent transparent;
  }

  .lds-ring div:nth-child(1) {
    animation-delay: -0.45s;
  }

  .lds-ring div:nth-child(2) {
    animation-delay: -0.3s;
  }

  .lds-ring div:nth-child(3) {
    animation-delay: -0.15s;
  }

  @keyframes lds-ring {
    0% {
      transform: rotate(0deg);
    }
    100% {
      transform: rotate(360deg);
    }
  }

  /* ==== Single-Line Loader Styles ==== */
  .loader-bg {
    width: 136px;
    height: 40px;
    margin: 0;
    background: #fff;
    filter: contrast(20);
  }
  .loader-bg .dot {
    position: absolute;
    width: 20px;
    height: 20px;
    top: 12px;
    left: 15px;
    filter: blur(2px);
    background: #828282;
    border-radius: 50%;
    transform: translateX(0);
    animation: dot 2.8s infinite;
  }
  .loader-bg .dots {
    transform: translateX(0);
    margin-top: 12px;
    margin-left: 31px;
    animation: dots 2.8s infinite;
  }
  .loader-bg .dots span {
    display: block;
    float: left;
    width: 20px;
    height: 20px;
    margin-left: 6px;
    filter: blur(2px);
    background: #828282;
    border-radius: 50%;
  }
  @-moz-keyframes dot {
    50% {
      transform: translateX(64px);
    }
  }
  @-webkit-keyframes dot {
    50% {
      transform: translateX(64px);
    }
  }
  @-o-keyframes dot {
    50% {
      transform: translateX(64px);
    }
  }
  @keyframes dot {
    50% {
      transform: translateX(64px);
    }
  }
  @-moz-keyframes dots {
    50% {
      transform: translateX(-31px);
    }
  }
  @-webkit-keyframes dots {
    50% {
      transform: translateX(-31px);
    }
  }
  @-o-keyframes dots {
    50% {
      transform: translateX(-31px);
    }
  }
  @keyframes dots {
    50% {
      transform: translateX(-31px);
    }
  }
`;
