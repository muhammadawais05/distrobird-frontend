import PropTypes from "prop-types";

import LineSkeleton from "../common/line";

const Transcript = () => {
  return (
    <div className="recording-transcripts-wrapper">
      <div className="transcript-bubble agent-side">
        <p className="transcript-text">
          <LineSkeleton width={290} height={10} />
          <LineSkeleton width={240} height={10} />
          <LineSkeleton width={150} height={10} />
        </p>
        <div className="transcript-speakername-time">
          <div className="transcript-name">
            <LineSkeleton width={70} height={10} />
          </div>
          &nbsp; • &nbsp;
          <div className="transcript-time">
            <LineSkeleton width={30} height={10} />
          </div>
        </div>
      </div>
      <div className="transcript-bubble customer-side">
        <p className="transcript-text">
          <LineSkeleton width={290} height={10} />
          <LineSkeleton width={240} height={10} />
          <LineSkeleton width={150} height={10} />
        </p>
        <div className="transcript-speakername-time">
          <div className="transcript-name">
            <LineSkeleton width={70} height={10} />
          </div>
          &nbsp; • &nbsp;
          <div className="transcript-time">
            <LineSkeleton width={30} height={10} />
          </div>
        </div>
      </div>
      <div className="transcript-bubble agent-side">
        <p className="transcript-text">
          <LineSkeleton width={290} height={10} />
          <LineSkeleton width={240} height={10} />
          <LineSkeleton width={150} height={10} />
        </p>
        <div className="transcript-speakername-time">
          <div className="transcript-name">
            <LineSkeleton width={70} height={10} />
          </div>
          &nbsp; • &nbsp;
          <div className="transcript-time">
            <LineSkeleton width={30} height={10} />
          </div>
        </div>
      </div>
      <div className="transcript-bubble customer-side">
        <p className="transcript-text">
          <LineSkeleton width={290} height={10} />
          <LineSkeleton width={240} height={10} />
          <LineSkeleton width={150} height={10} />
        </p>
        <div className="transcript-speakername-time">
          <div className="transcript-name">
            <LineSkeleton width={70} height={10} />
          </div>
          &nbsp; • &nbsp;
          <div className="transcript-time">
            <LineSkeleton width={30} height={10} />
          </div>
        </div>
      </div>
      <div className="transcript-bubble agent-side">
        <p className="transcript-text">
          <LineSkeleton width={290} height={10} />
          <LineSkeleton width={240} height={10} />
          <LineSkeleton width={150} height={10} />
        </p>
        <div className="transcript-speakername-time">
          <div className="transcript-name">
            <LineSkeleton width={70} height={10} />
          </div>
          &nbsp; • &nbsp;
          <div className="transcript-time">
            <LineSkeleton width={30} height={10} />
          </div>
        </div>
      </div>
      <div className="transcript-bubble customer-side">
        <p className="transcript-text">
          <LineSkeleton width={290} height={10} />
          <LineSkeleton width={240} height={10} />
          <LineSkeleton width={150} height={10} />
        </p>
        <div className="transcript-speakername-time">
          <div className="transcript-name">
            <LineSkeleton width={70} height={10} />
          </div>
          &nbsp; • &nbsp;
          <div className="transcript-time">
            <LineSkeleton width={30} height={10} />
          </div>
        </div>
      </div>
      <div className="transcript-bubble agent-side">
        <p className="transcript-text">
          <LineSkeleton width={290} height={10} />
          <LineSkeleton width={240} height={10} />
          <LineSkeleton width={150} height={10} />
        </p>
        <div className="transcript-speakername-time">
          <div className="transcript-name">
            <LineSkeleton width={70} height={10} />
          </div>
          &nbsp; • &nbsp;
          <div className="transcript-time">
            <LineSkeleton width={30} height={10} />
          </div>
        </div>
      </div>
      <div className="transcript-bubble customer-side">
        <p className="transcript-text">
          <LineSkeleton width={290} height={10} />
          <LineSkeleton width={240} height={10} />
          <LineSkeleton width={150} height={10} />
        </p>
        <div className="transcript-speakername-time">
          <div className="transcript-name">
            <LineSkeleton width={70} height={10} />
          </div>
          &nbsp; • &nbsp;
          <div className="transcript-time">
            <LineSkeleton width={30} height={10} />
          </div>
        </div>
      </div>
    </div>
  );
};

Transcript.propTypes = {};

export default Transcript;
