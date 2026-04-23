import PropTypes from "prop-types";

import AcwTimer from "./acwTimer";
import CallTimer from "./callTimer";
import Image from "../../../components/image";

const CallerInfo = ({
  log,
  auth,
  extendAcw,
  currentTab,
  setExtendAcw,
  setCurrentTab,
  currentCallData,
  telnyxCallEnded
}) => {
  const setTab = (tab) => {
    if (tab === currentTab) {
      setCurrentTab("");
      return;
    }
    setCurrentTab(tab);
  };

  const canLog = currentCallData.member_id && `${currentCallData.member_id}` === `${auth.member.id}`;

  const membersCount = Object.keys(currentCallData.members || {}).length;

  const canExtend = currentCallData.callCampaign
    ? currentCallData.callCampaign?.attributes?.allow_acw_override
    : currentCallData.call_setting?.enable_acw_time_override;

  return (
    <div className="floating-dialer-info">
      <div className="floating-inner-wrapper">
        <div
          className="avatar-container"
          style={{
            backgroundColor: currentCallData.person.attributes.color_code
          }}
        >
          {currentCallData.clearbit_data?.attributes?.email_data?.avatar ? (
            <Image alt="" src={currentCallData.clearbit_data.attributes.email_data.avatar} />
          ) : currentCallData.person.attributes.full_name ? (
            currentCallData.person.attributes.full_name[0].toUpperCase()
          ) : (
            "#"
          )}
        </div>
        <div className={`floating-info-detail-wrapper ${telnyxCallEnded ? " floating-info-detail-wrapper-acw" : ""}`}>
          <span className="floating-info-name">
            {`${
              (telnyxCallEnded && (extendAcw === "extended" ? "Extendindg ACW" : "ACW")) ||
              currentCallData.person.attributes.full_name ||
              "Unknown"
            } - `}
            {telnyxCallEnded && canLog ? (
              <AcwTimer log={log} extendAcw={extendAcw} setExtendAcw={setExtendAcw} currentCallData={currentCallData} />
            ) : currentCallData.opened || (currentCallData.members || {})[auth.member.id] ? (
              <CallTimer />
            ) : (
              "connecting..."
            )}
          </span>
          <a className="floating-transfer-toggle-container">
            {telnyxCallEnded && canExtend && extendAcw !== "extended" && (
              <span
                onClick={() => {
                  if (!extendAcw) setExtendAcw("extend");
                }}
                className="floating-info-sub-detail"
              >
                {extendAcw === "" && "Stay in ACW"}
                {extendAcw === "extend" && "Will extend ACW"}
              </span>
            )}
            {membersCount && !telnyxCallEnded ? (
              <span className="floating-transfer-toggle" onClick={() => setTab("participants")}>
                {membersCount + 1}
                &nbsp;
                <span className="icon is-small">
                  <i className="fas fa-angle-down" aria-hidden="true" />
                </span>
              </span>
            ) : (
              ""
            )}
            {!telnyxCallEnded && (
              <span className="floating-info-sub-detail">
                {currentCallData.phone_number.national_format || currentCallData.phone_number.phone_number}
              </span>
            )}
          </a>
        </div>
      </div>
      {canLog && !telnyxCallEnded ? (
        <a onClick={() => setTab("disposition")} className="floating-info-link">
          Disposition
        </a>
      ) : (
        ""
      )}
    </div>
  );
};

CallerInfo.propTypes = {
  log: PropTypes.func.isRequired,
  extendAcw: PropTypes.string.isRequired,
  currentTab: PropTypes.string.isRequired,
  setExtendAcw: PropTypes.func.isRequired,
  setCurrentTab: PropTypes.func.isRequired,
  telnyxCallEnded: PropTypes.bool.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  currentCallData: PropTypes.instanceOf(Object).isRequired
};

export default CallerInfo;
