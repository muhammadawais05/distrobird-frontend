import PropTypes from "prop-types";

const CreatePartnerBody = ({
  form,
  error,
  Stage,
  online,
  partner,
  removeLogo
}) => (
  <section className="form-body">
    {error && <p className="error-toast">{error.detail}</p>}
    <Stage
      form={form}
      online={online}
      partner={partner}
      removeLogo={removeLogo}
    />
  </section>
);

CreatePartnerBody.defaultProps = {
  error: undefined,
  partner: undefined
};

CreatePartnerBody.propTypes = {
  error: PropTypes.string,
  online: PropTypes.bool.isRequired,
  removeLogo: PropTypes.func.isRequired,
  partner: PropTypes.objectOf(PropTypes.any),
  form: PropTypes.instanceOf(Object).isRequired,
  Stage: PropTypes.instanceOf(Object).isRequired
};

export default CreatePartnerBody;
