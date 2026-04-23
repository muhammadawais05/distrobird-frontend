import { Fragment } from "react";
import PropTypes from "prop-types";

import Image from "../../../components/image";
import rightImage from "../../../public/images/right.png";

const CreateInvoiceNav = ({ currentTab }) => {
  const titles = ["Basic Details", "Delivery Options", "Reminders", "Confirmations"];

  return (
    <section className="form-section-nav">
      {titles.map((title, idx) => (
        <Fragment key={title}>
          <div className="section-title-group">
            <div className={currentTab > idx ? "checkmark done" : "checkmark"}>
              <i className="fas fa-check fa-sm" />
            </div>
            <div className="active">{title}</div>
          </div>
          {idx < titles.length - 1 ? (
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
};

CreateInvoiceNav.propTypes = {
  currentTab: PropTypes.number.isRequired
};

export default CreateInvoiceNav;
