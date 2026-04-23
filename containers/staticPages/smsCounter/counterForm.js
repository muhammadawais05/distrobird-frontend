import { count } from "sms-counter-npm";
import { useState } from "react";
import { CopyToClipboard } from "react-copy-to-clipboard";

import TextArea from "../../../components/inputs/textarea";

const SmsCounterForm = () => {
  const [message, setMessage] = useState("");
  const [messageCopied, setMessageCopied] = useState(false);
  const [data, setData] = useState({ messages: 0, length: 0 });

  const handleChange = (e) => {
    setMessage(e.target.value);
    setData(count(e.target.value));
    if (messageCopied) setMessageCopied(false);
  };

  return (
    <article className="hero-section text-left has-illustration section-wrapper sms-counter">
      <section className="content-wrapper">
        <section className="hero-section-text">
          <p className="tagline">Know your message length</p>
          <h4 className="headline">SMS Character Counter</h4>
          <section className="counter-stats-wrapper">
            <div className="counter-stats-card">
              <h6 className="counter-stats-header">No. of characters</h6>
              <p className="counter-stats">{data.length}/918</p>
            </div>
            <div className="counter-stats-card">
              <h6 className="counter-stats-header">Total parts</h6>
              <p className={`counter-stats ${data.messages > 6 ? "has-exceeded" : ""}`}>{data.messages}/6</p>
            </div>
          </section>
        </section>
        <section className="hero-section-media sms-counter-input">
          <div className="input-group">
            <TextArea
              onChange={handleChange}
              className="input-textarea"
              id="call-disposition-info"
              placeholder="Message goes here"
            />
          </div>
          <section className="hero-button-wrapper">
            <CopyToClipboard text={message} onCopy={() => setMessageCopied(true)}>
              <button type="button" disabled={data.length < 1} className="button is-large signup-cta">
                Copy SMS
              </button>
            </CopyToClipboard>
            {messageCopied && <div>SMS copied!</div>}
          </section>
        </section>
      </section>
    </article>
  );
};

export default SmsCounterForm;
