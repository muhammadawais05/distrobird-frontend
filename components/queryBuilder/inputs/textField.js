import PropTypes from "prop-types";
import { useEffect, useRef, useCallback } from "react";

const InputWithFocus = ({ value, onChange }) => {
  const inputRef = useRef(null);

  const handleChange = useCallback((e) => onChange(e.target.value), [onChange]);

  // NOTE: Run only on mount
  // NOTE: Notify expression builder of default value on mount
  useEffect(() => {
    onChange(value);
    const { current: ref } = inputRef;
    setTimeout(() => ref.focus());
  }, []);

  return (
    <input
      value={value}
      ref={inputRef}
      onChange={handleChange}
      className="filter-operator"
    />
  );
};

InputWithFocus.defaultProps = {
  value: ""
};

InputWithFocus.propTypes = {
  value: PropTypes.string,
  onChange: PropTypes.func.isRequired
};

const TextField = ({ value, operator, onChange }) => {
  const handleChange = useCallback(
    (val) => {
      const validationError = val?.length > 0 ? null : "is missing value";
      onChange(val, `${operator.label} ${val}`, validationError);
    },
    [onChange, operator.label]
  );

  return <InputWithFocus value={value} onChange={handleChange} />;
};

TextField.defaultProps = {
  value: ""
};

TextField.propTypes = {
  value: PropTypes.string,
  onChange: PropTypes.func.isRequired,
  operator: PropTypes.instanceOf(Object).isRequired
};

export default TextField;
