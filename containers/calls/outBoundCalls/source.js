import PropTypes from "prop-types";
import { Field } from "react-final-form";
import { useCallback } from "react";

import Image from "../../../components/image";
import { isEnterKeyEvent } from "../../../lib/object";
import TextInput from "../../../components/inputs/textInput";
import SourceablesSearch from "../../sourceables/sourceablesSearch";
import CheckboxSlider from "../../../components/inputs/checkboxSlider";
import tooltipIconImage from "../../../public/images/tooltip-icon.svg";

const DYNAMIC_CALLER_ID = "rules-toggle-1";

const Source = ({
  auth,
  values,
  online,
  onChange,
  hasNumber,
  showSpinner,
  canBuyNumbers,
  toggleBuyModal,
  setOnAddNumbers,
  dynamicCallerId,
  sourceablesSearchParams,
  sourceablesSearchConfig
}) => {
  const renderLabel = useCallback((onLabelClick) => {
    return (
      <label htmlFor={DYNAMIC_CALLER_ID} className="toggle-text has-tooltip">
        <b
          tabIndex="0"
          role="button"
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            onLabelClick();
          }}
          onKeyUp={(e) => isEnterKeyEvent(e) && onLabelClick()}
        >
          Dynamic caller ID
        </b>
        <div className="tooltip-group is-left">
          <Image alt="tooltip icon" className="tooltip-icon" src={tooltipIconImage} />
          <div className="tooltip-content">
            Caller IDs are dynamically assigned from the numbers you own to match the area code being dialed.
            <div className="tooltip-content-ext" />
          </div>
        </div>
      </label>
    );
  }, []);

  return !hasNumber ? (
    <div className="dropdown-item">
      <div className="input-group">
        <label className="input-label">
          <p className="label-text">No numbers assigned to you</p>
        </label>
        {canBuyNumbers && (
          <button type="button" onClick={toggleBuyModal} className="button is-link is-fullwidth">
            <b>Buy numbers</b>
          </button>
        )}
      </div>
    </div>
  ) : (
    <>
      <div className="dropdown-item">
        <div className="toggle-block">
          <CheckboxSlider
            className="check"
            onChange={onChange}
            id={DYNAMIC_CALLER_ID}
            renderLabel={renderLabel}
            checked={dynamicCallerId}
            disabled={showSpinner || (!dynamicCallerId && !values.phone_number)}
          />
        </div>
      </div>
      {dynamicCallerId ? (
        <div className="dropdown-item">
          <div className="input-group">
            <TextInput
              disabled
              name="suggest_caller_id"
              showSpinner={showSpinner}
              value={values.source?.label}
              className="input-text for-auto-id"
              placeholder="Fetching dynamic caller id..."
            />
          </div>
        </div>
      ) : (
        <div className="dropdown-item">
          <div className="input-group">
            <label className="input-label" htmlFor="speaker-output">
              <p className="label-text">Dial from</p>
              {canBuyNumbers && (
                <a onClick={toggleBuyModal} className="label-right addition">
                  + Buy Number
                </a>
              )}
            </label>
            <Field
              searchable
              auth={auth}
              cacheOptions
              name="source"
              online={online}
              component={SourceablesSearch}
              setCallbacks={setOnAddNumbers}
              placeholder="Select caller ID"
              params={sourceablesSearchParams.current}
              config={sourceablesSearchConfig.current}
            />
          </div>
        </div>
      )}
    </>
  );
};

Source.propTypes = {
  online: PropTypes.bool.isRequired,
  onChange: PropTypes.func.isRequired,
  hasNumber: PropTypes.bool.isRequired,
  showSpinner: PropTypes.bool.isRequired,
  canBuyNumbers: PropTypes.bool.isRequired,
  toggleBuyModal: PropTypes.func.isRequired,
  setOnAddNumbers: PropTypes.func.isRequired,
  dynamicCallerId: PropTypes.bool.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  values: PropTypes.instanceOf(Object).isRequired,
  sourceablesSearchParams: PropTypes.instanceOf(Object).isRequired,
  sourceablesSearchConfig: PropTypes.instanceOf(Object).isRequired
};

export default Source;
