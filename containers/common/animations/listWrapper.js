import PropTypes from "prop-types";
import { v4 as uuidv4 } from "uuid";
import { useRef } from "react";
import { motion } from "framer-motion";

import { opacityAnimationProps } from "../../../lib/animations";

const ListWrapper = ({
  getRowKey,
  renderRow,
  resources,
  rowElement,
  getRowProps
}) => {
  const Wrapper = motion[rowElement];
  const animationKey = useRef(uuidv4());

  return (
    <>
      {resources.map((resource, idx) => {
        return (
          <Wrapper
            {...opacityAnimationProps}
            {...getRowProps(resource)}
            transition={{
              duration: idx ? idx / 10 : 0,
              ...opacityAnimationProps.transition
            }}
            key={getRowKey?.(resource) || `${animationKey.current}-${idx}`}
          >
            {renderRow(resource)}
          </Wrapper>
        );
      })}
    </>
  );
};

ListWrapper.defaultProps = {
  rowElement: "div",
  getRowKey: undefined,
  getRowProps: () => ({})
};

ListWrapper.propTypes = {
  getRowKey: PropTypes.func,
  getRowProps: PropTypes.func,
  rowElement: PropTypes.string,
  renderRow: PropTypes.func.isRequired,
  resources: PropTypes.instanceOf(Array).isRequired
};

export default ListWrapper;
