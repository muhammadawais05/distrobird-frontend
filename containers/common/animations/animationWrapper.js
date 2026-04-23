import PropTypes from "prop-types";
import { AnimatePresence } from "framer-motion";

const AnimationWrapper = ({ children }) => {
  return <AnimatePresence>{children}</AnimatePresence>;
};

AnimationWrapper.defaultProps = {
  children: <></>
};

AnimationWrapper.propTypes = {
  children: PropTypes.node
};

export default AnimationWrapper;
