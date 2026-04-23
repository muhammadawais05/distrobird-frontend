import PropTypes from "prop-types";
import { useContext, createContext, useReducer } from "react";

const EMPTY_OBJECT = {};

const EmailDisplayStateContext = createContext();
const EmailDisplayDispatchContext = createContext();

const emailDisplayReducer = (state, action) => {
  switch (action.type) {
    default:
      return { ...state, ...action.payload };
  }
};

const useEmailDisplayStateContext = (id) => {
  const context = useContext(EmailDisplayStateContext);
  if (!context)
    throw new Error(
      "useEmailDisplayStateContext must be used within EmailDisplayStateProvider!"
    );
  return context[id] === undefined || context[id];
};

const useEmailDisplayDispatchContext = () => {
  const context = useContext(EmailDisplayDispatchContext);
  if (!context)
    throw new Error(
      "useEmailDisplayDispatchContext must be used within EmailDisplayDispatchProvider!"
    );
  return context;
};

const EmailDisplayProvider = ({ children }) => {
  const [emailDisplayState, emailDisplayDispatch] = useReducer(
    emailDisplayReducer,
    EMPTY_OBJECT
  );

  return (
    <EmailDisplayDispatchContext.Provider value={emailDisplayDispatch}>
      <EmailDisplayStateContext.Provider value={emailDisplayState}>
        {children}
      </EmailDisplayStateContext.Provider>
    </EmailDisplayDispatchContext.Provider>
  );
};

EmailDisplayProvider.propTypes = {
  children: PropTypes.node.isRequired
};

export default EmailDisplayProvider;
export { useEmailDisplayStateContext, useEmailDisplayDispatchContext };
