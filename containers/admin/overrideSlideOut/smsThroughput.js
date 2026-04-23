import PropTypes from "prop-types";
import { connect } from "react-redux";
import { useRef } from "react";
import arrayMutators from "final-form-arrays";
import { Form, Field } from "react-final-form";

import { FORM_WITH_DIRT } from "../../../config/form";
import FormLabel from "../../../components/formLabel";
import { dispatchOtherReplay } from "../../../lib/object";
import NumberInput from "../../../components/inputs/numberInput";
import adminUpdateOrganization from "../../../actions/organizations/adminUpdateOrganization";

const SmsThroughput = ({ auth, onAdd, online, partnerId, organization, adminUpdateOrganization }) => {
  const finalForm = useRef();
  const initialValues = useRef({ sms_throughput: organization.attributes.sms_throughput });

  const submit = (values) => {
    if (!online) return undefined;
    if (auth.user.attributes.role !== "admin") return undefined;

    dispatchOtherReplay(submit, values);

    const params = {
      id: organization.id,
      data: { sms_throughput: values.sms_throughput }
    };

    if (partnerId) params.partner_id = partnerId;
    return adminUpdateOrganization(params).then((response) => {
      const org = { ...organization };
      org.attributes = {
        ...org.attributes,
        ...response.organization[org.id].attributes
      };
      const row = { organization: {} };
      row.organization[org.id] = org;
      onAdd(row);
      setTimeout(() => {
        finalForm.current.reset({ sms_throughput: org.attributes.sms_throughput });
      });
    });
  };

  return (
    <Form
      onSubmit={submit}
      subscription={FORM_WITH_DIRT}
      mutators={{ ...arrayMutators }}
      initialValues={initialValues.current}
      render={({ form, dirty, submitting, handleSubmit, hasValidationErrors }) => {
        finalForm.current = form;
        return (
          <form onSubmit={handleSubmit}>
            <div className="user-info-block input-group">
              <div className="input-sub-group is-marginless">
                <FormLabel label="SMS throughput" />
                <div className="input-group">
                  <div className="static-input-group small">
                    <Field
                      min={0}
                      decimalPlaces={1}
                      name="sms_throughput"
                      component={NumberInput}
                      className="input-text static-right"
                      validate={(val) => (val === "" || val === undefined ? "Required" : undefined)}
                    />
                    <div className="static-content right">messages per second</div>
                  </div>
                </div>
              </div>
            </div>
            {dirty && (
              <div className="user-info-block input-group is-marginless">
                <button
                  type="submit"
                  disabled={!online || submitting || hasValidationErrors}
                  className="button is-outlined input-sub-group slide-down"
                >
                  Save
                </button>
              </div>
            )}
          </form>
        );
      }}
    />
  );
};

SmsThroughput.defaultProps = {
  partnerId: null
};

SmsThroughput.propTypes = {
  partnerId: PropTypes.string,
  onAdd: PropTypes.func.isRequired,
  online: PropTypes.bool.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  adminUpdateOrganization: PropTypes.func.isRequired,
  organization: PropTypes.instanceOf(Object).isRequired
};

export default connect(null, { adminUpdateOrganization })(SmsThroughput);
