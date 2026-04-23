import PropTypes from "prop-types";
import { Fragment } from "react";

import Image from "../../../components/image";
import rightImage from "../../../public/images/right.png";

const PaymentFormProgress = ({ titles, currentStage }) => (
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
            <Image width={12} className="seperator " alt="nav seperator icon" src={rightImage} />
          </div>
        ) : (
          ""
        )}
      </Fragment>
    ))}
  </section>
);

PaymentFormProgress.propTypes = {
  currentStage: PropTypes.number.isRequired,
  titles: PropTypes.instanceOf(Array).isRequired
};

export default PaymentFormProgress;
