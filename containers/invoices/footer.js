import PropTypes from "prop-types";

const InvoicesFooter = ({ numberOfInvoices, numberOfSelectedInvoices }) => (
  <section className="actions-bar">
    <div className="level">
      <div className="level-left">
        <div className="level-item selection">
          {`${numberOfSelectedInvoices} of ${numberOfInvoices} selected`}
        </div>
      </div>
    </div>
  </section>
);

InvoicesFooter.propTypes = {
  numberOfInvoices: PropTypes.number.isRequired,
  numberOfSelectedInvoices: PropTypes.number.isRequired
};

export default InvoicesFooter;
