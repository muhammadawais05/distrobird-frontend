import PropTypes from "prop-types";

const CreateInvoiceBody = ({
  tabs,
  form,
  auth,
  error,
  online,
  currentTab,
  fetchingData,
  onNumberBlur,
  generateNumber,
  canCreatePerson,
  organizationStat,
  setOnAsyncValidation,
  setIsAsyncValidatingNumberState
}) => {
  const Tab = tabs[currentTab];
  return (
    <section className="form-body">
      {error && <p className="error-toast">{error.detail}</p>}
      <Tab
        form={form}
        auth={auth}
        online={online}
        fetchingData={fetchingData}
        onNumberBlur={onNumberBlur}
        generateNumber={generateNumber}
        canCreatePerson={canCreatePerson}
        organizationStat={organizationStat}
        setOnAsyncValidation={setOnAsyncValidation}
        setIsAsyncValidatingNumberState={setIsAsyncValidatingNumberState}
      />
    </section>
  );
};

CreateInvoiceBody.defaultProps = {
  error: null,
  fetchingData: false
};

CreateInvoiceBody.propTypes = {
  fetchingData: PropTypes.bool,
  online: PropTypes.bool.isRequired,
  error: PropTypes.instanceOf(Object),
  currentTab: PropTypes.number.isRequired,
  onNumberBlur: PropTypes.func.isRequired,
  generateNumber: PropTypes.func.isRequired,
  canCreatePerson: PropTypes.bool.isRequired,
  tabs: PropTypes.instanceOf(Array).isRequired,
  form: PropTypes.instanceOf(Object).isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  setOnAsyncValidation: PropTypes.func.isRequired,
  organizationStat: PropTypes.instanceOf(Object).isRequired,
  setIsAsyncValidatingNumberState: PropTypes.func.isRequired
};

export default CreateInvoiceBody;
