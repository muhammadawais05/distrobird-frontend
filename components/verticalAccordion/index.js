import PropTypes from "prop-types";
import { useState } from "react";

const VerticalAccordionHeader = ({
  title,
  isOpened,
  removeAccordion,
  toggleOpenStatus
}) => (
  <div className="block-accordion-head" onClick={toggleOpenStatus}>
    <p>
      <b>{title}</b>
      <i className={`fas fa-chevron-${isOpened ? "down" : "right"}`} />
    </p>
    {removeAccordion && removeAccordion()}
  </div>
);

VerticalAccordionHeader.defaultProps = { removeAccordion: undefined };

VerticalAccordionHeader.propTypes = {
  removeAccordion: PropTypes.func,
  title: PropTypes.string.isRequired,
  isOpened: PropTypes.bool.isRequired,
  toggleOpenStatus: PropTypes.func.isRequired
};

const VerticalAccordion = ({ title, removeAccordion, opened, children }) => {
  const [isOpened, setIsOpened] = useState(opened);

  const toggleOpenStatus = () => setIsOpened((state) => !state);

  const childrenStyle = () => (isOpened ? {} : { display: "hidden" });

  return (
    <div className={`block-accordion-wrapper ${isOpened ? "is-opened" : ""}`}>
      <VerticalAccordionHeader
        title={title}
        isOpened={isOpened}
        removeAccordion={removeAccordion}
        toggleOpenStatus={toggleOpenStatus}
      />

      <span style={childrenStyle()}>{children}</span>
    </div>
  );
};

VerticalAccordion.defaultProps = {
  opened: false,
  removeAccordion: undefined
};

VerticalAccordion.propTypes = {
  opened: PropTypes.bool,
  removeAccordion: PropTypes.func,
  title: PropTypes.string.isRequired,
  children: PropTypes.instanceOf(Object).isRequired
};

export default VerticalAccordion;
