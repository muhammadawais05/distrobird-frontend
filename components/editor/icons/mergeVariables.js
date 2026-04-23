import PropTypes from "prop-types";
import { connect } from "react-redux";
import debounce from "lodash/debounce";
import { Fragment, useState, useEffect, useCallback, useMemo } from "react";

import getPath from "../../../config/url";
import { useWithSWR } from "../../swr/withSWR";
import { humanize } from "../../../lib/object";
import Dropdown from "../../dropdowns/dropdown";
import { getMergeVariables } from "../../../actions/mergeVariables";

const EditorVariables = ({ auth, online, callback, getMergeVariables, mergeVariablesParams }) => {
  const [data, setData] = useState({});
  const [params, setParams] = useState({ ...mergeVariablesParams });
  const [searchTerm, setSearchTerm] = useState("");

  const handleSearch = useCallback(
    (inputValue) => setParams({ ...mergeVariablesParams, data_key_name: inputValue }),
    [mergeVariablesParams]
  );

  const debounceHandleSearch = useCallback(debounce(handleSearch, 300), [handleSearch]);

  const handleInputChange = (event) => {
    const inputValue = event.target.value;
    setSearchTerm(inputValue);
    debounceHandleSearch(inputValue);
  };

  const baseUrl = useMemo(() => {
    return auth.organization?.id
      ? getPath("mergeVariablesPath", {
          organization_id: auth.organization.id
        }).route
      : "";
  }, [auth.organization?.id]);

  const { data: mergeVariableData } = useWithSWR({
    auth,
    online,
    params,
    baseUrl,
    fetcher: getMergeVariables
  });

  useEffect(() => {
    const collection = {};
    Object.values(mergeVariableData?.merge_variable || {}).forEach((item) => {
      if (!collection[item.attributes.category]) collection[item.attributes.category] = [];
      // NOTE: we don't want to use line_type as a variable
      if (item.attributes.data_key_name !== "line_type") collection[item.attributes.category].push(item);
    });
    setData(collection);
  }, [mergeVariableData?.merge_variable, setData]);

  return (
    <div className="level-item">
      <div className="dropdown is-up">
        <Dropdown
          Trigger={({ onClick }) => (
            <div
              onClick={onClick}
              data-tip="Insert&nbsp;variable"
              className="options-icon-wrapper qtip tip-top dropdown-trigger"
            >
              <i className="fas fa-hashtag options-icon" />
            </div>
          )}
          Child={({ closeDropdown }) => (
            <div className="dropdown-content">
              <div className="dropdown-item head">
                <div className="level">
                  <div className="level-left">
                    <div className="level-item">
                      <h2 className="level-header">Merge variables</h2>
                    </div>
                  </div>
                </div>
              </div>
              <hr className="dropdown-divider" />
              <div className="dropdown-menu-body">
                {Object.keys(data).map((category) => {
                  return (
                    <Fragment key={category}>
                      <div className="dropdown-item">
                        <b>{humanize(category)}</b>
                      </div>
                      {data[category].map((variable) => {
                        return (
                          <a
                            key={variable.id}
                            className="dropdown-item inline"
                            onClick={() => {
                              console.log(variable);
                              callback(variable);
                              closeDropdown();
                            }}
                          >
                            {humanize(variable.attributes.data_key_name)}{" "}
                            <span className="variable">{`{{${variable.attributes.data_key_name}}}`}</span>
                          </a>
                        );
                      })}
                    </Fragment>
                  );
                })}
              </div>
              <div className="dropdown-item">
                <div className="control has-icons-left has-icons-right">
                  <input
                    type="text"
                    value={searchTerm}
                    onChange={handleInputChange}
                    className="input search-field"
                    placeholder="Search merge variables"
                  />
                  <span className="icon is-small is-left search-icon">
                    <i className="fas fa-search" />
                  </span>
                </div>
              </div>
            </div>
          )}
          contentWrapperClassName="dropdown-menu merge-variables is-opened"
        />
      </div>
    </div>
  );
};

EditorVariables.propTypes = {
  online: PropTypes.bool.isRequired,
  callback: PropTypes.func.isRequired,
  getMergeVariables: PropTypes.func.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  mergeVariablesParams: PropTypes.instanceOf(Object).isRequired
};

export default connect(null, { getMergeVariables })(EditorVariables);
