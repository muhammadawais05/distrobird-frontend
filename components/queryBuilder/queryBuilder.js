import PropTypes from "prop-types";
import { useRef, useState, useEffect, useCallback, useMemo } from "react";
import { ExpressionBuilder } from "@relay_team/filter-expression-builder";

import UserIcon from "./icons/userIcon";
import EarthIcon from "./icons/earthIcon";
import SuspenseComponent from "../suspense";
import CalendarIcon from "./icons/calendarIcon";
import { getQueryBuilderOperators } from "./operators";

import "@relay_team/filter-expression-builder/dist/main.css";
import LoadingLineSkeleton from "../skeletons/common/loadingLineSkeleton";

const DEFAULT_FILTERS = { connector: "and", filterGroups: [] };

// TODO check deps when we fix eslint issue

const QueryBuilder = ({ auth, onChange, attributes, loadingData, initialFilters }) => {
  // NOTE: needed because ExpressionBuilder triggers update on initialize even before user has searched
  // this allows us to skip the initial change event until filters are passed in or selected
  const initialEventTriggered = useRef(false);

  const [formattedAttributes, setFormattedAttributes] = useState();
  const [attributesByResourceDataKey, setAttributesByResourceDataKey] = useState();

  // NOTE: Ensure this runs once as query filter doesn't handle filter changes well after mount
  useEffect(() => {
    if (!loadingData && attributes.length && !formattedAttributes) {
      const attrsByResourceDataKey = {};
      const attrs = attributes.map((attribute) => {
        const attr = {
          iconKey: attribute.icon,
          relation: attribute.relation,
          dataType: attribute.data_type,
          dateType: attribute.date_type,
          name: attribute.data_key_name,
          operators: attribute.operators,
          resourceKey: attribute.resource,
          attributeKey: attribute.data_key,
          valueFormat: attribute.value_format,
          resourceName: attribute.resource_name,
          additionalColumns: attribute.additional_columns
        };
        attrsByResourceDataKey[`${attribute.resource}-${attribute.data_key}-${attribute.data_key_name}`] = attr;
        return attr;
      });
      setAttributesByResourceDataKey(attrsByResourceDataKey);
      setFormattedAttributes(attrs);
    }
  }, [loadingData, attributes, formattedAttributes]);

  // NOTE: provides definitions of attributes and filter operators at run-time
  const attributeProvider = useMemo(() => {
    return {
      getIcons: () => [
        { key: "UserIcon", component: UserIcon },
        { key: "EarthIcon", component: EarthIcon },
        { key: "CalendarIcon", component: CalendarIcon }
      ],
      getAttributes: () => formattedAttributes,
      getFilterOperators: getQueryBuilderOperators,
      getAttribute: (attributeKey, resourceKey, name) =>
        attributesByResourceDataKey[`${resourceKey}-${attributeKey}-${name}`]
    };
  }, [formattedAttributes, attributesByResourceDataKey]);

  const handleChange = useCallback(
    (e, isValid) => {
      // setState(e);
      // setIsValid(isValid);

      if (initialEventTriggered.current) {
        onChange({ params: { filters: e }, validFilters: isValid });
      } else {
        initialEventTriggered.current = true;
      }
    },
    [onChange]
  );

  const renderLoadingLineSkeleton = useCallback(() => <LoadingLineSkeleton />, []);

  const renderQueryBuilder = useCallback(
    (queryFilters) => {
      return (
        <ExpressionBuilder
          onChange={handleChange}
          attributeProvider={attributeProvider}
          state={Object.keys(queryFilters).length ? queryFilters : DEFAULT_FILTERS}
        />
      );
    },
    [handleChange, attributeProvider]
  );

  return (
    <>
      <SuspenseComponent
        hasData
        auth={auth}
        component={renderQueryBuilder}
        skeleton={renderLoadingLineSkeleton}
        data={formattedAttributes ? initialFilters : undefined}
      />

      {/*<pre style={{ width: "500px", marginTop: "50px" }}>
        <div>Is Valid: {isValid ? "true" : "false"}</div>
        JSON.stringify(state, null, 2)
      </pre>*/}
    </>
  );
};

QueryBuilder.defaultProps = {
  attributes: [],
  auth: undefined,
  initialFilters: DEFAULT_FILTERS
};

QueryBuilder.propTypes = {
  auth: PropTypes.instanceOf(Object),
  onChange: PropTypes.func.isRequired,
  loadingData: PropTypes.bool.isRequired,
  attributes: PropTypes.instanceOf(Array),
  initialFilters: PropTypes.instanceOf(Object)
};

export default QueryBuilder;
