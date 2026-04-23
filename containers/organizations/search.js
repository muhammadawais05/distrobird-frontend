import PropTypes from "prop-types";
import { connect } from "react-redux";
import debounce from "lodash/debounce";
import { Field } from "react-final-form";
import { useCallback } from "react";

import getPath from "../../config/url";
import { stringifyUrlAndParams } from "../../lib/object";
import getOrganizations from "../../actions/organizations/getOrganizations";
import AsyncSelectInput from "../../components/inputs/selectInput/asyncSelectInput";

const placeholder = "Search by organization name";

const OrganizationSearch = ({
  name,
  type,
  online,
  validate,
  getOrganizations,
  handleOptionSelect
}) => {
  const handleInputChange = useCallback(
    debounce((value, callback) => {
      if (!online) return;

      const inputValue = value.trim();
      if (inputValue.length) {
        const params = {
          type,
          name: value
        };
        const url = stringifyUrlAndParams(
          getPath("organizationsPath").as,
          params
        );
        getOrganizations(url)
          .then(response => {
            callback(
              Object.values(response.organization || {}).map(
                org => org.attributes
              )
            );
          })
          .catch(() => callback([]));
      } else {
        callback([]);
      }
    }, 300),
    []
  );

  return (
    <Field
      clearable
      searchable
      name={name}
      validate={validate}
      className="select-option"
      render={({ input, meta }) => (
        <AsyncSelectInput
          clearable
          searchable
          meta={meta}
          input={input}
          placeholder={placeholder}
          getOptionValue={org => org.id}
          loadOptions={handleInputChange}
          getOptionLabel={org => org.name}
          onChange={option => handleOptionSelect(option, input.onChange)}
        />
      )}
    />
  );
};

OrganizationSearch.defaultProps = {
  type: "for_like_name",
  validate: () => undefined
};

OrganizationSearch.propTypes = {
  type: PropTypes.string,
  validate: PropTypes.func,
  online: PropTypes.bool.isRequired,
  name: PropTypes.string.isRequired,
  getOrganizations: PropTypes.func.isRequired,
  handleOptionSelect: PropTypes.func.isRequired
};

export default connect(
  null,
  { getOrganizations }
)(OrganizationSearch);
