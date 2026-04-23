import PropTypes from "prop-types";
import { Field } from "react-final-form";

import Channels from "./channels";
import TextInput from "../../../../../components/inputs/textInput";

const PersonInfo = ({
  auth,
  form,
  online,
  values,
  errors,
  setChannelsData,
  setDisableSubmit
}) => {
  return (
    <>
      <div className="input-group">
        <label className="input-label" htmlFor="full-name">
          <div className="label-text">Full name</div>
        </label>
        <Field
          type="text"
          name="full_name"
          component={TextInput}
          className="input-text"
          placeholder="Full name"
          validate={full_name => {
            if (!full_name) return "Full name is required.";
          }}
        />
      </div>

      <Channels
        auth={auth}
        form={form}
        values={values}
        errors={errors}
        online={online}
        setChannelsData={setChannelsData}
        setDisableSubmit={setDisableSubmit}
      />
    </>
  );
};

PersonInfo.propTypes = {
  online: PropTypes.bool.isRequired,
  setChannelsData: PropTypes.func.isRequired,
  setDisableSubmit: PropTypes.func.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  form: PropTypes.instanceOf(Object).isRequired,
  errors: PropTypes.instanceOf(Object).isRequired,
  values: PropTypes.instanceOf(Object).isRequired
};

export default PersonInfo;
