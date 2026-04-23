import PropTypes from "prop-types";
import { connect } from "react-redux";
import { Form } from "react-final-form";
import { useRef, useMemo, useState, useCallback } from "react";

import DialerForm from "./dialerForm";
import { FORM_WITH_VALUES } from "../../../config/form";
import updatePrompt from "../../../actions/prompt/updatePrompt";
import updateCallData from "../../../actions/calls/updateCallData";
import useOrgBalance from "../../../components/hooks/useOrgBalance";
import { normalizePersonPayload } from "../../../lib/resourceUtil/call";
import provisionConference from "../../../actions/conferences/provisionConference";
import createMemberStatus from "../../../actions/memberStatuses/createMemberStatus";

const DialerDropDown = ({
  auth,
  online,
  dialerData,
  updatePrompt,
  updateCallData,
  currentCallData,
  createMemberStatus,
  provisionConference,
  client: telnyxClient
}) => {
  const callParams = useRef({});
  const [dynamicCallerId, setDynamicCallerId] = useState(false);

  const { hasCredit, toggleAddCredit } = useOrgBalance();

  const initialValues = useMemo(() => {
    const obj = { record_call: false };
    if (dialerData.source) obj.source = dialerData.source;
    if (dialerData.phone_number) obj.phone_number = dialerData.phone_number;
    return obj;
  }, [dialerData]);

  const validateForm = (values) => {
    const errors = {};
    if (!values.source) {
      errors.source = "Caller ID is required!";
    }

    return errors;
  };

  const setCurrentCallData = useCallback(
    (data) => {
      updateCallData({ currentCallData: data });
    },
    [updateCallData]
  );

  // const makeAppToAppCall = (username) => {
  //   telnyxClient.callServer(username, "app");
  // };

  const buildCallData = useCallback(
    (values) => {
      return {
        check_dnc: true,
        direction: "outbound",
        speaker: values.speaker?.value,
        record_call: values.record_call,
        phone_number: values.phone_number,
        microphone: values.microphone?.value,
        source_type: values.source.source_type,
        source_id: values.source.value.split("-")[1],
        ...(dialerData.metaData || {})
      };
    },
    [dialerData.metaData]
  );

  const closePrompt = useCallback(() => {
    updatePrompt({ open: false });
  }, [updatePrompt]);

  const makeDncCall = useCallback(() => {
    callParams.current.override_dnc = true;
    return provision();
  }, [provision]);

  const showDncWarningPrompt = useCallback(() => {
    updatePrompt({
      open: true,
      callback: makeDncCall,
      declineText: "Cancel",
      headerText: "DNC contact",
      confirmText: "Yes, continue",
      disableWith: online ? undefined : "Yes, continue",
      message: `You are about to contact someone on a Do-Not-Contact list, are you sure you want to continue with this call?`
    });
  }, [makeDncCall, online, updatePrompt]);

  const provision = useCallback(() => {
    toggleAddCredit();
    if (!hasCredit) return undefined;

    if (callParams.current.override_dnc) closePrompt();
    setCurrentCallData({});

    return provisionConference(callParams.current)
      .then((response) => {
        if (response?.data?.error === "dnc") {
          setCurrentCallData(undefined);
          showDncWarningPrompt();
        } else if (response?.data?.success) {
          const call = {
            ...normalizePersonPayload(response.data.call)
          };
          setCurrentCallData(call);
          const newCallParams = {
            callerNumber: response.data.call.source,
            destinationNumber: callParams.current.phone_number
          };
          if (callParams.current.speaker) newCallParams.speakerId = callParams.current.speaker;
          if (callParams.current.microphone) newCallParams.micId = callParams.current.microphone;
          telnyxClient.newCall(newCallParams);
        } else {
          setCurrentCallData(undefined);
        }
      })
      .catch(() => {
        createMemberStatus({ call_status: "free" });
        setCurrentCallData(undefined);
      });
  }, [
    hasCredit,
    closePrompt,
    telnyxClient,
    toggleAddCredit,
    createMemberStatus,
    setCurrentCallData,
    provisionConference,
    showDncWarningPrompt
  ]);

  const makeCall = (values) => {
    if (!online || currentCallData) return undefined;

    callParams.current = buildCallData(values);
    return provision();
  };

  return (
    <div role="menu" id="dropdown-menu2" className="dropdown-menu dial-pad is-opened">
      <Form
        onSubmit={makeCall}
        validate={validateForm}
        initialValues={initialValues}
        subscription={FORM_WITH_VALUES}
        render={({ values, submitting, handleSubmit, form: { change }, hasValidationErrors }) => (
          <form onSubmit={handleSubmit}>
            <DialerForm
              auth={auth}
              online={online}
              change={change}
              values={values}
              dialerData={dialerData}
              submitting={submitting}
              telnyxClient={telnyxClient}
              loading={!!currentCallData}
              dynamicCallerId={dynamicCallerId}
              setDynamicCallerId={setDynamicCallerId}
              disabled={!online || submitting || !telnyxClient || !!currentCallData || hasValidationErrors}
            />
          </form>
        )}
      />
    </div>
  );
};

DialerDropDown.defaultProps = {
  client: null
};

DialerDropDown.propTypes = {
  online: PropTypes.bool.isRequired,
  client: PropTypes.instanceOf(Object),
  updatePrompt: PropTypes.func.isRequired,
  updateCallData: PropTypes.func.isRequired,
  createMemberStatus: PropTypes.func.isRequired,
  provisionConference: PropTypes.func.isRequired,
  dialerData: PropTypes.instanceOf(Object).isRequired,
  auth: PropTypes.objectOf(PropTypes.any).isRequired
};

const mapStateToProps = (state) => {
  const {
    auth,
    dialer,
    telnyxClient: { client },
    call: { currentCallData }
  } = state;
  return {
    auth,
    client,
    currentCallData,
    dialerData: dialer
  };
};

export default connect(mapStateToProps, {
  updatePrompt,
  updateCallData,
  createMemberStatus,
  provisionConference
})(DialerDropDown);
