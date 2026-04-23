import PropTypes from "prop-types";
import { connect } from "react-redux";
import { Form } from "react-final-form";
import { useState, useRef } from "react";

import Stage1 from "./stage1";
import Stage2 from "./stage2";
import Stage3 from "./stage3";
import Stage4 from "./stage4";
import DistroModal from "../../../components/modal";
import { FORM_WITH_VALUES } from "../../../config/form";
import cancelSubscription from "../../../actions/platformSubscriptions/cancelPlatformSubscription";

const CancellationModal = ({
  open,
  auth,
  online,
  product,
  cancelSubscription,
  platformSubscription,
  closeCancellationModal,
  afterCancelSubscription
}) => {
  const [stage, setStage] = useState(0);

  const components = useRef([Stage1, Stage2, Stage3, Stage4]);
  const initialValues = useRef({
    id: platformSubscription.id,
    cancel_reason: "missing_feature"
  });

  const nextStage = () => {
    setStage(stage + 1);
  };

  const Stage = components.current[stage];

  const submit = async (params) => {
    if (!online) return undefined;

    return cancelSubscription(params)
      .then((res) => {
        if (params.type !== "for_contact_retention_team")
          afterCancelSubscription(res);
        nextStage();
      })
      .catch();
  };

  return (
    <DistroModal
      open={open}
      closeModal={closeCancellationModal}
      modalClass={
        stage === 3
          ? "campaign-summary-modal relay-modal"
          : "welcome-modal relay-modal"
      }
    >
      <Form
        onSubmit={submit}
        subscription={FORM_WITH_VALUES}
        initialValues={initialValues.current}
        render={({
          form,
          values,
          submitting,
          handleSubmit,
          hasValidationErrors
        }) => {
          return (
            <Stage
              form={form}
              auth={auth}
              values={values}
              online={online}
              product={product}
              nextStage={nextStage}
              submitting={submitting}
              cancelSubscription={handleSubmit}
              hasValidationErrors={hasValidationErrors}
              platformSubscription={platformSubscription}
              closeCancellationModal={closeCancellationModal}
            />
          );
        }}
      />
    </DistroModal>
  );
};

CancellationModal.defaultProps = {
  open: false
};

CancellationModal.propTypes = {
  open: PropTypes.bool,
  online: PropTypes.bool.isRequired,
  cancelSubscription: PropTypes.func.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  product: PropTypes.instanceOf(Object).isRequired,
  closeCancellationModal: PropTypes.func.isRequired,
  afterCancelSubscription: PropTypes.func.isRequired,
  platformSubscription: PropTypes.instanceOf(Object).isRequired
};

export default connect(null, { cancelSubscription })(CancellationModal);
