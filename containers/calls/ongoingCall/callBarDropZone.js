import PropTypes from "prop-types";
import { useDrop } from "react-dnd";
import { useState, useCallback } from "react";

const defaultPosition = { top: 5, left: 70 };

const CallBarDropZone = ({ children }) => {
  const [position, setPosition] = useState(defaultPosition);

  const moveBar = useCallback(
    (_, newPosition) => {
      setPosition(newPosition);
    },
    [setPosition]
  );

  const resetPosition = () => {
    setPosition(defaultPosition);
  };

  const [, drop] = useDrop(
    () => ({
      accept: "box",
      drop: (item, monitor) => {
        let top = (item.position.top / 100.0) * window.innerHeight;
        let left = (item.position.left / 100.0) * window.innerWidth;
        const delta = monitor.getDifferenceFromInitialOffset();
        top = Math.round(top + delta.y);
        left = Math.round(left + delta.x);
        top = (top / window.innerHeight) * 100.0;
        left = (left / window.innerWidth) * 100.0;
        moveBar("current-call-data", { top, left });
        return undefined;
      }
    }),
    [moveBar]
  );

  return (
    <div ref={drop}>{children({ position, setPosition, resetPosition })}</div>
  );
};

CallBarDropZone.propTypes = {
  children: PropTypes.instanceOf(Object).isRequired
};

export default CallBarDropZone;
