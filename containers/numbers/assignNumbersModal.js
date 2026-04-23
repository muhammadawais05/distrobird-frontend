import PropTypes from "prop-types";
import { connect } from "react-redux";
import { Form, Field } from "react-final-form";
import { useRef, useState, useCallback, useMemo } from "react";

import BuyNumbers from "./buyNumbers";
import NumbersSearch from "./numbersSearch";
import getModel from "../../config/modelMap";
import DistroModal from "../../components/modal";
import { checkMemberCan } from "../common/can/member";
import { FORM_SUBSCRIPTION } from "../../config/form";
import updatePrompt from "../../actions/prompt/updatePrompt";
import { CREATE_NUMBERS } from "../../config/ability/constants";
import updateNumbers from "../../actions/numbers/updateNumbers";
import { parse422Errors, dispatchOtherReplay } from "../../lib/object";

const BUY_NUMBER_ACTIONS = [CREATE_NUMBERS];

const AssignNumbersModal = ({
  auth,
  online,
  assignable,
  updateState,
  onCloseModal,
  updatePrompt,
  updateNumbers,
  assignableType
}) => {
  const buyModalInitialValues = useRef(); // NOTE: you could use a state variable too

  const [error, setError] = useState(null);
  const [openBuyModal, setOpenBuyModal] = useState(false);

  const toggleBuyModal = useCallback(() => {
    setOpenBuyModal((state) => {
      if (!state)
        buyModalInitialValues.current = {
          assign_to_entity: "assignable",
          assignable: {
            label: assignable.attributes.name,
            value: `${getModel(assignableType)}-${assignable.id}`
          }
        };
      return !state;
    });
  }, [assignable.attributes.name, assignable.id, assignableType]);

  const canBuyNumbers = useMemo(() => checkMemberCan({ auth, actions: BUY_NUMBER_ACTIONS }), [auth]);

  const numbersParams = useRef({
    assignable_id: assignable.id,
    assignable_type: getModel(assignableType),
    type: "for_numbers_not_assigned_to_assignable"
  });

  const closePrompt = useCallback(() => {
    updatePrompt({ open: false });
  }, [updatePrompt]);

  const onSubmit = useCallback(
    (values) => {
      if (!online) return undefined;

      dispatchOtherReplay(onSubmit, values);

      const data = {
        assignable_id: assignable.id,
        type: "for_change_assignable",
        assignable_type: getModel(assignableType),
        ids: values.numbers.map((obj) => obj.value)
      };

      return updateNumbers(data)
        .then((response) => {
          updateState(response);
          closePrompt();
        })
        .catch((err) => parse422Errors(err, setError));
    },
    [assignable.id, assignableType, closePrompt, online, updateNumbers, updateState]
  );

  const validate = (values) => {
    const errors = {};

    if (!values.numbers) {
      errors.numberables = "Select an option";
    }

    return errors;
  };

  const renderBuyNumberModal = () => {
    return (
      <DistroModal
        open={openBuyModal}
        closeModal={toggleBuyModal}
        options={{ blockScroll: false }}
        modalClass="buy-numbers-modal relay-modal"
      >
        <BuyNumbers
          auth={auth}
          online={online}
          closeModal={toggleBuyModal}
          initialValues={buyModalInitialValues.current}
        />
      </DistroModal>
    );
  };

  const handleAssignNumberModal = useCallback(
    (values) => {
      updatePrompt({
        open: true,
        declineText: "Back",
        confirmText: "Continue",
        headerText: "Assign Number",
        callback: () => onSubmit(values),
        disableWith: online ? undefined : "Continue",
        message: "Any number you add in this team, the number, sms and calls of this number will be added to this team."
      });
    },
    [onSubmit, online, updatePrompt]
  );

  return (
    <>
      {renderBuyNumberModal()}
      <Form
        validate={validate}
        subscription={FORM_SUBSCRIPTION}
        onSubmit={handleAssignNumberModal}
        render={({ hasValidationErrors, submitting, handleSubmit }) => (
          <form onSubmit={handleSubmit}>
            <header className="relay-modal-header">
              <div className="relay-modal-header-text">Add Numbers</div>
              <div className="close-button" onClick={onCloseModal} />
            </header>
            <div className="relay-modal-body form-body no-scroll">
              {error && <p className="error-toast">{error?.detail}</p>}
              <div className="input-group">
                <label className="input-label">
                  <div className="label-text">Choose number(s)</div>
                </label>
                <Field
                  multi
                  usePortal
                  clearable
                  searchable
                  auth={auth}
                  name="numbers"
                  online={online}
                  component={NumbersSearch}
                  placeholder="Search numbers"
                  params={numbersParams.current}
                />
              </div>
            </div>
            <footer className="relay-modal-footer">
              {canBuyNumbers && (
                <button type="button" onClick={toggleBuyModal} className="button is-outlined left">
                  Buy Numbers
                </button>
              )}
              <button type="button" onClick={onCloseModal} className="button is-outlined">
                Cancel
              </button>
              <button type="submit" className="button is-link" disabled={hasValidationErrors || submitting || !online}>
                Add
              </button>
            </footer>
          </form>
        )}
      />
    </>
  );
};

AssignNumbersModal.propTypes = {
  online: PropTypes.bool.isRequired,
  updateState: PropTypes.func.isRequired,
  onCloseModal: PropTypes.func.isRequired,
  updatePrompt: PropTypes.func.isRequired,
  assignableType: PropTypes.string.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  assignable: PropTypes.instanceOf(Object).isRequired
};

export default connect(null, { updatePrompt, updateNumbers })(AssignNumbersModal);
