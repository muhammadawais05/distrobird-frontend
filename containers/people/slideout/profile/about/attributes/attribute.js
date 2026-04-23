import dayjs from "dayjs";
import PropTypes from "prop-types";
import { connect } from "react-redux";
import { Form } from "react-final-form";
import { useState, useMemo, useEffect, useCallback } from "react";

import {
  renderField,
  getInitialValue,
  updatePersonData,
  valuesToCustomData
} from "../../../../../../lib/resourceUtil/people";
import updatePerson from "../../../../../../actions/people/updatePerson";
import { RESERVED_ATTRS, FORM_SUBSCRIPTION } from "../../../../../../config/form";
import { isPresent, parse422Errors, dispatchOtherReplay } from "../../../../../../lib/object";

const Component = ({
  auth,
  value,
  online,
  canEdit,
  dataType,
  resource,
  attribute,
  resourceType,
  updatePerson,
  updateResource
}) => {
  let displayValue = value;
  if (dataType === "Boolean" && (value === true || value === false)) displayValue = value.toString();
  else if (dataType === "Date" && value) displayValue = dayjs.unix(value).format("YYYY/MM/DD");

  const initialValues = useMemo(
    () => ({
      [attribute]: getInitialValue(dataType, value)
    }),
    [dataType, attribute, value]
  );

  const [error, setError] = useState();
  const [openEdit, setOpenEdit] = useState(false);

  const onAttrEditClick = () => setOpenEdit(true);

  useEffect(() => {
    if (openEdit) setOpenEdit(canEdit);
  }, [canEdit, openEdit]);

  const onSubmit = useCallback(
    (values) => {
      if (!online || !auth.organization?.id) return undefined;

      dispatchOtherReplay(onSubmit, values);

      let data = values;

      if (!RESERVED_ATTRS[attribute]) {
        // Doing this so we can stick to the same logic as we have in /people/variables/add.js
        data = valuesToCustomData({
          custom_data: [
            {
              attribute: { value: attribute, data_type: dataType },
              value: values[attribute]
            }
          ]
        });
      }

      return updatePersonData(updatePerson, resource, { ...data, id: resource.id }, resourceType, updateResource)
        .then(() => setOpenEdit(false))
        .catch((err) => parse422Errors(err, setError));
    },
    [online, dataType, resource, attribute, resourceType, updatePerson, updateResource, auth.organization?.id]
  );

  const renderForm = () => (
    <div className="input-group">
      <Form
        onSubmit={onSubmit}
        initialValues={initialValues}
        subscription={FORM_SUBSCRIPTION}
        render={({ form, submitting, handleSubmit, hasValidationErrors }) => {
          return (
            <form onSubmit={handleSubmit}>
              <label htmlFor="caller-address" className="input-label single-line">
                <div className="label-text">{attribute}</div>
                <p>
                  <a
                    className={submitting || hasValidationErrors ? "disabled" : ""}
                    onClick={() => {
                      if (!submitting && !hasValidationErrors) {
                        handleSubmit();
                      }
                    }}
                  >
                    Save
                  </a>
                  {" • "}
                  <a
                    className="is-black"
                    onClick={() => {
                      if (!submitting) setOpenEdit(false);
                    }}
                    className={submitting ? "disabled" : ""}
                  >
                    Cancel
                  </a>
                </p>
              </label>
              {renderField(dataType, attribute, form.change)}
              {error?.detail && <p className="help id-danger">Error here {error.detail}</p>}
            </form>
          );
        }}
      />
    </div>
  );

  return (
    <>
      {openEdit ? (
        renderForm()
      ) : (
        <div className="user-info-block">
          <div className="user-info-head">
            <b>{attribute}</b>
          </div>
          <div className="user-info-group">
            {isPresent(displayValue) && <div className="user-info">{displayValue}</div>}
            {canEdit && (
              <a onClick={onAttrEditClick} className="info-action for-load-more">
                <b>Edit</b>
              </a>
            )}
          </div>
        </div>
      )}
    </>
  );
};

Component.defaultProps = {
  value: undefined // NOTE: first_name/last_name could be blank
};

Component.propTypes = {
  online: PropTypes.bool.isRequired,
  canEdit: PropTypes.bool.isRequired,
  dataType: PropTypes.string.isRequired,
  attribute: PropTypes.string.isRequired,
  updatePerson: PropTypes.func.isRequired,
  resourceType: PropTypes.string.isRequired,
  updateResource: PropTypes.func.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  resource: PropTypes.instanceOf(Object).isRequired,
  value: PropTypes.oneOfType([PropTypes.bool, PropTypes.string, PropTypes.number])
};

export default connect(null, { updatePerson })(Component);
