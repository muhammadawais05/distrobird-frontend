import PropTypes from "prop-types";
import { connect } from "react-redux";
import { useState, useRef, useCallback } from "react";

import updatePerson from "../../../../../../actions/people/updatePerson";
import AddVariable from "../../../../../../components/people/variables/add";
import { parse422Errors, dispatchOtherReplay } from "../../../../../../lib/object";
import { updatePersonData, valuesToCustomData } from "../../../../../../lib/resourceUtil/people";

const Component = ({
  auth,
  online,
  resource,
  updatePerson,
  resourceType,
  initialValues,
  updateResource,
  mergeVariables,
  setShowAddAttrs
}) => {
  const dataToSubmit = useRef();
  const [error, setError] = useState();
  const [invalid, setInvalid] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const submit = (values) => {
    if (!online && !auth.organization?.id) return;

    setSubmitting(true);
    dispatchOtherReplay(submit, values);

    updatePersonData(updatePerson, resource, values, resourceType, updateResource)
      .then(() => setShowAddAttrs(false))
      .catch((error) => {
        setSubmitting(false);
        return parse422Errors(error, setError);
      });
  };

  const callback = useCallback(({ values, invalid }) => {
    dataToSubmit.current = values;
    setInvalid(invalid);
  }, []);

  const processData = () => {
    if (invalid || submitting) return;

    const values = {
      id: resource.id,
      ...valuesToCustomData(dataToSubmit.current)
    };
    submit(values);
  };

  return (
    <div className="user-info-block custom-fields-wrapper input-group">
      <label className="input-label" htmlFor="other-variables">
        <div className="label-text">Add attribute</div>
      </label>
      {/* TODO: error need formatin */}
      {/* {"Error here"} */}
      {error?.detail && <p className="error-toast">Error here {error.detail}</p>}
      <AddVariable type="slideout" callback={callback} data={mergeVariables} initialValues={initialValues} />

      <div className="input-sub-group slide-down">
        <a onClick={processData} className={`form-link addition ${invalid || submitting ? "disabled" : ""}`}>
          Save
        </a>
      </div>

      <div role="presentation" className="delete-entry" onClick={() => setShowAddAttrs(false)} />
    </div>
  );
};

Component.defaultProps = {
  mergeVariables: undefined
};

Component.propTypes = {
  online: PropTypes.bool.isRequired,
  updatePerson: PropTypes.func.isRequired,
  updateResource: PropTypes.func.isRequired,
  resourceType: PropTypes.string.isRequired,
  setShowAddAttrs: PropTypes.func.isRequired,
  mergeVariables: PropTypes.instanceOf(Object),
  auth: PropTypes.instanceOf(Object).isRequired,
  resource: PropTypes.instanceOf(Object).isRequired,
  initialValues: PropTypes.instanceOf(Object).isRequired
};

export default connect(null, { updatePerson })(Component);
