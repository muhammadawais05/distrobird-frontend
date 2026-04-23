import PropTypes from "prop-types";

const PaymentFormBody = ({
  auth,
  form,
  error,
  online,
  stages,
  currentStage,
  validateName,
  setIsAsyncValidatingName
}) => {
  const Stage = stages[currentStage];
  return (
    <section className="form-body">
      {error && <p className="error-toast">{error.detail}</p>}
      <Stage
        auth={auth}
        form={form}
        online={online}
        validateName={validateName}
        setIsAsyncValidatingName={setIsAsyncValidatingName}
      />
    </section>
  );
};

PaymentFormBody.defaultProps = {
  error: null
};

PaymentFormBody.propTypes = {
  online: PropTypes.bool.isRequired,
  error: PropTypes.instanceOf(Object),
  validateName: PropTypes.func.isRequired,
  currentStage: PropTypes.number.isRequired,
  stages: PropTypes.instanceOf(Array).isRequired,
  auth: PropTypes.objectOf(PropTypes.any).isRequired,
  form: PropTypes.objectOf(PropTypes.any).isRequired,
  setIsAsyncValidatingName: PropTypes.func.isRequired
};

export default PaymentFormBody;
