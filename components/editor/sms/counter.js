import PropTypes from "prop-types";
import { useState } from "react";
import { count as GsmData } from "sms-counter-npm";

import { getPlainText } from "../../../lib/object";
import OnFormFieldChange from "../../onFormFieldChange";

const UTF16EncodingLength = 402;
const GSM7BITEncodingLength = 918;

const TemplateSmsCounter = ({
  overTextLimit,
  fieldNamePrefix,
  setOverTextLimit
}) => {
  const [smsData, setSmsData] = useState({
    length: 0,
    messages: 1,
    encoding: "GSM_7BIT"
  });

  const onChange = (value) => {
    const data = GsmData(getPlainText(value) || "");
    setSmsData({
      length: data.length,
      messages: data.messages,
      encoding: data.encoding
    });
    setOverTextLimit(data.messages > 6);
  };

  const hasExceeded = overTextLimit ? "has-exceeded" : "";

  return (
    <>
      <OnFormFieldChange field={`${fieldNamePrefix}body`} onChange={onChange} />
      <div className="xter-parts-wrapper">
        <p className="xter-wrapper">
          Characters:{" "}
          <b className={`${hasExceeded}`}>
            {smsData.length}/
            {smsData.encoding === "UTF16"
              ? UTF16EncodingLength
              : GSM7BITEncodingLength}
          </b>
        </p>
        <p className="parts-wrapper">
          Parts: <b className={`${hasExceeded}`}>{smsData.messages}/6</b>
        </p>
      </div>
    </>
  );
};

TemplateSmsCounter.propTypes = {
  overTextLimit: PropTypes.bool.isRequired,
  setOverTextLimit: PropTypes.func.isRequired,
  fieldNamePrefix: PropTypes.string.isRequired
};

export default TemplateSmsCounter;
