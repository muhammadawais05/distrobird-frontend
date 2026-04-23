import { useCallback } from "react";
import { useDispatch, useSelector } from "react-redux";

import { orgBalanceToUsd } from "../../lib/number";
import toggleAddCreditModal from "../../actions/organizations/toggleAddCreditModal";

const useOrgBalance = () => {
  const dispatch = useDispatch();
  const balance = useSelector(({ balance }) => balance);

  const showAddCreditModal = balance.add_credit;
  const orgBalance = orgBalanceToUsd(balance.balance);

  const hasCredit = orgBalance > 0;

  const toggleAddCredit = useCallback(
    (ignorebalance) => {
      if (ignorebalance || showAddCreditModal) {
        dispatch(toggleAddCreditModal());
      } else if (!hasCredit) {
        dispatch(toggleAddCreditModal());
      }
    },
    [dispatch, hasCredit, showAddCreditModal]
  );

  return { hasCredit, toggleAddCredit, orgBalance, showAddCreditModal };
};

export default useOrgBalance;
