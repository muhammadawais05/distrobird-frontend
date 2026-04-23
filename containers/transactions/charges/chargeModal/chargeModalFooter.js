import PropTypes from "prop-types";
import { Field } from "react-final-form";

import Checkbox from "../../../../components/inputs/checkbox";

const ChargeModalFooter = ({ online, submitting, closeChargeModal, hasValidationErrors }) => (
  <footer className="relay-modal-footer">
    <div className="checkbox-group">
      <Field
        name="pre_authorize"
        component={Checkbox}
        className="checkbox"
        label="Pre-authorize"
        labelclassname="checkbox-label"
      />
    </div>
    <button type="button" disabled={submitting} onClick={closeChargeModal} className="button is-outlined">
      Cancel
    </button>
    <button type="submit" className="button is-link" disabled={submitting || hasValidationErrors || !online}>
      Charge
    </button>
  </footer>
);

ChargeModalFooter.propTypes = {
  online: PropTypes.bool.isRequired,
  submitting: PropTypes.bool.isRequired,
  closeChargeModal: PropTypes.func.isRequired,
  hasValidationErrors: PropTypes.bool.isRequired
};

export default ChargeModalFooter;
