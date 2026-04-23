import PropTypes from "prop-types";
import { useContext, createContext, useReducer } from "react";

const EMPTY_OBJECT = {};

const SiteVisitStateContext = createContext();
const SiteVisitDispatchContext = createContext();

const siteVisitReducer = (state, action) => {
  switch (action.type) {
    case "REFRESH_LIVE": {
      const { refreshCounter } = state;
      return { ...state, refreshCounter: (refreshCounter || 0) + 1 };
    }
    case "CONTINUE_FEED": {
      const { refreshCounter } = state;
      return {
        ...state,
        isFeedPaused: false,
        refreshCounter: (refreshCounter || 0) + 1
      };
    }
    case "PAUSE_FEED": {
      return { ...state, isFeedPaused: true };
    }
    default:
      return state;
  }
};

const useSiteVisitStateContext = () => {
  const context = useContext(SiteVisitStateContext);
  if (!context)
    throw new Error(
      "useSiteVisitStateContext must be used within siteVisitStateProvider!"
    );
  return context;
};

const useSiteVisitDispatchContext = () => {
  const context = useContext(SiteVisitDispatchContext);
  if (!context)
    throw new Error(
      "useSiteVisitDispatchContext must be used within siteVisitDispatchProvider!"
    );
  return context;
};

const SiteVisitProvider = ({ children }) => {
  const [siteVisitState, siteVisitDispatch] = useReducer(
    siteVisitReducer,
    EMPTY_OBJECT
  );

  return (
    <SiteVisitDispatchContext.Provider value={siteVisitDispatch}>
      <SiteVisitStateContext.Provider value={siteVisitState}>
        {children}
      </SiteVisitStateContext.Provider>
    </SiteVisitDispatchContext.Provider>
  );
};

SiteVisitProvider.propTypes = {
  children: PropTypes.node.isRequired
};

export default SiteVisitProvider;
export { useSiteVisitStateContext, useSiteVisitDispatchContext };
