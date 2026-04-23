import PropTypes from "prop-types";
import { connect } from "react-redux";
import { useState, useEffect, useCallback } from "react";

import SlideoutBody from "./body";
import getPath from "../../../../config/url";
import SuspenseComponent from "../../../../components/suspense";
import updatePrompt from "../../../../actions/prompt/updatePrompt";
import { openToastr } from "../../../../reducers/toastrBox/toastrBoxReducer";
import showCallSetting from "../../../../actions/callSettings/showCallSetting";
import updateCallSetting from "../../../../actions/callSettings/updateCallSetting";
import destroyMediaAttachment from "../../../../actions/callSettings/destroyMediaAttachment";
import CallSettingsSlideoutSkeleton from "../../../../components/skeletons/callSettings/callSettingsSlideout";

const CallSettingsSlideOutWithSWR = ({
  auth,
  online,
  openToastr,
  updatePrompt,
  callSettingId,
  showCallSetting,
  openOrderingModal,
  updateCallSetting,
  afterSaveCallSettings,
  destroyMediaAttachment,
  closeCallSettingsSlideOut
}) => {
  const [data, setData] = useState();

  useEffect(() => {
    if (!online || data) return;

    const url = getPath("callSettingPath", {
      id: callSettingId,
      organization_id: auth.organization.id
    }).as;
    showCallSetting(url).then((response) => setData(response));
  });

  const renderSkeleton = useCallback(
    () => <CallSettingsSlideoutSkeleton closeCallSettingsSlideOut={closeCallSettingsSlideOut} />,
    [closeCallSettingsSlideOut]
  );

  const renderForm = useCallback(
    () => (
      <SlideoutBody
        auth={auth}
        data={data}
        online={online}
        openToastr={openToastr}
        updatePrompt={updatePrompt}
        callSettingId={callSettingId}
        openOrderingModal={openOrderingModal}
        updateCallSetting={updateCallSetting}
        afterSaveCallSettings={afterSaveCallSettings}
        destroyMediaAttachment={destroyMediaAttachment}
        closeCallSettingsSlideOut={closeCallSettingsSlideOut}
      />
    ),
    [
      data,
      auth,
      online,
      openToastr,
      updatePrompt,
      callSettingId,
      openOrderingModal,
      updateCallSetting,
      afterSaveCallSettings,
      destroyMediaAttachment,
      closeCallSettingsSlideOut
    ]
  );

  return (
    <>
      <SuspenseComponent hasData data={data} auth={auth} component={renderForm} skeleton={renderSkeleton} />
    </>
  );
};

CallSettingsSlideOutWithSWR.defaultProps = {
  openOrderingModal: null
};

CallSettingsSlideOutWithSWR.propTypes = {
  openOrderingModal: PropTypes.func,
  online: PropTypes.bool.isRequired,
  openToastr: PropTypes.func.isRequired,
  updatePrompt: PropTypes.func.isRequired,
  callSettingId: PropTypes.string.isRequired,
  showCallSetting: PropTypes.func.isRequired,
  updateCallSetting: PropTypes.func.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  afterSaveCallSettings: PropTypes.func.isRequired,
  destroyMediaAttachment: PropTypes.func.isRequired,
  closeCallSettingsSlideOut: PropTypes.func.isRequired
};

export default connect(null, {
  openToastr,
  updatePrompt,
  showCallSetting,
  updateCallSetting,
  destroyMediaAttachment
})(CallSettingsSlideOutWithSWR);
