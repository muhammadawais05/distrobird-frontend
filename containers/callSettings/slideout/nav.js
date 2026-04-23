import PropTypes from "prop-types";
import { Fragment } from "react";

import Image from "../../../components/image";
import rightImage from "../../../public/images/right.png";

const Nav = ({ currentTabIndex, tabs }) => {
  return tabs.length > 1 ? (
    <section className="form-section-nav">
      {tabs.map((tab, index) => (
        <Fragment key={tab}>
          <div className="section-title-group">
            {index === tabs.length - 1 && tabs[tabs.length - 1] === "Alerts & SLA" ? (
              <div className="tagged">Coming soon</div>
            ) : (
              <div className={`checkmark${index < currentTabIndex ? " done" : ""}`}>
                <i className="fas fa-check fa-sm" />
              </div>
            )}
            <div className={`${index === currentTabIndex ? "active" : ""}${index === tabs.length - 1 ? "faded" : ""}`}>
              {tab}
            </div>
          </div>
          {index < tabs.length - 1 ? (
            <div className="seperator-wrapper">
              <Image width={12} alt="nav seperator icon" className="seperator active" src={rightImage} />
            </div>
          ) : (
            ""
          )}
        </Fragment>
      ))}
    </section>
  ) : null;
};

Nav.propTypes = {
  currentTabIndex: PropTypes.number.isRequired,
  tabs: PropTypes.arrayOf(PropTypes.string).isRequired
};

export default Nav;
