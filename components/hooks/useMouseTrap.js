import { useEffect } from "react";
import Mousetrap from "mousetrap";
import PropTypes from "prop-types";

const useMouseTrap = ({ trigger, callback }) => {
  useEffect(() => {
    Mousetrap.unbind(trigger);
    Mousetrap.bind(trigger, () => {
      callback();
      return false;
    });
    return () => Mousetrap.unbind(trigger);
  }, [callback, trigger]);

  return null;
};

useMouseTrap.propTypes = {
  callback: PropTypes.func.isRequired,
  trigger: PropTypes.instanceOf(Array).isRequired
};

export default useMouseTrap;
