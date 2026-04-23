import PropTypes from "prop-types";

import Transcript from "./transcript";
import RecordPlayer from "./recordPlayer";
import Image from "../../../../components/image";
import SuspenseComponent from "../../../../components/suspense";
import butNumbersEmptyImage from "../../../../public/images/buy-numbers-empty.png";
import TranscriptSkeleton from "../../../../components/skeletons/conferences/transcript";
import RecordPlayerSkeleton from "../../../../components/skeletons/conferences/recordPlayer";

const RecordingsAndTranscript = ({ auth, person, conference, canTranscribeConference, conferenceInteraction }) => {
  return (
    <div className="slideout-content-wrapper recordings is-active">
      <SuspenseComponent
        hasData
        auth={auth}
        data={conference}
        skeleton={() => (
          <>
            <RecordPlayerSkeleton />
            <TranscriptSkeleton />
          </>
        )}
        component={() => (
          <>
            {conference?.attributes.recording_url ? (
              <>
                <RecordPlayer conference={conference} />
                {conference?.attributes.transcript && canTranscribeConference ? (
                  <Transcript person={person} conference={conference} conferenceInteraction={conferenceInteraction} />
                ) : conference.attributes.transcript ? (
                  <TranscriptSkeleton />
                ) : (
                  <div className="record-transcripts-empty">
                    <Image src={butNumbersEmptyImage} alt="" />
                    <br />
                    <p>No transcript for this call</p>
                  </div>
                )}
              </>
            ) : (
              <div className="record-transcripts-empty">
                <Image src={butNumbersEmptyImage} alt="" />
                <br />
                <p>No recording or transcript for this call</p>
              </div>
            )}
          </>
        )}
      />
    </div>
  );
};

RecordingsAndTranscript.defaultProps = {
  conference: undefined
};

RecordingsAndTranscript.propTypes = {
  conference: PropTypes.instanceOf(Object),
  auth: PropTypes.instanceOf(Object).isRequired,
  person: PropTypes.instanceOf(Object).isRequired,
  canTranscribeConference: PropTypes.bool.isRequired,
  conferenceInteraction: PropTypes.instanceOf(Object).isRequired
};

export default RecordingsAndTranscript;
