import PropTypes from "prop-types";
import { connect } from "react-redux";
import { Form } from "react-final-form";
import { useRef, useState, useCallback } from "react";

import NumbersList from "./list";
import BuyNumbersSettings from "./settings";
import DistroModal from "../../../components/modal";
import { FORM_WITH_VALUES } from "../../../config/form";
import CardModal from "../../plansAndBilling/general/cardModal";
import { onMemberUpdated } from "../../../lib/resourceUtil/auth";
import generalNotification from "../../../lib/notifications/general";
import { openToastr } from "../../../reducers/toastrBox/toastrBoxReducer";
import createNumberOrder from "../../../actions/numberOrders/createNumberOrder";
import { parse422Errors, stripValueObject, dispatchOtherReplay } from "../../../lib/object";

const BuyNumbersForm = ({
  free,
  auth,
  online,
  gateway,
  setError,
  searching,
  selectAll,
  closeModal,
  openToastr,
  checkedItems,
  getCheckedIds,
  numberPayload,
  initialValues,
  resetCheckboxes,
  handleSelectAll,
  createNumberOrder,
  setOrderSubmitting,
  handleCheckBoxChange
}) => {
  const finalForm = useRef();
  const [showAddCardModal, setShowAddCardModal] = useState(false);

  const toggleShowAddCardModal = useCallback(() => setShowAddCardModal((show) => !show), []);

  const notify = useCallback(
    () =>
      openToastr(
        generalNotification({
          resource: "numbers",
          notificationText: "Numbers ordered successfully"
        })
      ),
    [openToastr]
  );

  const afterSaveCard = useCallback(() => {
    toggleShowAddCardModal();
    finalForm.current.submit();
  }, [toggleShowAddCardModal]);

  const renderAddCardModal = useCallback(() => {
    return (
      <DistroModal
        open={showAddCardModal}
        closeModal={toggleShowAddCardModal}
        modalClass="add-payment-method-modal relay-modal"
      >
        <CardModal online={online} afterSave={afterSaveCard} close={toggleShowAddCardModal} />
      </DistroModal>
    );
  }, [afterSaveCard, online, showAddCardModal, toggleShowAddCardModal]);

  const onSubmit = useCallback(
    (values) => {
      if (!online || !auth.organization?.id || searching || !checkedItems.size) return undefined;

      setOrderSubmitting(true);

      const data = stripValueObject(values);
      const req = {
        free,
        gateway,
        phone_numbers: getCheckedIds().map((num) => ({
          number: num,
          features: numberPayload.payload[num].features,
          country: numberPayload.payload[num].country_code,
          number_type: numberPayload.payload[num].phone_number_type
        }))
      };

      if (data.assign_to_entity === "number_group" && data.number_group_id) {
        req.number_group_id = data.number_group_id;
      } else if (data.assign_to_entity === "assignable" && data.assignable) {
        const [assignableType, assignableId] = data.assignable.split("-", 2);
        req.assignable_id = assignableId;
        req.assignable_type = assignableType;
      }

      dispatchOtherReplay(onSubmit, values);
      return createNumberOrder(req)
        .then((res) => {
          if (free) {
            onMemberUpdated(res);
            closeModal();
          } else if (res.data.success) {
            notify();
            closeModal();
          } else {
            toggleShowAddCardModal();
          }
        })
        .catch((error) => {
          setOrderSubmitting(false);
          return parse422Errors(error, setError);
        });
    },
    [
      free,
      notify,
      online,
      gateway,
      setError,
      searching,
      closeModal,
      getCheckedIds,
      createNumberOrder,
      checkedItems.size,
      setOrderSubmitting,
      auth.organization?.id,
      numberPayload.payload,
      toggleShowAddCardModal
    ]
  );

  return (
    <>
      {renderAddCardModal()}
      <Form
        onSubmit={onSubmit}
        initialValues={initialValues}
        subscription={FORM_WITH_VALUES}
        render={({ form, values, submitting, handleSubmit, hasValidationErrors }) => {
          finalForm.current = form;

          return (
            <>
              <NumbersList
                free={free}
                searching={searching}
                selectAll={selectAll}
                checkedItems={checkedItems}
                numberPayload={numberPayload}
                resetCheckboxes={resetCheckboxes}
                handleSelectAll={handleSelectAll}
                handleCheckBoxChange={handleCheckBoxChange}
              />

              <BuyNumbersSettings
                auth={auth}
                free={free}
                online={online}
                values={values}
                searching={searching}
                submitting={submitting}
                checkedItems={checkedItems}
                handleSubmit={handleSubmit}
                getCheckedIds={getCheckedIds}
                numberPayload={numberPayload}
                hasValidationErrors={hasValidationErrors}
              />
            </>
          );
        }}
      />
    </>
  );
};

BuyNumbersForm.defaultProps = {
  gateway: undefined
};

BuyNumbersForm.propTypes = {
  gateway: PropTypes.number,
  free: PropTypes.bool.isRequired,
  online: PropTypes.bool.isRequired,
  setError: PropTypes.func.isRequired,
  selectAll: PropTypes.bool.isRequired,
  searching: PropTypes.bool.isRequired,
  openToastr: PropTypes.func.isRequired,
  closeModal: PropTypes.func.isRequired,
  getCheckedIds: PropTypes.func.isRequired,
  resetCheckboxes: PropTypes.func.isRequired,
  handleSelectAll: PropTypes.func.isRequired,
  createNumberOrder: PropTypes.func.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  setOrderSubmitting: PropTypes.func.isRequired,
  handleCheckBoxChange: PropTypes.func.isRequired,
  checkedItems: PropTypes.instanceOf(Map).isRequired,
  numberPayload: PropTypes.instanceOf(Object).isRequired,
  initialValues: PropTypes.instanceOf(Object).isRequired
};

export default connect(null, { openToastr, createNumberOrder })(BuyNumbersForm);
