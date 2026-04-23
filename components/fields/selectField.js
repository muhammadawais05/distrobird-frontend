import PropTypes from "prop-types";
import { Field } from "react-final-form";

import { doNothing } from "../../lib/object";
import SelectInput from "../inputs/selectInput/selectInput";

const SelectField = ({
  name,
  styles,
  options,
  darkMode,
  onChange,
  validate,
  disabled,
  clearable,
  usePortal,
  className,
  searchable,
  placeholder,
  defaultValue,
  getOptionLabel,
  getOptionValue
}) => {
  return (
    <Field
      name={name}
      validate={validate}
      defaultValue={defaultValue}
      render={({ input, meta }) => (
        <SelectInput
          meta={meta}
          input={input}
          styles={styles}
          options={options}
          disabled={disabled}
          onChange={onChange}
          darkMode={darkMode}
          clearable={clearable}
          className={className}
          usePortal={usePortal}
          searchable={searchable}
          placeholder={placeholder}
          getOptionLabel={getOptionLabel}
          getOptionValue={getOptionValue}
        />
      )}
    />
  );
};

SelectField.defaultProps = {
  styles: {},
  darkMode: false,
  disabled: false,
  usePortal: false,
  clearable: false,
  searchable: false,
  validate: doNothing,
  onChange: undefined,
  className: undefined,
  placeholder: undefined,
  defaultValue: undefined,
  getOptionValue: (option) => option.value,
  getOptionLabel: (option) => option.label
};

SelectField.propTypes = {
  darkMode: PropTypes.bool,
  onChange: PropTypes.func,
  validate: PropTypes.func,
  disabled: PropTypes.bool,
  usePortal: PropTypes.bool,
  clearable: PropTypes.bool,
  searchable: PropTypes.bool,
  className: PropTypes.string,
  placeholder: PropTypes.string,
  getOptionValue: PropTypes.func,
  getOptionLabel: PropTypes.func,
  name: PropTypes.string.isRequired,
  styles: PropTypes.instanceOf(Object),
  defaultValue: PropTypes.instanceOf(Object),
  options: PropTypes.instanceOf(Array).isRequired
};

export default SelectField;
