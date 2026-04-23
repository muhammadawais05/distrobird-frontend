import css from "styled-jsx/css";

export default css.global`
  /*
* Prefixed by https://autoprefixer.github.io
* PostCSS: v8.3.6,
* Autoprefixer: v10.3.1
* Browsers: last 4 version
*/

  /* ==== Custom Toggle Styles ==== */
  .toggle-block {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    position: relative;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    margin-top: 1rem;
    margin-bottom: 1rem;
  }

  .toggle-text {
    margin-left: 3.2rem;
    font-size: 1.3rem;
    cursor: pointer;
  }

  .b {
    display: block;
  }

  .toggle {
    position: absolute;
    width: 2.5rem;
    height: 1.6rem;
    border-radius: 0.1rem;
    background-color: #858da5;
    overflow: hidden;
  }

  .check {
    position: absolute;
    display: block;
    cursor: pointer;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    opacity: 0;
    z-index: 6;
  }

  .check:checked ~ .track {
    -webkit-box-shadow: inset 0 0 0 20px var(--accent-color);
    box-shadow: inset 0 0 0 20px var(--accent-color);
  }

  .check:checked ~ .switch {
    right: 0.2rem;
    left: 1.4rem;
    -webkit-transition: 0.2s cubic-bezier(0.785, 0.135, 0.15, 0.86);
    -o-transition: 0.2s cubic-bezier(0.785, 0.135, 0.15, 0.86);
    transition: 0.2s cubic-bezier(0.785, 0.135, 0.15, 0.86);
    -webkit-transition-property: left, right;
    -o-transition-property: left, right;
    transition-property: left, right;
    -webkit-transition-delay: 0.05s, 0s;
    -o-transition-delay: 0.05s, 0s;
    transition-delay: 0.05s, 0s;
  }

  .switch {
    position: absolute;
    left: 0.2rem;
    top: 0.2rem;
    bottom: 0.2rem;
    right: 1.4rem;
    background-color: #fff;
    border-radius: 0.1rem;
    z-index: 1;
    -webkit-transition: 0.2s cubic-bezier(0.785, 0.135, 0.15, 0.86);
    -o-transition: 0.2s cubic-bezier(0.785, 0.135, 0.15, 0.86);
    transition: 0.2s cubic-bezier(0.785, 0.135, 0.15, 0.86);
    -webkit-transition-property: left, right;
    -o-transition-property: left, right;
    transition-property: left, right;
    -webkit-transition-delay: 0s, 0.05s;
    -o-transition-delay: 0s, 0.05s;
    transition-delay: 0s, 0.05s;
    -webkit-box-shadow: 0 1px 2px rgba(0, 0, 0, 0.2);
    box-shadow: 0 1px 2px rgba(0, 0, 0, 0.2);
  }

  .track {
    position: absolute;
    left: 0;
    top: 0;
    right: 0;
    bottom: 0;
    -webkit-transition: 0.2s cubic-bezier(0.785, 0.135, 0.15, 0.86);
    -o-transition: 0.2s cubic-bezier(0.785, 0.135, 0.15, 0.86);
    transition: 0.2s cubic-bezier(0.785, 0.135, 0.15, 0.86);
    border-radius: 0.1rem;
  }
`;
