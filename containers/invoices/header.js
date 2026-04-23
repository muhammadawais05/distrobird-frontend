import PropTypes from "prop-types";
import { useRef } from "react";

import QueryFilter from "../../components/queryBuilder/queryFilter";

const InvoiceHeader = ({
  auth,
  online,
  pageKey,
  canCreate,
  updateState,
  openInvoiceSlideOut
}) => {
  const params = useRef({ page: pageKey });

  return (
    <section className="table-options-wrapper">
      <div className="table-options-group level">
        <div className="level-left filters-section">
          <QueryFilter
            auth={auth}
            online={online}
            params={params.current}
            onChange={updateState}
          />
        </div>
        <div className="level-right">
          {canCreate && (
            <div className="level-item">
              <button
                type="button"
                className="button is-outlined"
                onClick={openInvoiceSlideOut}
              >
                Request Payment
              </button>
            </div>
          )}
          <div className="level-item">
            <button className="button is-link" type="button">
              Charge
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

InvoiceHeader.propTypes = {
  online: PropTypes.bool.isRequired,
  pageKey: PropTypes.string.isRequired,
  canCreate: PropTypes.bool.isRequired,
  updateState: PropTypes.func.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  openInvoiceSlideOut: PropTypes.func.isRequired
};

export default InvoiceHeader;
