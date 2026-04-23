import PropTypes from "prop-types";
import { useContext, createContext, useReducer } from "react";

const EMPTY_OBJECT = {};

const SegmentsDispatchContext = createContext();

const segmentsReducer = (state, action) => {
  switch (action.type) {
    case "ADD": {
      const { onAdd } = state;
      onAdd(action.payload);
      return state;
    }
    case "UPDATE": {
      const { onAdd } = state;
      onAdd(action.payload, false, true);
      return state;
    }
    case "REMOVE": {
      const { onDelete } = state;
      onDelete(action.payload);
      return state;
    }
    case "SET_CALLBACKS": {
      return { ...action.payload };
    }
    default:
      return state;
  }
};

const useSegmentsDispatchContext = () => {
  const context = useContext(SegmentsDispatchContext);
  if (!context) throw new Error("useSegmentsDispatchContext must be used within SegmentsDispatchContext!");
  return context;
};

const SegmentsProvider = ({ children }) => {
  const [_, segmentsDispatch] = useReducer(segmentsReducer, EMPTY_OBJECT);

  return <SegmentsDispatchContext.Provider value={segmentsDispatch}>{children}</SegmentsDispatchContext.Provider>;
};

SegmentsProvider.propTypes = {
  children: PropTypes.node.isRequired
};

export default SegmentsProvider;
export { useSegmentsDispatchContext };
