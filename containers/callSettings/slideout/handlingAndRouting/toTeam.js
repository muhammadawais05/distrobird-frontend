import PropTypes from "prop-types";
import { useRef } from "react";
import { Field } from "react-final-form";

import TeamsSearch from "../../../teams/teamsSearch";
import RadioInput from "../../../../components/inputs/radioInput";
import AnimationWrapper from "../../../common/animations/animationWrapper";
import CollapsibleWrapper from "../../../common/animations/collapsibleWrapper";

const ToTeam = ({ values, name, auth, online, disabled, callableId }) => {
  const action = useRef("to_another_team");
  const teamSearchParams = useRef({
    team_id: callableId,
    type: "for_not_current_team"
  });

  return (
    <>
      <div className="radio-button-wrapper">
        <Field
          name={name}
          type="radio"
          disabled={disabled}
          value={action.current}
          component={RadioInput}
          className="radio-button"
          label="Send to another team"
          labelClassName="radio-button-label"
        />
      </div>
      <AnimationWrapper>
        {values[name] === action.current && (
          <CollapsibleWrapper wrapperClassName="input-sub-group offset">
            <label className="input-label">
              <span className="label-text">Select a team</span>
            </label>
            <Field
              clearable
              searchable
              auth={auth}
              cacheOptions
              online={online}
              name="forward_team_id"
              component={TeamsSearch}
              params={teamSearchParams.current}
              validate={(selected) =>
                selected?.value ? undefined : "Required"
              }
            />
          </CollapsibleWrapper>
        )}
      </AnimationWrapper>
    </>
  );
};

ToTeam.defaultProps = { disabled: false };

ToTeam.propTypes = {
  disabled: PropTypes.bool,
  name: PropTypes.string.isRequired,
  online: PropTypes.bool.isRequired,
  callableId: PropTypes.number.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  values: PropTypes.instanceOf(Object).isRequired
};

export default ToTeam;
