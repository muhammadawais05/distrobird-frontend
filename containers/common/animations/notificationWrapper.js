import PropTypes from "prop-types";
import { v4 as uuidv4 } from "uuid";
import { useRef } from "react";
import { motion } from "framer-motion";

import { rightNotificationAnimationProps } from "../../../lib/animations";

const NotificationWrapper = ({ children, wrapperClassName, id, element }) => {
  const animationKey = useRef(`${id}-${Date.now()}` || uuidv4());

  const Wrapper = motion[element];

  return (
    <Wrapper
      {...rightNotificationAnimationProps}
      key={animationKey.current}
      className={wrapperClassName}
    >
      {children}
    </Wrapper>
  );
};

NotificationWrapper.defaultProps = {
  id: undefined,
  element: "div",
  wrapperClassName: ""
};

NotificationWrapper.propTypes = {
  id: PropTypes.string,
  element: PropTypes.string,
  wrapperClassName: PropTypes.string,
  children: PropTypes.node.isRequired
};

export default NotificationWrapper;
