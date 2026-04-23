import PropTypes from "prop-types";
import { useRef, useState, useEffect } from "react";

import Table from "./table";
import { checkMemberCan } from "../common/can/member";
import makeGetReversedIds from "../../selectors/reversedIds";
import LocalSlideOut from "../../components/slideOut/localSlideOut";
import { READ_INVOICES } from "../../config/ability/constants";

const VIEW_ACTIONS = [READ_INVOICES];
const EXTRA_CLASSES = ["profile-details"];

const Invoices = ({ auth, online, organizationStat }) => {
  const invoiceIds = useRef([]);
  const getReversedIds = useRef(makeGetReversedIds());

  const [indexData, setIndexData] = useState({});
  const [slideoutData, setSlideoutData] = useState();

  const canViewInvoices = checkMemberCan({ auth, actions: VIEW_ACTIONS });

  useEffect(() => {
    if (!canViewInvoices && slideoutData) setSlideoutData(undefined);
  }, [canViewInvoices, slideoutData]);

  return (
    <>
      <LocalSlideOut
        extraClasses={EXTRA_CLASSES}
        open={!!slideoutData && canViewInvoices}
      >
        {slideoutData}
      </LocalSlideOut>
      <Table
        auth={auth}
        online={online}
        indexData={indexData}
        invoiceIds={invoiceIds.current}
        hasSlideoutData={!!slideoutData}
        setSlideoutData={setSlideoutData}
        canViewInvoices={canViewInvoices}
        organizationStat={organizationStat}
        setIndexData={(data) => {
          invoiceIds.current = getReversedIds.current(data.invoice);
          setIndexData(data);
        }}
      />
    </>
  );
};

Invoices.propTypes = {
  online: PropTypes.bool.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  organizationStat: PropTypes.instanceOf(Object).isRequired
};

export default Invoices;
