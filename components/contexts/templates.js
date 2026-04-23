import PropTypes from "prop-types";
import { useContext, createContext, useReducer } from "react";

const EMPTY_OBJECT = {};

const TemplatesDispatchContext = createContext();

const templatesReducer = (state, action) => {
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

const useTemplatesDispatchContext = () => {
  const context = useContext(TemplatesDispatchContext);
  if (!context) throw new Error("useTemplatesDispatchContext must be used within TemplatesDispatchContext!");
  return context;
};

const TemplatesProvider = ({ children }) => {
  const [_, templatesDispatch] = useReducer(templatesReducer, EMPTY_OBJECT);

  return <TemplatesDispatchContext.Provider value={templatesDispatch}>{children}</TemplatesDispatchContext.Provider>;
};

TemplatesProvider.propTypes = {
  children: PropTypes.node.isRequired
};

export default TemplatesProvider;
export { useTemplatesDispatchContext };
