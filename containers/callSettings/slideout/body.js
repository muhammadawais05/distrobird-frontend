import PropTypes from "prop-types";

import AlertsAndSLA from "./alertsAndSLA/index";
import HandlingAndRouting from "./handlingAndRouting/index";
import CallWaitingAndQueue from "./waitingAndQueuing/index";
import AdvancedCallSettings from "./advancedCallSettings/index";

const tabs = {
  "Alerts & SLA": AlertsAndSLA,
  "Waiting & Queue": CallWaitingAndQueue,
  "Advanced Settings": AdvancedCallSettings,
  "Call Handling & Routing": HandlingAndRouting
};

const Body = ({
  auth,
  form,
  online,
  values,
  currentTab,
  callableId,
  callSetting,
  callableType,
  openOrderingModal,
  destroyMediaAttachment
}) => {
  const Tab = tabs[currentTab];

  return (
    <section className="form-body">
      <Tab
        auth={auth}
        form={form}
        online={online}
        values={values}
        callableId={callableId}
        callSetting={callSetting}
        callableType={callableType}
        openOrderingModal={openOrderingModal}
        destroyMediaAttachment={destroyMediaAttachment}
      />
    </section>
  );
};

Body.propTypes = {
  online: PropTypes.bool.isRequired,
  currentTab: PropTypes.string.isRequired,
  callableId: PropTypes.number.isRequired,
  callableType: PropTypes.string.isRequired,
  openOrderingModal: PropTypes.func.isRequired,
  form: PropTypes.instanceOf(Object).isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  values: PropTypes.instanceOf(Object).isRequired,
  destroyMediaAttachment: PropTypes.func.isRequired,
  callSetting: PropTypes.instanceOf(Object).isRequired
};

export default Body;
