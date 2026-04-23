import PropTypes from "prop-types";
import { useRef, useState, useEffect } from "react";

import List from "./list";
import { checkMemberCan } from "../../common/can/member";
import makeGetReversedIds from "../../../selectors/reversedIds";
import LocalSlideOut from "../../../components/slideOut/localSlideOut";
import { READ_TRANSACTIONS } from "../../../config/ability/constants";

const VIEW_ACTIONS = [READ_TRANSACTIONS];
const EXTRA_CLASSES = ["profile-details"];

const PreauthorizedCharges = ({ auth, online, organizationStat }) => {
  const transactionIds = useRef([]);
  const getReversedIds = useRef(makeGetReversedIds());

  const [indexData, setIndexData] = useState({});
  const [slideoutData, setSlideoutData] = useState();

  const canViewTransactions = checkMemberCan({ auth, actions: VIEW_ACTIONS });

  useEffect(() => {
    if (!canViewTransactions && slideoutData) setSlideoutData(undefined);
  }, [canViewTransactions, slideoutData]);

  return (
    <>
      <LocalSlideOut
        extraClasses={EXTRA_CLASSES}
        open={!!slideoutData && canViewTransactions}
      >
        {slideoutData}
      </LocalSlideOut>
      <List
        auth={auth}
        online={online}
        indexData={indexData}
        hasSlideoutData={!!slideoutData}
        setSlideoutData={setSlideoutData}
        organizationStat={organizationStat}
        transactionIds={transactionIds.current}
        canViewTransactions={canViewTransactions}
        setIndexData={(data) => {
          transactionIds.current = getReversedIds.current(data.transaction);
          setIndexData(data);
        }}
      />
    </>
  );
};

PreauthorizedCharges.propTypes = {
  online: PropTypes.bool.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  organizationStat: PropTypes.instanceOf(Object).isRequired
};

export default PreauthorizedCharges;
