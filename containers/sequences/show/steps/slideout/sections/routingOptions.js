import { Field } from "react-final-form";

import Image from "../../../../../../components/image";
import RadioInput from "../../../../../../components/inputs/radioInput";
import { routingOptions } from "../../../../../../lib/resourceUtil/campaign";
import tooltipIconImage from "../../../../../../public/images/tooltip-icon.svg";

const RoutingOptions = () => {
  return (
    <div className="input-group">
      <label className="input-label" htmlFor="routing-options">
        <div className="label-text">Routing options</div>
      </label>
      <div className="input-group">
        <div className="radio-button-group y-axis">
          {routingOptions.map((option) => (
            <div className="radio-button-wrapper" key={option.value}>
              <Field
                type="radio"
                name="routing_mode"
                value={option.value}
                component={RadioInput}
                className="radio-button"
                renderLabel={(onLabelClick) => (
                  <label onClick={onLabelClick} className="radio-button-label has-tooltip">
                    <span>{option.label}</span>
                    {option.toolTip ? (
                      <div className="tooltip-group">
                        <Image alt="tooltip icon" className="tooltip-icon" src={tooltipIconImage} />
                        <div className="tooltip-content">
                          {option.toolTip}
                          <div className="tooltip-content-ext" />
                        </div>
                      </div>
                    ) : null}
                  </label>
                )}
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default RoutingOptions;
