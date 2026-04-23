import PropTypes from "prop-types";
import { v4 as uuidv4 } from "uuid";
import { useRef } from "react";
import { motion } from "framer-motion";

import { collapsibleAnimationProps } from "../../../lib/animations";

const CollapsibleWrapper = ({ children, wrapperClassName, uuid, element }) => {
  const animationKey = useRef(uuid || uuidv4());

  const Wrapper = motion[element];

  return (
    <Wrapper
      {...collapsibleAnimationProps}
      key={animationKey.current}
      className={wrapperClassName}
    >
      {children}
    </Wrapper>
  );
};

CollapsibleWrapper.defaultProps = {
  element: "div",
  uuid: undefined,
  wrapperClassName: ""
};

CollapsibleWrapper.propTypes = {
  uuid: PropTypes.string,
  element: PropTypes.string,
  wrapperClassName: PropTypes.string,
  children: PropTypes.node.isRequired
};

export default CollapsibleWrapper;
