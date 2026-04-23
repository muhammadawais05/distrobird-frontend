import autoBind from "auto-bind";
import PropTypes from "prop-types";
import { connect } from "react-redux";
import { Component } from "react";

import EmbedBySelf from "./embedBySelf";
import Image from "../../../components/image";
import codeImage from "../../../public/images/code.png";
// import EmbedByTeammate from "../../common/embedByTeammate";
import sendCodeImage from "../../../public/images/send-code.png";
import emailEmbedDetails from "../../../actions/paymentForms/emailEmbedDetails";

class EmbedPaymentForm extends Component {
  constructor(props) {
    super(props);
    this.state = {
      embedBy: "self",
      sendingEmailToTeammate: false
    };
    autoBind(this);
  }

  setEmbedBy(embedBy) {
    this.setState({ embedBy });
  }

  embedHtml() {
    const { paymentForm } = this.props;
    return `<iframe height="100%" width="100%" src="${paymentForm.attributes.link}"></iframe>`;
  }

  emailEmbedDetails({ email }) {
    const { online } = this.props;
    if (!online) return;

    const { sendingEmailToTeammate } = this.state;
    if (sendingEmailToTeammate) return;

    const { paymentForm } = this.props;
    const params = { email, id: paymentForm.id };
    const { emailEmbedDetails } = this.props;
    this.setState({ sendingEmailToTeammate: true });
    emailEmbedDetails(params)
      .then(() => {
        // ToDo -- what do we do here?
      })
      .finally(() => {
        this.setState({ sendingEmailToTeammate: false });
      });
  }

  render() {
    const { embedBy, sendingEmailToTeammate } = this.state;
    const { closeEmbedPaymentFormModal, online } = this.props;

    return (
      <>
        <header className="relay-modal-header">
          <div className="relay-modal-header-text">Embed Form</div>
          <div className="close-button" onClick={closeEmbedPaymentFormModal}></div>
        </header>
        <div className="relay-modal-body form-body">
          <h6 className="relay-modal-head">Embed This Form On Your Website</h6>
          <p className="relay-modal-info">Can you embed the code yourself or would you like a teammate to help out?</p>
          <section className="embed-option-wrapper">
            <div
              className={`embed-option-block${embedBy === "self" ? " is-active" : ""}`}
              onClick={() => this.setEmbedBy("self")}
            >
              <Image alt="" src={codeImage} className="embed-option-icon" />
              <h6 className="embed-option-title">Embed code myself</h6>
            </div>
            <div
              className={`embed-option-block${embedBy === "team mate" ? " is-active" : ""}`}
              onClick={() => this.setEmbedBy("team mate")}
            >
              <Image src={sendCodeImage} alt="" className="embed-option-icon" />
              <h6 className="embed-option-title">Get teammate to help out</h6>
            </div>
          </section>
          {embedBy === "self" ? <EmbedBySelf code={this.embedHtml()} /> : ""}
          {/* {embedBy === "team mate" ? (
            <EmbedByTeammate
              online={online}
              sendToTeammate={this.emailEmbedDetails}
            />
          ) : (
            ""
          )} */}
        </div>
        <footer className="relay-modal-footer">
          <button
            type="button"
            className="button is-link"
            disabled={sendingEmailToTeammate}
            onClick={closeEmbedPaymentFormModal}
          >
            Close
          </button>
        </footer>
      </>
    );
  }
}

EmbedPaymentForm.propTypes = {
  online: PropTypes.bool.isRequired,
  emailEmbedDetails: PropTypes.func.isRequired,
  paymentForm: PropTypes.instanceOf(Object).isRequired,
  closeEmbedPaymentFormModal: PropTypes.func.isRequired
};

export default connect(null, { emailEmbedDetails })(EmbedPaymentForm);
