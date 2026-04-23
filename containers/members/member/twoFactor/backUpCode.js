import PropTypes from "prop-types";
import { useState } from "react";
import { CopyToClipboard } from "react-copy-to-clipboard";

const BackUpCode = ({ onClose, params }) => {
  const [messageCopied, setMessageCopied] = useState(false);

  return (
    <>
      <div className="unlink-template-notification">
        <div className="unlink-msg-wrapper">
          <p>
            Here's your emergency backup code. When you can't access your SMS messages, you'll be required to provide
            your backup code instead. Take note of it and keep it safe
          </p>
        </div>
      </div>
      <div className="relay-modal-body form-body">
        <h6 className="relay-modal-head has-text-centered">
          Backup code: <b>{params.backup_code}</b>
        </h6>
      </div>
      <footer className="relay-modal-footer">
        {messageCopied && <p className="copy-code-confirm">Code copied!</p>}
        <CopyToClipboard text={params.backup_code} onCopy={() => setMessageCopied(true)}>
          <button type="button" className="button is-outline">
            Copy Code
          </button>
        </CopyToClipboard>

        <button onClick={onClose} type="button" className="button is-link">
          Close
        </button>
      </footer>
    </>
  );
};

BackUpCode.propTypes = {
  onClose: PropTypes.func.isRequired,
  params: PropTypes.instanceOf(Object).isRequired
};

export default BackUpCode;
