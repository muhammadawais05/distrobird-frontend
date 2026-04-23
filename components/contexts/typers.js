import PropTypes from "prop-types";
import { useContext, createContext, useReducer } from "react";

import { omitObjectKey } from "../../lib/object";

const EMPTY_OBJECT = {};

const TypersStateContext = createContext();
const TypersDispatchContext = createContext();

const typersReducer = (state, action) => {
  switch (action.type) {
    case "ADD": {
      const { contactEventId, memberId, firstName } = action.payload;
      if (!contactEventId) return state;

      const contactEventData = {
        ...(state[contactEventId] || {}),
        [memberId]: firstName
      };
      return { ...state, [contactEventId]: contactEventData };
    }
    case "REMOVE": {
      if (!action.payload.length) return state;

      // NOTE: 1. group by contactEventId
      const newPayload = action.payload.reduce((obj, { contactEventId, memberId }) => {
        if (!obj[contactEventId]) obj[contactEventId] = [];
        obj[contactEventId].push(memberId);
        return obj;
      }, {});

      const newContactEventData = {};

      // NOTE: 2. delete members
      Object.entries(newPayload).forEach(([contactEventId, memberIds]) => {
        if (state[contactEventId])
          newContactEventData[contactEventId] = omitObjectKey(state[contactEventId], memberIds);
      });

      // NOTE: 3. if no change occurred, return early
      if (!Object.keys(newContactEventData).length) return state;

      // NOTE: 4. delete contact event if it's empty
      return Object.entries(state).reduce((obj, [contactEventId, contactEventData]) => {
        if (newContactEventData[contactEventId]) {
          // NOTE: it is possible for all members in a contactEventData to have been deleted above
          if (Object.keys(newContactEventData[contactEventId]).length)
            obj[contactEventId] = newContactEventData[contactEventId];
        } else {
          obj[contactEventId] = contactEventData;
        }
        return obj;
      }, {});
    }
    default:
      return state;
  }
};

const useTypersStateContext = (id) => {
  const context = useContext(TypersStateContext);
  if (!context) throw new Error("useTypersStateContext must be used within TypersStateContext!");
  return context[id];
};

const useTypersDispatchContext = () => {
  const context = useContext(TypersDispatchContext);
  if (!context) throw new Error("useTypersDispatchContext must be used within TypersDispatchContext!");
  return context;
};

const TypersProvider = ({ children }) => {
  const [typersState, typersDispatch] = useReducer(typersReducer, EMPTY_OBJECT);

  return (
    <TypersDispatchContext.Provider value={typersDispatch}>
      <TypersStateContext.Provider value={typersState}>{children}</TypersStateContext.Provider>
    </TypersDispatchContext.Provider>
  );
};

TypersProvider.propTypes = {
  children: PropTypes.node.isRequired
};

export default TypersProvider;
export { useTypersStateContext, useTypersDispatchContext };
