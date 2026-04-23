import { Fragment } from "react";
import PropTypes from "prop-types";

import Image from "../../../../../components/image";
import rightImage from "../../../../../public/images/right.png";

const Nav = ({ currentTabIndex, tabs }) => {
  return (
    <section className="form-section-nav">
      {tabs.map((tab, index) => (
        <Fragment key={tab}>
          <div className="section-title-group">
            <div className="checkmark">
              <i className="fas fa-check fa-sm" />
            </div>
            <div className={`${index === currentTabIndex ? "active" : ""}`}>{tab}</div>
          </div>
          {index < tabs.length - 1 && (
            <div className="seperator-wrapper">
              <Image width={12} alt="nav seperator icon" className="seperator active" src={rightImage} />
            </div>
          )}
        </Fragment>
      ))}
    </section>
  );
};

Nav.propTypes = {
  currentTabIndex: PropTypes.number.isRequired,
  tabs: PropTypes.arrayOf(PropTypes.string).isRequired
};

export default Nav;
