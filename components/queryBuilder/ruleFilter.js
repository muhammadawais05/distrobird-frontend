import PropTypes from "prop-types";
import { connect } from "react-redux";
import { useCallback, useState, useRef, useEffect } from "react";

import Image from "../image";
import getPath from "../../config/url";
import RuleBuilder from "./ruleBuilder";
import getActionComponent from "./actions";
import SuspenseComponent from "../suspense";
import { useWithSWR } from "../swr/withSWR";
import { NO_FOCUS_REVALIDATION } from "../../config/swr";
import { getMergeVariables } from "../../actions/mergeVariables";
import getResourceEvents from "../../actions/utilities/getResourceEvents";
import { mergeVariablesParams, mergeVariableToBulderAttr } from "../../lib/resourceUtil/people";
import spinnerImage from "../../public/images/spinner.gif";

const RuleFilter = ({
  auth,
  busy,
  blobs,
  online,
  canEdit,
  loading,
  ruleData,
  setRules,
  setIsValid,
  mutateRule,
  initialRules,
  getMergeVariables,
  getResourceEvents,
  resourceEventParams
}) => {
  const attributesByKey = useRef({});

  const [ruleBuilderKey, setRuleBuilderKey] = useState(1); // TODO wait for Bogdan's update

  const [events, setEvents] = useState();
  const [actions, setActions] = useState();
  const [attributes, setAttributes] = useState();

  const mergeVariablesBaseUrl = useRef("");
  const baseUrl = useRef(getPath("getResourceEventsPath").as);

  if (mergeVariablesBaseUrl.current === "" && auth.organization?.id) {
    mergeVariablesBaseUrl.current = getPath("mergeVariablesPath", {
      organization_id: auth.organization.id
    }).route;
  }

  const fetchOn = () => {
    if (canEdit && auth.organization?.id) return true;

    throw new Error("cannot edit workflow");
  };

  const { data } = useWithSWR({
    auth,
    online,
    fetchOn,
    baseUrl: baseUrl.current,
    fetcher: getResourceEvents,
    params: resourceEventParams,
    config: NO_FOCUS_REVALIDATION
  });

  const { data: mergeVariablesData } = useWithSWR({
    auth,
    online,
    fetcher: getMergeVariables,
    params: mergeVariablesParams,
    config: NO_FOCUS_REVALIDATION,
    baseUrl: mergeVariablesBaseUrl.current
  });

  const onRuleChange = useCallback(
    (newRules, valid) => {
      setRules(newRules);
      setIsValid(valid);
    },
    [setIsValid, setRules]
  );

  const renderView = useCallback(
    () => (
      <>
        <div className="table-wrapper">
          <div className="rule-builder-wrapper">
            <RuleBuilder
              auth={auth}
              events={events}
              actions={actions}
              key={ruleBuilderKey}
              onChange={onRuleChange}
              attributes={attributes}
              initialRules={initialRules}
              attributesByKey={attributesByKey}
            />
          </div>
        </div>
        {busy && <div className="rules-overlay" />}
      </>
    ),
    [auth, busy, events, actions, attributes, initialRules, onRuleChange, ruleBuilderKey]
  );

  const renderSkeleton = useCallback(
    () => (
      <div className="table-wrapper is-loading">
        <Image alt="svgImg" width="80" src={spinnerImage} />
        <br />
        <div>
          <span>Loading... please wait!</span>
        </div>
      </div>
    ),
    []
  );

  const buildRuleBuilderAttr = useCallback((attribute) => {
    const obj = {
      attributeId: attribute.id,
      iconKey: attribute.attributes.icon,
      relation: attribute.attributes.relation,
      dataType: attribute.attributes.data_type,
      dateType: attribute.attributes.date_type,
      name: attribute.attributes.data_key_name,
      operators: attribute.attributes.operators,
      resourceKey: attribute.attributes.resource,
      attributeKey: attribute.attributes.data_key, // todo should we have  || item.attributes.data_key_name .. would only be needed for channels/people attrs..
      valueFormat: attribute.attributes.value_format,
      resourceName: attribute.attributes.resource_name,
      additionalColumns: attribute.attributes.additional_columns
    };

    attributesByKey.current[`${attribute.resource}-${attribute.data_key}-${attribute.data_key_name}`] = obj;
    return obj;
  }, []);

  // NOTE: useEffect order matters since key needs to be reset only after all data is built
  useEffect(() => {
    if (data && mergeVariablesData && blobs) {
      const actionsObj = {};
      const attributesObj = {};
      const variablesBuilderAttrs = (mergeVariablesData.data?.data || {}).map((variable) =>
        mergeVariableToBulderAttr(variable)
      );
      const eventsArr = Object.values(data.resource_event).map((re) => {
        re.attributes.resource_event_action_ids.forEach((id) => {
          const actionId = data.resource_event_action[id].attributes.resource_action_id;
          const resourceAction = data.resource_action[actionId];
          if (!actionsObj[re.id]) actionsObj[re.id] = [];

          actionsObj[re.id].push({
            metadata: { actionId }, // todo Bogdan needs to add this
            component: getActionComponent(
              auth,
              resourceAction.attributes.name,
              online,
              ruleData,
              blobs,
              mutateRule,
              re
            ),
            name: resourceAction.attributes.name
          });
        });

        re.attributes.resource_event_attribute_ids.forEach((id) => {
          const attributeId = data.resource_event_attribute[id].attributes.resource_attribute_id;
          const resourceAttribute = data.resource_attribute[attributeId];
          if (!attributesObj[re.id]) attributesObj[re.id] = [];
          attributesObj[re.id].push(buildRuleBuilderAttr(resourceAttribute));
        });

        if (re.attributes.has_people) {
          attributesObj[re.id] = [...(attributesObj[re.id] || []), ...variablesBuilderAttrs];
        }

        return {
          name: re.attributes.name,
          groupName: re.attributes.group_name,
          resourceEventId: parseInt(re.id, 10)
        };
      });

      setEvents(eventsArr);
      setActions(actionsObj);
      setAttributes(attributesObj);
    }
  }, [data, auth, blobs, online, ruleData, mutateRule, mergeVariablesData, buildRuleBuilderAttr]);

  // TODO remove when we confirm reactive state of builder with Bogdan
  console.log(blobs, "blobs 1");

  // useEffect(() => {
  //   if (initialRules && blobs) {
  //     setRules(initialRules);
  //     // NOTE: This remounts the rule bulder the first time. can avoid this later.
  //     setRuleBuilderKey((num) => num + 1);
  //   }
  // }, [blobs, initialRules, setRules]);

  const suspenseData = loading ? undefined : ruleData && blobs && attributes && events && actions;

  return <SuspenseComponent hasData auth={auth} data={suspenseData} component={renderView} skeleton={renderSkeleton} />;
};

RuleFilter.defaultProps = {
  blobs: undefined,
  ruleData: undefined,
  initialRules: undefined,
  resourceEventParams: {}
};

RuleFilter.propTypes = {
  busy: PropTypes.bool.isRequired,
  online: PropTypes.bool.isRequired,
  loading: PropTypes.bool.isRequired,
  canEdit: PropTypes.bool.isRequired,
  blobs: PropTypes.instanceOf(Object),
  setRules: PropTypes.func.isRequired,
  mutateRule: PropTypes.func.isRequired,
  setIsValid: PropTypes.func.isRequired,
  ruleData: PropTypes.instanceOf(Object),
  initialRules: PropTypes.instanceOf(Array),
  getResourceEvents: PropTypes.func.isRequired,
  getMergeVariables: PropTypes.func.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  resourceEventParams: PropTypes.instanceOf(Object)
};

export default connect(null, { getResourceEvents, getMergeVariables })(RuleFilter);
