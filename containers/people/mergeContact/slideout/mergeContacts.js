import PropTypes from "prop-types";

import SelectField from "../../../../components/fields/selectField";

const MergeContacts = ({ people, displayValue }) => {
  const combinedPeople = () => {
    const result = {};
    Object.values(people).forEach(person => {
      Object.entries(person).forEach(([key, value]) => {
        if (!result[key]) result[key] = [];
        if (!result[key].includes(value)) result[key].push(value);
      });
    });

    return result;
  };

  return (
    <>
      <div className="unlink-template-notification all-round">
        <div className="unlink-msg-wrapper">
          <p>Select the contact variables you’d like to merge</p>
        </div>
      </div>
      <div className="user-info-block input-group has-input">
        <div className="user-info-head">
          <b>Fields</b>
        </div>
        <div className="user-info-group is-left">
          <b>Contact information</b>
        </div>
      </div>

      {Object.entries(combinedPeople()).map(([label, values]) => (
        <div key={label} className="user-info-block input-group has-input">
          <div className="user-info-head">{label}</div>
          <div className="user-info-group">
            <SelectField
              name={label}
              validate={value =>
                value ? undefined : "Please select an option"
              }
              options={values.map(value => ({
                value,
                label: displayValue(label, value)
              }))}
            />
          </div>
        </div>
      ))}
    </>
  );
};

MergeContacts.propTypes = {
  displayValue: PropTypes.func.isRequired,
  people: PropTypes.instanceOf(Object).isRequired
};

export default MergeContacts;
