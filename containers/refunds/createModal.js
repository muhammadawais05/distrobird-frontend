import PropTypes from "prop-types";
import { useRef } from "react";
import { connect } from "react-redux";
import { Form, Field } from "react-final-form";

import { numberWithCommas } from "../../lib/number";
import { FORM_SUBSCRIPTION } from "../../config/form";
import { dispatchOtherReplay } from "../../lib/object";
import TextArea from "../../components/inputs/textarea";
import useAppName from "../../components/hooks/useAppName";
import SelectField from "../../components/fields/selectField";
import createRefund from "../../actions/refunds/createRefund";
import { refundReasons } from "../../lib/resourceUtil/transactions";
import updateOrganizationStat from "../../actions/reports/organizationStats/updateOrganizationStat";

const CreateModal = ({
  online,
  callback,
  transaction,
  createRefund,
  organizationStat,
  closeRefundModal,
  updateOrganizationStat
}) => {
  const appName = useAppName();

  const initialValues = useRef({
    note: "",
    reason: refundReasons[0],
    transaction_id: transaction.id
  });

  const refund = async (values) => {
    if (!online) return undefined;

    dispatchOtherReplay(refund, values);

    const params = { ...values, reason: values.reason.value };
    return createRefund(params).then(() => {
      const payload = { refunds_count: organizationStat.refunds_count + 1 };

      updateOrganizationStat(payload);
      callback();
    });
  };

  return (
    <Form
      onSubmit={refund}
      subscription={FORM_SUBSCRIPTION}
      initialValues={initialValues.current}
      render={({ handleSubmit, submitting }) => (
        <form onSubmit={handleSubmit}>
          <header className="relay-modal-header">
            <div className="relay-modal-header-text">Refund Customer</div>
            <div className="close-button" onClick={closeRefundModal}></div>
          </header>
          <div className="unlink-template-notification">
            <div className="unlink-msg-wrapper">
              <p>
                By issuing this refund, I authorize {`${appName}`} to debit the refund amount from the bank account
                linked to my {`${appName}`} account.
              </p>
            </div>
          </div>
          <div className="relay-modal-body form-body">
            <div className="input-group">
              <label className="input-label" htmlFor="refund-reason">
                <div className="label-text">Refund Reason</div>
              </label>
              <SelectField name="reason" options={refundReasons} className="select-option" />
            </div>
            <div className="input-group">
              <label className="input-label" htmlFor="refund-reason">
                <div className="label-text">Note</div>
              </label>
              <Field name="note" className="input-textarea" component={TextArea} />
            </div>
          </div>
          <footer className="relay-modal-footer ">
            <button type="button" disabled={submitting} onClick={closeRefundModal} className="button is-outlined">
              Cancel
            </button>
            <button type="submit" className="button is-link" disabled={submitting || !online}>
              {`Refund ${numberWithCommas(transaction.attributes.amount / 100.0)} to card ending ${
                transaction.attributes.card_details.last_four
              }`}
            </button>
          </footer>
        </form>
      )}
    />
  );
};

CreateModal.propTypes = {
  online: PropTypes.bool.isRequired,
  callback: PropTypes.func.isRequired,
  createRefund: PropTypes.func.isRequired,
  closeRefundModal: PropTypes.func.isRequired,
  updateOrganizationStat: PropTypes.func.isRequired,
  transaction: PropTypes.instanceOf(Object).isRequired,
  organizationStat: PropTypes.instanceOf(Object).isRequired
};

export default connect(null, { createRefund, updateOrganizationStat })(CreateModal);
