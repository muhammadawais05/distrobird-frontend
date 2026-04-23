import Router from "next/router";
import PropTypes from "prop-types";
import { connect } from "react-redux";
import { useEffect, useState } from "react";

import { url } from "../../../../lib/object";
import Image from "../../../../components/image";
import getModel from "../../../../config/modelMap";
import dotLoadingsImage from "../../../../public/images/dots-loadings.gif";
import createEmailInboxAssignable from "../../../../actions/emailInboxAssignables/createEmailInboxAssignable";

const ConnectEmail = ({
  auth,
  online,
  nylasData,
  assignable,
  setNylasData,
  assignableType,
  createEmailInboxAssignable
}) => {
  const [connecting, setConnecting] = useState(false);

  // TODO: Sample url... remove this
  // https://localhost:3000/organizations/relay/teams/1?state=team--1--1&code=9BtVKRoJvgM7ZhNwHfXdBZrZx1Qxvk#tab=messaging-channel

  // NOTE: Clean up the url after redirect just in case the user tries to add another account. We don't want to pass along old url data
  useEffect(() => {
    Router.replace(`${url}${window.location.pathname}${window.location.hash}`, undefined, { shallow: true });
  }, []);

  useEffect(() => {
    if (nylasData.reason) {
      alert(nylasData.reason); // TODO: swap this out
    } else if (assignable && !connecting && nylasData.code && nylasData.state && auth.organization) {
      setConnecting(true);
      const [type, id, orgId] = nylasData.state.split("--"); // NOTE: `${assignableType}--${assignableId}--${auth.organization.id}`
      if (
        online &&
        assignableType === type &&
        assignable.id.toString() === id &&
        auth.organization.id.toString() === orgId
      ) {
        createEmailInboxAssignable({
          nylas_code: nylasData.code,
          assignable_id: assignable.id,
          assignable_type: getModel(assignableType)
        })
          .then((res) => {
            console.log("object ------------", res);
            alert("Email connected succefully");
            setNylasData(undefined);
          })
          .catch();
      }
    }
  }, [
    online,
    nylasData,
    assignable,
    connecting,
    setNylasData,
    assignableType,
    auth.organization,
    createEmailInboxAssignable
  ]);

  return (
    <>
      <div className="settings-tab-inner-flex">
        <div>
          <h3 className="settings-tab-title">Email Inboxes</h3>
          <p>Configure and assign a shared inbox to yourself, e.g. hello@, support@, etc</p>
        </div>
      </div>
      <div className="settings-misc-content-container loading">
        <div className="loading-wrapper">
          <Image src={dotLoadingsImage} alt="" />
          &nbsp; &nbsp; Connecting
        </div>
        <hr />
      </div>
    </>
  );
};

ConnectEmail.defaultProps = {
  assignable: undefined
};

ConnectEmail.propTypes = {
  online: PropTypes.bool.isRequired,
  setNylasData: PropTypes.func.isRequired,
  assignable: PropTypes.instanceOf(Object),
  assignableType: PropTypes.string.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  nylasData: PropTypes.instanceOf(Object).isRequired,
  createEmailInboxAssignable: PropTypes.func.isRequired
};

export default connect(null, { createEmailInboxAssignable })(ConnectEmail);
