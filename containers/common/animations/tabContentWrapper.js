import PropTypes from "prop-types";
import { v4 as uuidv4 } from "uuid";
import { useRef } from "react";
import { motion } from "framer-motion";

const tabContentVariant = {
  active: {
    opacity: 1,
    height: "auto",
    display: "grid",
    overflow: "unset"
  },
  inactive: {
    height: 0,
    display: "none",
    opacity: 0,
    overflow: "hidden"
  }
};

const TabContentWrapper = ({
  key,
  active,
  element,
  children,
  wrapperClassName
}) => {
  const animationKey = useRef(key || uuidv4());

  const Wrapper = motion[element];

  return (
    <Wrapper
      initial="inactive"
      key={animationKey.current}
      variants={tabContentVariant}
      className={wrapperClassName}
      animate={active ? "active" : "inactive"}
    >
      {children}
    </Wrapper>
  );
};

TabContentWrapper.defaultProps = {
  key: undefined,
  element: "div",
  wrapperClassName: ""
};

TabContentWrapper.propTypes = {
  key: PropTypes.string,
  element: PropTypes.string,
  active: PropTypes.bool.isRequired,
  wrapperClassName: PropTypes.string,
  children: PropTypes.node.isRequired
};

export default TabContentWrapper;
