import PropTypes from "prop-types";
import { Form, Field } from "react-final-form";

import Checkbox from "../inputs/checkbox";
import { doNothing } from "../../lib/object";
import { FORM_WITH_VALUES } from "../../config/form";
import AssignablesSearch from "../../containers/assignable/assignablesSearch";

const ValidationForm = ({ auth, online, dataToSubmit }) => {
  const onSubmit = doNothing;

  return (
    <Form
      onSubmit={onSubmit}
      subscription={FORM_WITH_VALUES}
      render={({ handleSubmit, values }) => {
        dataToSubmit.assignables = values.assignables?.map((item) => {
          return {
            assignable_id: item.id,
            assignable_type: item.value.split("-")[0]
          };
        });
        return (
          <form noValidate="" onSubmit={handleSubmit}>
            <div className="relay-modal-body form-body no-scroll">
              <div className="unlink-template-notification adjusted">
                <div className="unlink-msg-wrapper">
                  <p>
                    Manage who sees the contacts you’ve just uploaded. If no team or member selection is made in the
                    dropdown below, the uploaded contacts will automatically be assigned to you
                  </p>
                </div>
              </div>
              <br />
              <div className="input-half-container">
                <br />
                <div className="input-group">
                  <label className="input-label">
                    <p className="label-text">Manage visibility</p>
                  </label>
                  <Field
                    multi
                    usePortal
                    clearable
                    searchable
                    auth={auth}
                    online={online}
                    name="assignables"
                    className="select-option"
                    component={AssignablesSearch}
                    placeholder="Enter a team or team member"
                  />
                </div>
              </div>
            </div>
          </form>
        );
      }}
    />
  );
};

ValidationForm.propTypes = {
  online: PropTypes.bool.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  dataToSubmit: PropTypes.instanceOf(Object).isRequired
};

export default ValidationForm;
