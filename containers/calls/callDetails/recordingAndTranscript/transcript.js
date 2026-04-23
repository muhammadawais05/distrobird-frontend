import Proptypes from "prop-types";
import { formatTableDuration } from "../../../../lib/dateUtil";

const Transcript = ({ person, conference, conferenceInteraction }) => (
  <div className="recording-transcripts-wrapper">
    {conference.attributes.transcript.map((speaker) => (
      <div
        key={speaker.ts}
        className={`transcript-bubble ${
          speaker.channel === 1 ? "agent-side" : "customer-side"
        }`}
      >
        <p className="transcript-text">{speaker.speech}</p>
        <div className="transcript-speakername-time">
          <div className="transcript-name">
            {speaker.channel === 1
              ? person.attributes.full_name ||
                conferenceInteraction.attributes.channel_name
              : "Rep"}
          </div>
          &nbsp; • &nbsp;
          <div className="transcript-time">
            {formatTableDuration(Math.floor(speaker.ts))}
          </div>
        </div>
      </div>
    ))}
  </div>
);

Transcript.propTypes = {
  person: Proptypes.instanceOf(Object).isRequired,
  conference: Proptypes.instanceOf(Object).isRequired,
  conferenceInteraction: Proptypes.instanceOf(Object).isRequired
};

export default Transcript;
