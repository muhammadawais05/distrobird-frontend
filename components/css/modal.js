import css from "styled-jsx/css";

export default css.global`
  .relay-modal-wrapper {
    position: fixed;
    top: 0;
    left: 0;
    background: rgba(27, 32, 39, 0.5);
    width: 100%;
    height: 100vh;
    z-index: 1000;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    -webkit-box-pack: center;
    -ms-flex-pack: center;
    justify-content: center;
    font-size: 1.3rem;
  }

  .relay-modal.new {
    width: 80%;
  }

  .relay-modal {
    border-radius: 0.6rem;
    background: #fff;
    max-height: 95%;
    display: flex;
    -webkit-box-orient: vertical;
    -webkit-box-direction: normal;
    -ms-flex-direction: column;
    flex-direction: column;
    padding: 0 !important;
  }

  .relay-modal .onboarding-main-wrapper {
    height: 100%;
    overflow: auto;
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    width: 100%;
    -webkit-box-flex: 1;
    -ms-flex-positive: 1;
    flex-grow: 1;
  }

  .relay-modal .onboarding-form-wrapper.new {
    padding: 0 32px 32px 32px;
  }

  .relay-modal .onboarding-form-wrapper {
    width: 100%;
    padding: 3.2rem 4.8rem;
    margin: 0;
    position: relative;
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
    overflow-y: auto;
  }

  .onboarding-form-wrapper {
    margin-bottom: 32px;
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

  .onboarding-content-form-card {
    background: #ffffff;
    width: 100%;
    margin: 0 auto;
    border-radius: 7px;
    position: relative;
  }

  .relay-modal .onboarding-modal-top {
    padding-top: 32px;
  }

  .onboarding-content-form-card h2 {
    font-size: 24px;
    font-weight: 900;
    margin-bottom: 1.6rem;
    text-align: center;
    letter-spacing: -1px;
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    align-items: center;
    justify-content: center;
    line-height: 1.4;
    font-weight: bold;
  }

  .relay-modal .onboarding-form-wrapper.new {
    padding: 0 32px 24px 32px;
  }

  @media only screen and (min-device-width: 576px) {
    .onboarding-content-form-card {
      padding-left: 24px;
      padding-right: 24px;
    }
    .relay-modal.new {
      width: 490px;
    }
  }

  @media only screen and (min-device-width: 992px) {
    .onboarding-content-form-card {
      padding: 0;
    }
  }
`;
