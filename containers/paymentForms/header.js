import PropTypes from "prop-types";
import { useRef } from "react";

import MemberCan from "../common/can/member";
import QueryFilter from "../../components/queryBuilder/queryFilter";
import { CREATE_PAYMENT_FORMS } from "../../config/ability/constants";

const CREATE_ACTIONS = [CREATE_PAYMENT_FORMS];

const PaymentFormHeader = ({
  auth,
  online,
  pageKey,
  onChange,
  openCreateSlideOut
}) => {
  const params = useRef({ page: pageKey });

  return (
    <section className="table-options-wrapper">
      <div className="table-options-group level">
        <div className="level-left filters-section">
          <QueryFilter
            auth={auth}
            online={online}
            onChange={onChange}
            params={params.current}
          />
        </div>
        <div className="level-right">
          <MemberCan auth={auth} actions={CREATE_ACTIONS}>
            {(allowed) =>
              allowed && (
                <div className="level-item">
                  <button
                    type="button"
                    className="button is-link"
                    onClick={openCreateSlideOut}
                  >
                    Create Payment Form
                  </button>
                </div>
              )
            }
          </MemberCan>
        </div>
      </div>
    </section>
  );
};

PaymentFormHeader.propTypes = {
  online: PropTypes.bool.isRequired,
  onChange: PropTypes.func.isRequired,
  pageKey: PropTypes.string.isRequired,
  openCreateSlideOut: PropTypes.func.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired
};

export default PaymentFormHeader;
