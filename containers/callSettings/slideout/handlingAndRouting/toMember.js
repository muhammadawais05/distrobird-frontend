import PropTypes from "prop-types";
import { connect } from "react-redux";
import { useRef } from "react";
import { Field } from "react-final-form";

import MembersSearch from "../../../members/membersSearch";
import RadioInput from "../../../../components/inputs/radioInput";
import AnimationWrapper from "../../../common/animations/animationWrapper";
import CollapsibleWrapper from "../../../common/animations/collapsibleWrapper";

const ToMember = ({ values, name, auth, online, disabled }) => {
  const action = useRef("to_member");
  const memberSearchParams = useRef({ type: "for_org_members" });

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
          label="Send to a team member"
          labelClassName="radio-button-label"
        />
      </div>
      <AnimationWrapper>
        {values[name] === action.current && (
          <CollapsibleWrapper wrapperClassName="input-sub-group offset">
            <label className="input-label">
              <span className="label-text">Select a team member</span>
            </label>
            <Field
              clearable
              searchable
              auth={auth}
              cacheOptions
              online={online}
              component={MembersSearch}
              name="forward_org_member_id"
              params={memberSearchParams.current}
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

ToMember.defaultProps = { disabled: false };

ToMember.propTypes = {
  disabled: PropTypes.bool,
  name: PropTypes.string.isRequired,
  online: PropTypes.bool.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  values: PropTypes.instanceOf(Object).isRequired
};

export default connect(null, {})(ToMember);
