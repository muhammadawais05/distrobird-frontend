import PropTypes from "prop-types";
import { RuleBuilder } from "filter-rule-builder";
import { useRef, useMemo, useCallback } from "react";

import UserIcon from "./icons/userIcon";
import EarthIcon from "./icons/earthIcon";
import CalendarIcon from "./icons/calendarIcon";
import { getRuleBuilderOperators } from "./operators";

import "filter-rule-builder/dist/main.css";

const EMPTY_ARRAY = [];

const RuleBuilderComponent = ({ events, actions, onChange, attributes, initialRules, attributesByKey }) => {
  // NOTE: on initialize, there will be no selectedEventId so attempt to use initialRules event id
  const selectedEventId = useRef(initialRules?.[0]?.events?.[0]?.resourceEventId);

  // console.log(initialRules?.[2]?.actionValue, "rule");

  const handleChange = useCallback(
    (rules, isValid) => {
      console.log(rules);
      selectedEventId.current = rules[0]?.events?.[0]?.resourceEventId;
      onChange(rules, isValid);
    },
    [onChange]
  );

  const actionProvider = useMemo(
    () => ({
      getActions: () => actions[selectedEventId.current] || []
    }),
    [actions]
  );

  const eventProvider = useMemo(() => ({ getEvents: () => events }), [events]);

  const attributeProvider = useMemo(() => {
    return {
      getFilterOperators: getRuleBuilderOperators,
      getIcons: () => [
        { key: "UserIcon", component: UserIcon },
        { key: "EarthIcon", component: EarthIcon },
        { key: "CalendarIcon", component: CalendarIcon }
      ],
      getAttribute: (attributeKey, resourceKey, name) => attributesByKey[`${resourceKey}-${attributeKey}-${name}`],
      getAttributes: () => attributes[selectedEventId.current] || []
    };
  }, [attributes, attributesByKey]);

  return (
    <RuleBuilder
      onChange={handleChange}
      eventProvider={eventProvider}
      actionProvider={actionProvider}
      state={initialRules || EMPTY_ARRAY} // NOTE: handle nulls too
      attributeProvider={attributeProvider}
    />
  );
};

RuleBuilderComponent.defaultProps = {
  initialRules: undefined
};

RuleBuilderComponent.propTypes = {
  onChange: PropTypes.func.isRequired,
  initialRules: PropTypes.instanceOf(Object),
  events: PropTypes.instanceOf(Array).isRequired,
  actions: PropTypes.instanceOf(Object).isRequired,
  attributes: PropTypes.instanceOf(Object).isRequired,
  attributesByKey: PropTypes.instanceOf(Object).isRequired
};

export default RuleBuilderComponent;
