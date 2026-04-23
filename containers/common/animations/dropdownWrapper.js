import PropTypes from "prop-types";
import { v4 as uuidv4 } from "uuid";
import { useRef } from "react";
import { motion } from "framer-motion";

import { dropdownAnimationProps } from "../../../lib/animations";

const DropdownWrapper = ({ children, wrapperClassName, key, element }) => {
  const animationKey = useRef(key || uuidv4());

  const Wrapper = motion[element];

  return (
    <Wrapper
      {...dropdownAnimationProps}
      key={animationKey.current}
      className={wrapperClassName}
    >
      {children}
    </Wrapper>
  );
};

DropdownWrapper.defaultProps = {
  key: undefined,
  element: "div",
  wrapperClassName: ""
};

DropdownWrapper.propTypes = {
  key: PropTypes.string,
  element: PropTypes.string,
  wrapperClassName: PropTypes.string,
  children: PropTypes.node.isRequired
};

export default DropdownWrapper;
