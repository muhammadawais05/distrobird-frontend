import PropTypes from "prop-types";
import { Fragment } from "react";

import Image from "../../../../components/image";
import rightImage from "../../../../public/images/right.png";

const MergeContactProgress = ({ stages, currentStage }) => (
  <section className="form-section-nav">
    {stages.map((stage, index) => (
      <Fragment key={stage.label}>
        <div className="section-title-group">
          <div className={`checkmark${index < currentStage ? " done" : ""}`}>
            <i className="fas fa-check fa-sm" />
          </div>
          <div className={index === currentStage ? "active" : ""}>{stage.label}</div>
        </div>
        {index < stages.length - 1 ? (
          <div className="seperator-wrapper">
            <Image width={12} alt="nav seperator icon" className="seperator active" src={rightImage} />
          </div>
        ) : (
          ""
        )}
      </Fragment>
    ))}
  </section>
);

MergeContactProgress.propTypes = {
  currentStage: PropTypes.number.isRequired,
  stages: PropTypes.instanceOf(Array).isRequired
};

export default MergeContactProgress;
