import PropTypes from "prop-types";
import { Fragment, useCallback, useMemo } from "react";

import Dropdown from "../../../../../../components/dropdowns/dropdown";

const getParticipantTemplate = (participant, isLast) => {
  return (
    <Fragment key={participant.id}>
      <span>
        {participant.attributes.name ? <b>{`${participant.attributes.name} `}</b> : null}
        {participant.attributes.email_address}
      </span>
      {isLast ? null : ", "}
    </Fragment>
  );
};

const ParticipantList = ({ subject, participantObj }) => {
  const data = useMemo(() => {
    return {
      replyTo: participantObj.replyTo.map((p, index) =>
        getParticipantTemplate(p, index === participantObj.replyTo.length - 1)
      ),
      sentFrom: participantObj.sentFrom.map((p, index) =>
        getParticipantTemplate(p, index === participantObj.sentFrom.length - 1)
      ),
      to: participantObj.to.map((p, index) => getParticipantTemplate(p, index === participantObj.to.length - 1)),
      cc: participantObj.cc.map((p, index) => getParticipantTemplate(p, index === participantObj.cc.length - 1)),
      bcc: participantObj.bcc.map((p, index) => getParticipantTemplate(p, index === participantObj.bcc.length - 1))
    };
  }, [participantObj]);

  // todo verify that you dont really get more than one
  const contactName = participantObj.sentFrom[0].attributes.name?.trim()?.length
    ? participantObj.sentFrom[0].attributes.name
    : participantObj.sentFrom[0]?.attributes.email_address;

  const trigger = useCallback(
    ({ onClick }) => (
      <a
        aria-haspopup="true"
        aria-controls="dropdown-menu2"
        className="dropdown-trigger conversation-message-owner is-black"
      >
        <span
          onClick={(e) => {
            e.stopPropagation(); // NOTE: we need this to stop the email container from closing
            onClick();
          }}
        >
          <b>{contactName}</b>
        </span>{" "}
        <span className="icon is-small">
          <i className="fas fa-angle-down" aria-hidden="true" />
        </span>
      </a>
    ),
    [contactName]
  );

  const child = useCallback(
    () => (
      <div className="dropdown-content">
        <div className="email-details-item">
          <div className="item-head">from:</div>
          {/* // todo verify that you dont really get more than one */}
          <p className="item-content">{data.sentFrom[0]}</p>
        </div>

        {data.replyTo.length > 0 && (
          <div className="email-details-item">
            <div className="item-head">reply-to:</div>
            <p className="item-content">{data.replyTo}</p>
          </div>
        )}

        <div className="email-details-item">
          <div className="item-head">to:</div>
          <p className="item-content">{data.to}</p>
        </div>

        {data.cc.length > 0 && (
          <div className="email-details-item">
            <div className="item-head">cc:</div>
            <p className="item-content">{data.cc}</p>
          </div>
        )}

        {data.bcc.length > 0 && (
          <div className="email-details-item">
            <div className="item-head">bcc:</div>
            <p className="item-content">{data.bcc}</p>
          </div>
        )}

        <div className="email-details-item">
          <div className="item-head">subject:</div>
          <p className="item-content">{subject}</p>
        </div>
      </div>
    ),
    [data.bcc, data.cc, data.replyTo, data.sentFrom, data.to, subject]
  );

  return (
    <div className="dropdown ">
      <Dropdown Trigger={trigger} contentWrapperClassName="email-details dropdown-menu is-opened" Child={child} />
    </div>
  );
};

ParticipantList.defaultProps = {
  subject: undefined
};

ParticipantList.propTypes = {
  subject: PropTypes.string,
  participantObj: PropTypes.instanceOf(Object).isRequired
};

export default ParticipantList;
