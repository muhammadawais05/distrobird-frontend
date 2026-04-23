import PropTypes from "prop-types";
import { useContext, createContext, useReducer } from "react";

const EMPTY_OBJECT = {};

const GroupsDispatchContext = createContext();

const groupsReducer = (state, action) => {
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

const useGroupsDispatchContext = () => {
  const context = useContext(GroupsDispatchContext);
  if (!context) throw new Error("useGroupsDispatchContext must be used within GroupsDispatchContext!");
  return context;
};

const GroupsProvider = ({ children }) => {
  const [_, groupsDispatch] = useReducer(groupsReducer, EMPTY_OBJECT);

  return <GroupsDispatchContext.Provider value={groupsDispatch}>{children}</GroupsDispatchContext.Provider>;
};

GroupsProvider.propTypes = {
  children: PropTypes.node.isRequired
};

export default GroupsProvider;
export { useGroupsDispatchContext };
