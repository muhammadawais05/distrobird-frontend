import PropTypes from "prop-types";
import { connect } from "react-redux";
import Parser from "html-react-parser";
import { Form } from "react-final-form";

import Image from "../../components/image";
import { doNothing } from "../../lib/object";
import infoImage from "../../public/images/info.svg";
import { FORM_SUBSCRIPTION } from "../../config/form";

const EMPTY_OBJECT = {};

const Prompt = ({ online, message, callback, headerText, declineText, confirmText, closePrompt, disableWith }) => {
  const disabled = !online || (disableWith && disableWith.length);

  return (
    <Form
      initialValues={EMPTY_OBJECT}
      onSubmit={callback || doNothing}
      subscription={FORM_SUBSCRIPTION}
      render={({ submitting, handleSubmit }) => (
        <form onSubmit={handleSubmit}>
          {headerText && headerText.length && (
            <header className="relay-modal-header">
              <div className="relay-modal-header-text has-icon">
                <div className="prompt-tolltip-margin qtip tip-bottom" data-tip="Delete">
                  <Image alt="information" className="info-icon" src={infoImage} />
                </div>
                {headerText}
              </div>
              <div className="close-button" onClick={closePrompt} />
            </header>
          )}
          <div className="relay-modal-body form-body">
            <p className="relay-modal-info">{Parser(message)}</p>
          </div>
          <footer className="relay-modal-footer">
            <button type="button" onClick={closePrompt} disabled={submitting} className="button is-outlined">
              {declineText || "No"}
            </button>
            {callback ? (
              <button
                type="submit"
                disabled={disabled || submitting}
                className={`button is-link${submitting ? " is-loading-custom" : ""}`}
              >
                {disabled ? disableWith || "Yes" : confirmText || "Yes"}
              </button>
            ) : null}
          </footer>
        </form>
      )}
    />
  );
};

function mapStateToProps({ prompt }) {
  return { ...prompt };
}

Prompt.defaultProps = {
  message: "",
  callback: undefined,
  headerText: undefined,
  declineText: undefined,
  confirmText: undefined,
  disableWith: undefined
};

Prompt.propTypes = {
  callback: PropTypes.func,
  message: PropTypes.string, // can be HTML
  headerText: PropTypes.string,
  declineText: PropTypes.string,
  confirmText: PropTypes.string,
  disableWith: PropTypes.string,
  online: PropTypes.bool.isRequired,
  closePrompt: PropTypes.func.isRequired
};

export default connect(mapStateToProps)(Prompt);
