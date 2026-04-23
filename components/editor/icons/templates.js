import PropTypes from "prop-types";
import { connect } from "react-redux";
import debounce from "lodash/debounce";
import { useCallback, useMemo, useState } from "react";

import getPath from "../../../config/url";
import { useWithSWR } from "../../swr/withSWR";
import Dropdown from "../../dropdowns/dropdown";
import Timer from "../../../containers/common/timer";
import { getTemplates } from "../../../actions/templates";

const EditorTemplates = ({ auth, online, callback, editorType, getTemplates, templatesParams }) => {
  const [searchTerm, setSearchTerm] = useState("");
  const [params, setParams] = useState({ ...templatesParams, template_type: editorType });

  const handleSearch = useCallback((inputValue) => setParams({ ...params, name: inputValue }), [params]);

  const debounceHandleSearch = useCallback(debounce(handleSearch, 300), [handleSearch]);

  const handleInputChange = (event) => {
    const inputValue = event.target.value;
    setSearchTerm(inputValue);
    debounceHandleSearch(inputValue);
  };

  const baseUrl = useMemo(() => {
    return auth.organization?.id
      ? getPath("templatesPath", {
          organization_id: auth.organization.id
        }).as
      : "";
  }, [auth.organization?.id]);

  const { data } = useWithSWR({
    auth,
    online,
    params,
    baseUrl,
    fetcher: getTemplates
  });

  return (
    <div className="level-item">
      <div className="dropdown is-up">
        <Dropdown
          Trigger={({ onClick }) => (
            <Timer countTo={3}>
              {(counting) => (
                <div
                  onClick={onClick}
                  data-tip="Templates"
                  className={`options-icon-wrapper qtip tip-top dropdown-trigger ${counting ? "show" : ""}`}
                >
                  <i className="far fa-file-alt options-icon" />
                </div>
              )}
            </Timer>
          )}
          Child={({ closeDropdown }) => (
            <div className="dropdown-content">
              <div className="dropdown-item head">
                <div className="level">
                  <div className="level-left">
                    <div className="level-item">
                      <h2 className="level-header">Templates</h2>
                    </div>
                  </div>
                  <div className="level-right">
                    <div className="level-item">
                      <button type="button" className="button is-small is-outlined is-rounded">
                        Manage
                      </button>
                    </div>
                    <div className="level-item">
                      <button className="button is-small is-link" type="button">
                        Create
                      </button>
                    </div>
                  </div>
                </div>
              </div>
              <hr className="dropdown-divider" />
              <div className="dropdown-menu-body">
                {/*
                      // TODO need to show No templates view
                      // TODO also test that email templates with inline images show up well
                   */}
                {Object.values(data?.template || {}).map((template) => {
                  return (
                    <a
                      key={template.id}
                      onClick={() => {
                        callback(template);
                        closeDropdown();
                      }}
                      className="dropdown-item team-member-link-block"
                    >
                      <div className="level">
                        <div className="level-left">
                          <div className="level-item macro-title">{template.attributes.name}</div>
                        </div>
                        <div className="level-right">
                          <div className="level-item macro-preview">
                            {template.attributes.template_type === "sms" ? (
                              <>{template.attributes.body}</>
                            ) : (
                              <div
                                dangerouslySetInnerHTML={{
                                  __html: template.attributes.plain_body
                                }}
                              />
                            )}
                          </div>
                        </div>
                      </div>
                    </a>
                  );
                })}
              </div>
              <div className="dropdown-item">
                <div className="control has-icons-left has-icons-right">
                  {/*
                      // TODO extract this to separate component in same file
                   */}
                  <input
                    type="text"
                    value={searchTerm}
                    onChange={handleInputChange}
                    className="input search-field"
                    placeholder="Search saved templates"
                  />
                  <span className="icon is-small is-left search-icon">
                    <i className="fas fa-search" />
                  </span>
                </div>
              </div>
            </div>
          )}
          contentWrapperClassName="dropdown-menu macros is-opened"
        />
      </div>
    </div>
  );
};

EditorTemplates.defaultProps = {
  templatesParams: {
    per_page: 5,
    type: "for_like_name"
  }
};

EditorTemplates.propTypes = {
  online: PropTypes.bool.isRequired,
  callback: PropTypes.func.isRequired,
  getTemplates: PropTypes.func.isRequired,
  editorType: PropTypes.string.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  templatesParams: PropTypes.instanceOf(Object)
};

export default connect(null, { getTemplates })(EditorTemplates);
