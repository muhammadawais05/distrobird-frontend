import PropTypes from "prop-types";
import { connect } from "react-redux";
import { useMemo, useState, useCallback } from "react";

import CallLog from "./callLog";
import getPath from "../../../config/url";
import Image from "../../../components/image";
import { checkMemberCan } from "../../common/can/member";
import { useWithSWR } from "../../../components/swr/withSWR";
import SuspenseComponent from "../../../components/suspense";
import RecordingsAndTranscript from "./recordingAndTranscript";
import { DISABLE_ALL_REVALIDATION } from "../../../config/swr";
import showConference from "../../../actions/conferences/showConference";
import { TRANSCRIBE_CONFERENCE } from "../../../config/ability/constants";
import { formatTableDate, formatTableDuration } from "../../../lib/dateUtil";
import CallLogSkeleton from "../../../components/skeletons/conferences/callLog";
import icons8BuyUpgradeImage from "../../../public/images/icons8-buy-upgrade.svg";
import FeatureUpgradeTrigger1 from "../../../components/payment/featureUpgradeTrigger1";

const transcribeActions = [TRANSCRIBE_CONFERENCE];

const CallDetails = ({
  auth,
  call,
  online,
  mutate,
  person,
  conference,
  closeSlideout,
  showConference,
  conferenceInteraction
}) => {
  const [currentTab, setCurrentTab] = useState(0);

  const canTranscribeConference = checkMemberCan({
    auth,
    actions: transcribeActions
  });

  const renderUpgradeTrigger = useCallback(
    () => (
      <div className="upgrade-container">
        <Image src={icons8BuyUpgradeImage} alt="" />
        <FeatureUpgradeTrigger1
          permissionValue
          productKey="voice"
          tooltipClassName="right"
          featureKey="call_transcriptions"
          title="Upgrade to view call transcription"
          permissionKey="call_transcriptions_allowed"
        />
      </div>
    ),
    []
  );

  const titles = useMemo(() => {
    const arr = ["Recording & Transcript"];
    if (conference.attributes.direction === "inbound" && !conference.attributes.answered) {
      return arr;
    }
    arr.push("Call Disposition");
    return arr;
  }, [conference.attributes.answered, conference.attributes.direction]);

  const baseUrl = useMemo(() => {
    if (!auth.organization?.id) return "";

    return getPath("conferencePath", {
      organization_id: auth.organization.id,
      id: conference.id
    }).as;
  }, [auth.organization?.id, conference.id]);

  const { data, mutateData } = useWithSWR({
    auth,
    online,
    baseUrl,
    fetcher: showConference,
    config: DISABLE_ALL_REVALIDATION
  });

  const afterSave = useCallback(
    (res) => {
      mutateData(res);
      res.conference[conference.id].attributes = {
        ...conference.attributes,
        ...res.conference[conference.id].attributes
      };
      mutate(res);
    },
    [conference.attributes, conference.id, mutate, mutateData]
  );

  const renderCallLog = useCallback(
    () => (
      <CallLog
        auth={auth}
        online={online}
        afterSave={afterSave}
        mutateData={mutateData}
        conference={data?.conference?.[conference.id]}
        callPurposes={Object.values(data?.call_purpose || {})}
        callCampaign={Object.values(data?.call_campaign || {})[0]}
        callDisposition={Object.values(data?.call_disposition || {})[0]}
        campaignAudience={Object.values(data?.campaign_audience || {})[0]}
      />
    ),
    [
      auth,
      online,
      afterSave,
      mutateData,
      conference.id,
      data?.conference,
      data?.call_purpose,
      data?.call_campaign,
      data?.call_disposition,
      data?.campaign_audience
    ]
  );

  return (
    <>
      <div className="profile-details-header">
        <div className="header-info">
          <p className="call-organizer">
            {person.attributes.full_name || conferenceInteraction.attributes.channel_name}
          </p>
          <p className="call-info">
            <span className="call-duration">
              {conference.attributes.status === "is_completed" ? formatTableDuration(call.attributes.duration) : "Live"}
            </span>{" "}
            • <span className="call-date">{formatTableDate(conference.attributes.created_at)}</span>
          </p>
        </div>
        <div className="header-actions">
          <div className="close-button" onClick={closeSlideout} />
        </div>
      </div>
      {titles.length > 1 && (
        <div className="slideout-nav">
          <div className="tabs">
            <ul>
              {titles.map((title, idx) => (
                <li key={title} className={currentTab === idx ? "is-active" : ""}>
                  <a
                    onClick={() => setCurrentTab(idx)}
                    className={!idx && !canTranscribeConference ? "upgrade-dropdown" : ""}
                  >
                    {title}
                    {!idx && !canTranscribeConference ? renderUpgradeTrigger() : null}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
      <section className="slideout-body for-calls">
        {currentTab === 0 && (
          <RecordingsAndTranscript
            auth={auth}
            person={person}
            conferenceInteraction={conferenceInteraction}
            conference={data?.conference?.[conference.id]}
            canTranscribeConference={canTranscribeConference}
          />
        )}
        {currentTab === 1 && (
          <SuspenseComponent
            hasData
            auth={auth}
            data={data?.conference}
            component={renderCallLog}
            skeleton={CallLogSkeleton}
          />
        )}
      </section>
    </>
  );
};

CallDetails.propTypes = {
  online: PropTypes.bool.isRequired,
  mutate: PropTypes.func.isRequired,
  closeSlideout: PropTypes.func.isRequired,
  showConference: PropTypes.func.isRequired,
  call: PropTypes.instanceOf(Object).isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  person: PropTypes.instanceOf(Object).isRequired,
  conference: PropTypes.instanceOf(Object).isRequired,
  conferenceInteraction: PropTypes.instanceOf(Object).isRequired
};

export default connect(null, { showConference })(CallDetails);
