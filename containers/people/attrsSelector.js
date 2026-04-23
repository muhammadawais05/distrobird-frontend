import PropTypes from "prop-types";
import { connect } from "react-redux";
import { useRef, useMemo, useState, useEffect } from "react";

import getPath from "../../config/url";
import Image from "../../components/image";
import { showMember } from "../../actions/members";
import { useWithSWR } from "../../components/swr/withSWR";
import Dropdown from "../../components/dropdowns/dropdown";
import { ALL_RESERVED_ATTRIBUTES } from "../../config/form";
import { getMergeVariables } from "../../actions/mergeVariables";
import PeopleAttributesSettings from "../memberSettings/peopleAttributes";
import moreHorizontalImage from "../../public/images/more-horizontal.png";

const MEMBER_PARAMS = { type: "for_people_settings" };

const MERGE_VARIABLE_PARAMS = {
  cursor: "",
  per_page: "all",
  type: "for_people_attrs",
  category: ["people", "channels"]
};

const PeopleAttributes = ({
  auth,
  online,
  showMember,
  getMergeVariables,
  setAttrsToDisplay,
  setResourceFilters,
  setPeopleMergeVariablesByDataKey
}) => {
  const peopleMergeVariablesByDataKey = useRef({});

  const [variables, setVariables] = useState([]);

  const showMemberBaseUrl = useMemo(() => {
    if (auth.member?.id && auth.organization?.id) {
      return getPath("showMemberPath", {
        id: auth.member.id,
        organization_id: auth.organization.id
      }).as;
    }

    return "";
  }, [auth.member?.id, auth.organization?.id]);

  const mergeVariablesBaseUrl = useMemo(() => {
    if (auth.organization?.id) {
      return getPath("mergeVariablesPath", {
        organization_id: auth.organization.id
      }).route;
    }

    return "";
  }, [auth.organization?.id]);

  const { data: mergeVariableData } = useWithSWR({
    auth,
    online,
    fetcher: getMergeVariables,
    params: MERGE_VARIABLE_PARAMS,
    baseUrl: mergeVariablesBaseUrl
  });

  const { data: memberData } = useWithSWR({
    auth,
    online,
    fetcher: showMember,
    params: MEMBER_PARAMS,
    baseUrl: showMemberBaseUrl
  });

  useEffect(() => {
    if (mergeVariableData?.merge_variable) {
      const resourceFilters = [];

      // NOTE: we stringify deep nested objects as qs as issues parsing it. see utilities controllers
      peopleMergeVariablesByDataKey.current = Object.values(mergeVariableData.merge_variable).reduce((acc, value) => {
        resourceFilters.push({
          icon: "UserIcon",
          resource: value.attributes.category,
          data_type: value.attributes.data_type,
          resource_name: value.attributes.category,
          data_key_name: value.attributes.data_key_name,
          relation: JSON.stringify(value.attributes.config.relation),
          data_key: value.attributes.data_key || value.attributes.data_key_name, // Some channels attrs like email/phone number have different data key and name
          additional_columns: JSON.stringify(value.attributes.config.additional_columns)
        });

        // skip email, phone number, line type, first_name and last_name
        // all these attrs are already shown except line type which can't be displayed here
        if (value.attributes.category === "people" && !ALL_RESERVED_ATTRIBUTES[value.attributes.data_key_name])
          acc[value.attributes.data_key_name] = value;

        return acc;
      }, {});
      setResourceFilters(resourceFilters);
      setPeopleMergeVariablesByDataKey(peopleMergeVariablesByDataKey.current);
    }
  }, [setResourceFilters, setPeopleMergeVariablesByDataKey, mergeVariableData?.merge_variable]);

  useEffect(() => {
    if (memberData?.member && mergeVariableData?.merge_variable) {
      const attrsToDisplay = memberData.member[auth.member.id].attributes.settings.people_attributes || [];

      const attrs = [];
      const selectedAttrsObj = {};

      // attributes user already selected to view and are still available
      attrsToDisplay.forEach((attr) => {
        selectedAttrsObj[attr] = true;
        if (peopleMergeVariablesByDataKey.current[attr]) attrs.push({ attr, selected: true });
      });

      // everything else - people attributes not already selected
      Object.keys(peopleMergeVariablesByDataKey.current).forEach((attr) => {
        if (!selectedAttrsObj[attr]) attrs.push({ attr, selected: false });
      });
      setVariables(attrs);
      setAttrsToDisplay(attrsToDisplay);
    }
  }, [auth.member?.id, setAttrsToDisplay, memberData?.member, mergeVariableData?.merge_variable]);

  return (
    <>
      {variables.length > 0 && (
        <Dropdown
          Child={({ closeDropdown }) => (
            <PeopleAttributesSettings
              auth={auth}
              online={online}
              close={closeDropdown}
              initialVariables={variables}
              setInitialVariables={setVariables}
              setAttrsToDisplay={setAttrsToDisplay}
            />
          )}
          Trigger={({ onClick }) => (
            <button
              type="button"
              onClick={onClick}
              className="btn-more"
              aria-haspopup="true"
              aria-controls="dropdown-menu3"
            >
              <Image src={moreHorizontalImage} alt="" />
            </button>
          )}
          contentWrapperClassName="dropdown-menu lg-filter-options is-opened right"
        />
      )}
    </>
  );
};

PeopleAttributes.propTypes = {
  online: PropTypes.bool.isRequired,
  showMember: PropTypes.func.isRequired,
  getMergeVariables: PropTypes.func.isRequired,
  setAttrsToDisplay: PropTypes.func.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  setResourceFilters: PropTypes.func.isRequired,
  setPeopleMergeVariablesByDataKey: PropTypes.func.isRequired
};

export default connect(null, { showMember, getMergeVariables })(PeopleAttributes);
