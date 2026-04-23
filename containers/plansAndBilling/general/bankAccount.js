import PropTypes from "prop-types";
import { connect } from "react-redux";
import { usePlaidLink } from "react-plaid-link";
import { useMemo, useCallback } from "react";

import getPath from "../../../config/url";
import CREDS from "../../../config/creds";
import Image from "../../../components/image";
import { nakedUrl } from "../../../lib/object";
import SuspenseComponent from "../../../components/suspense";
import { plaidEnv } from "../../../lib/resourceUtil/billing";
import { useWithSWR } from "../../../components/swr/withSWR";
import useAppName from "../../../components/hooks/useAppName";
import updatePrompt from "../../../actions/prompt/updatePrompt";
import plusIconImage from "../../../public/images/plus-icon.svg";
import bankCardImage from "../../../public/images/bank-card.svg";
import generalNotification from "../../../lib/notifications/general";
import LineSkeleton from "../../../components/skeletons/common/line";
import { openToastr } from "../../../reducers/toastrBox/toastrBoxReducer";
import getBankAccounts from "../../../actions/bankAccounts/getBankAccounts";
import createBankAccount from "../../../actions/bankAccounts/createBankAccount";
import destroyBankAccount from "../../../actions/bankAccounts/destroyBankAccount";

const BankAccount = ({
  auth,
  online,
  canView,
  canEdit,
  openToastr,
  updatePrompt,
  getBankAccounts,
  createBankAccount,
  destroyBankAccount
}) => {
  const appName = useAppName();

  const canAddBankAccount =
    auth.organization?.attributes?.billing_mode !== "pre_paid" && auth.organization?.attributes.bill_via === "ach";

  const baseUrl = useMemo(() => {
    if (auth.organization?.id) {
      return getPath("getBankAccountsPath", {
        organization_id: auth.organization.id
      }).as;
    }
    return "";
  }, [auth.organization?.id]);

  const fetchOn = () => canView;

  const { data, mutateData, mutateDataResource } = useWithSWR({
    auth,
    online,
    baseUrl,
    fetchOn,
    fetcher: getBankAccounts
  });

  const bankAccount = Object.values(data?.bank_account || {})[0];

  const onSuccess = useCallback(
    (token, metadata) => {
      createBankAccount({ token, metadata })
        .then((res) => {
          mutateData(res);
          openToastr(
            generalNotification({
              resource: "bank-accounts",
              notificationText: "Bank account added successfully"
            })
          );
        })
        .catch(() => {
          // TODO: Handle error here
        });
    },
    [createBankAccount, mutateData, openToastr]
  );

  const plaidConfig = useMemo(
    () => ({
      onSuccess,
      env: plaidEnv(),
      product: ["auth"],
      clientName: `${appName}`,
      publicKey: CREDS[process.env.NEXT_PUBLIC_STAGE].plaid[nakedUrl].public_key
    }),
    [onSuccess]
  );

  const { open, ready, error } = usePlaidLink(plaidConfig);

  const renderBankAccount = () => {
    if (!bankAccount) return null;

    const { attributes } = bankAccount;
    return (
      <div className="billing-flex-item wider row">
        <Image src={bankCardImage} alt="" />
        <div>
          <div className="billing-main-info">
            <span>{attributes.details.account_holder_name}</span>
          </div>
          <div className="billing-main-info">
            <b>{`**** ${attributes.details.last_four}`}</b>
          </div>
          <div className="billing-main-info">
            <span>
              <b>{attributes.details.bank_name}</b>
            </span>
          </div>
        </div>
        <div className="billing-main-footer">
          {canEdit ? (
            <>
              {canAddBankAccount ? (
                <a className="link-blue" onClick={() => canAddBankAccount && ready && open()}>
                  Change
                </a>
              ) : (
                <span />
              )}
            </>
          ) : null}

          {canEdit && (
            <a onClick={triggerBankAccountDelete} className="has-text-danger btn-icon-clickable">
              <i className="fa fa-trash-alt" />
            </a>
          )}
        </div>
      </div>
    );
  };

  const renderBankAccountSkeleton = () => {
    return (
      <div className="billing-flex-item wider row">
        <LineSkeleton width={30} height={25} />
        <div>
          <div className="billing-main-info">
            <span>
              &nbsp; &nbsp;
              <LineSkeleton width={100} height={20} />
            </span>
          </div>
          <div className="billing-main-info">
            &nbsp; &nbsp;
            <b>
              <LineSkeleton width={90} height={20} />
            </b>
          </div>
          <div className="billing-main-info">
            <span>
              &nbsp; &nbsp;
              <b>
                <LineSkeleton width={120} height={20} />
              </b>
            </span>
          </div>
        </div>
        <div className="billing-main-footer">
          {canEdit ? <>{canAddBankAccount ? <LineSkeleton width={30} height={25} /> : <span />}</> : null}

          {canEdit && <LineSkeleton width={30} height={25} />}
        </div>
      </div>
    );
  };

  const renderAddBankAccount = () => {
    if (bankAccount) return undefined;

    return (
      <div className="billing-flex-item placeholder" onClick={() => canAddBankAccount && ready && open()}>
        <Image src={plusIconImage} alt="" width="32" />
        <span>Add bank account</span>
      </div>
    );
  };

  const deleteBankAccount = useCallback(() => {
    destroyBankAccount(bankAccount.id).then(() => {
      mutateDataResource("bank_account", bankAccount.id);
      updatePrompt({ open: false });
      openToastr(
        generalNotification({
          resource: "bank-accounts",
          notificationText: "Bank account removed successfully"
        })
      );
    });
  }, [openToastr, bankAccount, updatePrompt, destroyBankAccount, mutateDataResource]);

  const triggerBankAccountDelete = () => {
    updatePrompt({
      open: true,
      callback: deleteBankAccount,
      headerText: "Remove Bank Account",
      message: "Proceed to remove bank account?"
    });
  };

  return (
    <div>
      <h2 className="team-title">Payment method (bank)</h2>
      <div className="billing-flex-container">
        <SuspenseComponent
          hasData
          auth={auth}
          data={data}
          component={() => (
            <>
              {renderBankAccount()}
              {renderAddBankAccount()}
            </>
          )}
          skeleton={renderBankAccountSkeleton}
        />
      </div>
      <hr className="billing-divider" />
    </div>
  );
};

BankAccount.propTypes = {
  online: PropTypes.bool.isRequired,
  canEdit: PropTypes.bool.isRequired,
  canView: PropTypes.bool.isRequired,
  openToastr: PropTypes.func.isRequired,
  updatePrompt: PropTypes.func.isRequired,
  getBankAccounts: PropTypes.func.isRequired,
  createBankAccount: PropTypes.func.isRequired,
  destroyBankAccount: PropTypes.func.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired
};

export default connect(null, {
  openToastr,
  updatePrompt,
  getBankAccounts,
  createBankAccount,
  destroyBankAccount
})(BankAccount);
