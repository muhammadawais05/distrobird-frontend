import PropTypes from "prop-types";
import { useState } from "react";
import { CopyToClipboard } from "react-copy-to-clipboard";

const EmbedBySelf = ({ code }) => {
  const [codeCopied, setCodeCopied] = useState(false);

  return (
    <>
      <p className="relay-modal-info">
        Paste the following code anywhere on your page you want the <br />{" "}
        payment form to be displayed.
      </p>
      <figure className="embed-code-wrapper">
        <pre>
          <code>{code}</code>
        </pre>
        <div className="embed-code-footer">
          <div className="copy-code-confirm">
            {codeCopied ? "Code copied!" : ""}
          </div>
          <CopyToClipboard text={code} onCopy={() => setCodeCopied(true)}>
            <button type="button" className="button is-outlined copy-code">
              Copy Code
            </button>
          </CopyToClipboard>
        </div>
      </figure>
    </>
  );
};

EmbedBySelf.propTypes = {
  code: PropTypes.string.isRequired
};

export default EmbedBySelf;
