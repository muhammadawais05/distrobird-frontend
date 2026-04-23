import PropTypes from "prop-types";
import { FormSpy } from "react-final-form";

import SuspenseComponent from "../../../components/suspense";
import { invoiceAmounts } from "../../../lib/resourceUtil/invoices";
import AmountSkeleton from "../../../components/skeletons/billings/invoice/amount";

const CreateInvoiceAmount = ({ auth }) => {
  const renderAmount = ({ items, additional_fees, charge_additional_fee }) => {
    const { amount, additionalFee, total } = invoiceAmounts(
      items,
      charge_additional_fee ? additional_fees : []
    );

    return (
      <section className="amount-total-wrapper">
        <div className="amount-total-top">
          <div className="amount-total-item">
            <span>Subtotal</span>
            <span>{`${amount}`}</span>
          </div>
          <div className="amount-total-item">
            <span>Additional Fees</span>
            <span>{`${additionalFee}`}</span>
          </div>
        </div>
        <div className="amount-total-bottom">
          <div className="amount-total-item">
            <span>
              <b>Total</b>
            </span>
            <span>
              <b>{`${total}`}</b>
            </span>
          </div>
        </div>
      </section>
    );
  };

  return (
    <FormSpy subscription={{ values: true }}>
      {({ values }) => {
        return (
          <SuspenseComponent
            hasData
            auth={auth}
            component={renderAmount}
            skeleton={() => <AmountSkeleton />}
            data={values.items ? values : undefined}
          />
        );
      }}
    </FormSpy>
  );
};

CreateInvoiceAmount.propTypes = {
  auth: PropTypes.instanceOf(Object).isRequired
};

export default CreateInvoiceAmount;
