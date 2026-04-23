import PropTypes from "prop-types";

import MemberCan from "../../common/can/member";
import QueryFilter from "../../../components/queryBuilder/queryFilter";
import { CREATE_TRANSACTIONS } from "../../../config/ability/constants";

const CREATE_ACTIONS = [CREATE_TRANSACTIONS];

const params = { page: "charge_index" };

const ChargesHeader = ({ auth, online, onChange, toggleChargeModal }) => {
  return (
    <section className="table-options-wrapper">
      <div className="table-options-group level">
        <div className="level-left filters-section">
          <QueryFilter
            auth={auth}
            online={online}
            params={params}
            onChange={onChange}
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
                    onClick={toggleChargeModal}
                    disabled={!auth?.organization?.id}
                  >
                    Charge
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

ChargesHeader.propTypes = {
  online: PropTypes.bool.isRequired,
  onChange: PropTypes.func.isRequired,
  toggleChargeModal: PropTypes.func.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired
};

export default ChargesHeader;
