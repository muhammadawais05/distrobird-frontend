import PropTypes from "prop-types";

const CreateItemBody = ({
  form,
  error,
  stages,
  values,
  currentStage,
  removeItemAmount,
  removeCoverImage,
  validateItemName,
  deletingItemAmount,
  validateItemSmsKeyword,
  setIsAsyncValidatingName,
  setIsAsyncValidatingSmsKeyword
}) => {
  const Stage = stages[currentStage];
  return (
    <section className="form-body">
      {error && <p className="error-toast">{error.detail}</p>}
      <Stage
        form={form}
        values={values}
        removeItemAmount={removeItemAmount}
        validateItemName={validateItemName}
        removeCoverImage={removeCoverImage}
        deletingItemAmount={deletingItemAmount}
        validateItemSmsKeyword={validateItemSmsKeyword}
        setIsAsyncValidatingName={setIsAsyncValidatingName}
        setIsAsyncValidatingSmsKeyword={setIsAsyncValidatingSmsKeyword}
      />
    </section>
  );
};

CreateItemBody.defaultProps = {
  error: null
};

CreateItemBody.propTypes = {
  error: PropTypes.instanceOf(Object),
  currentStage: PropTypes.number.isRequired,
  removeItemAmount: PropTypes.func.isRequired,
  removeCoverImage: PropTypes.func.isRequired,
  validateItemName: PropTypes.func.isRequired,
  form: PropTypes.instanceOf(Object).isRequired,
  deletingItemAmount: PropTypes.bool.isRequired,
  stages: PropTypes.instanceOf(Array).isRequired,
  values: PropTypes.instanceOf(Object).isRequired,
  validateItemSmsKeyword: PropTypes.func.isRequired,
  setIsAsyncValidatingName: PropTypes.func.isRequired,
  setIsAsyncValidatingSmsKeyword: PropTypes.func.isRequired
};

export default CreateItemBody;
