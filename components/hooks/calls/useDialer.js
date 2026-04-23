import { useCallback } from "react";
import { useDispatch, useSelector } from "react-redux";

import openDialer from "../../../actions/calls/openDialer";
import closeDialer from "../../../actions/calls/closeDialer";

const useDialer = () => {
  const dispatch = useDispatch();
  const openDropdownDialer = useSelector((state) => state.dialer.open);

  const triggerOpenDialer = useCallback(
    (dialerData) => {
      dispatch(openDialer(dialerData));
    },
    [dispatch]
  );

  const triggerCloseDialer = useCallback(() => {
    dispatch(closeDialer());
  }, [dispatch]);

  const toggleDialer = useCallback(() => {
    if (openDropdownDialer) {
      triggerCloseDialer();
    } else {
      triggerOpenDialer();
    }
  }, [triggerCloseDialer, triggerOpenDialer, openDropdownDialer]);

  return {
    toggleDialer,
    triggerOpenDialer,
    openDropdownDialer,
    triggerCloseDialer
  };
};

export default useDialer;
