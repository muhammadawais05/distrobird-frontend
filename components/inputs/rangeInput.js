import PropTypes from "prop-types";
import { Range, getTrackBackground } from "react-range";

const RangeInput = ({ meta, step, input, maxValue, onChange, disabled, minValue, formatLabel }) => {
  return (
    <>
      <div className="calc-external-val">{formatLabel(input.value)}</div>
      <Range
        step={step}
        min={minValue}
        max={maxValue}
        disabled={disabled}
        values={[input.value]}
        onChange={(val) => (onChange ? onChange(val) : input.onChange(val[0]))}
        renderTrack={({ props, children }) => (
          <div
            style={{
              ...props.style,
              width: "100%",
              height: "36px",
              display: "flex"
            }}
          >
            <div
              ref={props.ref}
              style={{
                height: "5px",
                width: "100%",
                borderRadius: "4px",
                background: getTrackBackground({
                  min: minValue,
                  max: maxValue,
                  values: [input.value],
                  colors: [`${disabled ? "#ccc" : "#000"}`, "#ccc"]
                }),
                alignSelf: "center"
              }}
            >
              {children}
            </div>
          </div>
        )}
        renderThumb={({ props }) => (
          <div
            {...props}
            style={{
              ...props.style,
              zIndex: "1",
              width: "15px",
              height: "15px",
              cursor: "pointer",
              borderRadius: "50%",
              position: "relative",
              backgroundColor: "#8e9499"
            }}
          />
        )}
      />
      {meta.error && meta.touched && <p className="error-text">{meta.error}</p>}
      {meta.submitError && <p className="error-text">{meta.submitError}</p>}
    </>
  );
};

RangeInput.defaultProps = {
  meta: {},
  disabled: false,
  step: undefined,
  onChange: undefined,
  maxValue: undefined,
  minValue: undefined,
  formatLabel: (value) => value
};

RangeInput.propTypes = {
  step: PropTypes.number,
  disabled: PropTypes.bool,
  onChange: PropTypes.func,
  maxValue: PropTypes.number,
  minValue: PropTypes.number,
  formatLabel: PropTypes.func,
  meta: PropTypes.instanceOf(Object),
  input: PropTypes.instanceOf(Object).isRequired
};

export default RangeInput;
