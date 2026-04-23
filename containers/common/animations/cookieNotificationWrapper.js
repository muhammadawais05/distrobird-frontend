import PropTypes from "prop-types";
import { v4 as uuidv4 } from "uuid";
import { useRef } from "react";
import { motion } from "framer-motion";

import { leftNotificationAnimationProps } from "../../../lib/animations";

const CookieNotificationWrapper = ({
  key,
  element,
  children,
  wrapperClassName
}) => {
  const animationKey = useRef(key || uuidv4());

  const Wrapper = motion[element];

  return (
    <Wrapper
      {...leftNotificationAnimationProps}
      key={animationKey.current}
      className={wrapperClassName}
    >
      {children}
    </Wrapper>
  );
};

CookieNotificationWrapper.defaultProps = {
  key: undefined,
  element: "div",
  wrapperClassName: ""
};

CookieNotificationWrapper.propTypes = {
  key: PropTypes.string,
  element: PropTypes.string,
  wrapperClassName: PropTypes.string,
  children: PropTypes.node.isRequired
};

export default CookieNotificationWrapper;
