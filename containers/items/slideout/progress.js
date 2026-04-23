import { Fragment } from "react";
import PropTypes from "prop-types";

import Image from "../../../components/image";
import rightImage from "../../../public/images/right.png";

const CreateItemProgress = ({ titles, currentStage }) => (
  <section className="form-section-nav">
    {titles.map((title, index) => (
      <Fragment key={title}>
        <div className="section-title-group">
          <div className={`checkmark${index < currentStage ? " done" : ""}`}>
            <i className="fas fa-check fa-sm" />
          </div>
          <div className={index === currentStage ? "active" : ""}>{title}</div>
        </div>
        {index < titles.length - 1 ? (
          <div className="seperator-wrapper">
            <Image width={12} className="seperator " src={rightImage} alt="nav seperator icon" />
          </div>
        ) : (
          ""
        )}
      </Fragment>
    ))}
  </section>
);

CreateItemProgress.propTypes = {
  currentStage: PropTypes.number.isRequired,
  titles: PropTypes.instanceOf(Array).isRequired
};

export default CreateItemProgress;
