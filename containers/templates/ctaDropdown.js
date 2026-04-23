import PropTypes from "prop-types";
import { useCallback } from "react";

import Portal from "../../components/portal";
import SuspenseComponent from "../../components/suspense";
import Dropdown from "../../components/dropdowns/dropdown";
import LineSkeleton from "../../components/skeletons/common/line";
import { TEMPLATES_HEADER_ACTIONS_NODE_ID } from "../../lib/resourceUtil/templates";

const TemplatesCtaDropdown = ({
  auth,
  templateFolder,
  templateFolderId,
  canCreateTemplate,
  triggerCreateTemplate,
  canEditTemplateFolder,
  canCreateTemplateFolder,
  canDeleteTemplateFolder,
  triggerEditTemplateFolder,
  triggerCreateTemplateFolder,
  triggerDeleteTemplateFolder
}) => {
  const renderDropdown = useCallback(() => {
    return (
      <Dropdown
        Trigger={({ onClick }) => {
          return (
            <button
              type="button"
              onClick={onClick}
              aria-haspopup="true"
              aria-controls="dropdown-menu3"
              className="button is-link dropdown-trigger"
            >
              <span>Actions</span>
              <span className="icon is-small">
                <i aria-hidden="true" className="fas fa-angle-down" />
              </span>
            </button>
          );
        }}
        Child={() => (
          <div className="dropdown-content">
            {canCreateTemplate && (
              <a
                className="dropdown-item"
                onClick={() => triggerCreateTemplate()}
              >
                Create template
              </a>
            )}
            {canCreateTemplateFolder && !templateFolderId && (
              <a
                className="dropdown-item"
                onClick={triggerCreateTemplateFolder}
              >
                Create folder
              </a>
            )}
            {!!templateFolderId && (
              <SuspenseComponent
                hasData
                auth={auth}
                data={templateFolder}
                skeleton={() => (
                  <>
                    <a className="dropdown-item">
                      <LineSkeleton width={130} height={22} />
                    </a>
                    <a className="dropdown-item">
                      <LineSkeleton width={130} height={22} />
                    </a>
                  </>
                )}
                component={() => (
                  <>
                    {canEditTemplateFolder && (
                      <a
                        className="dropdown-item"
                        onClick={triggerEditTemplateFolder}
                      >
                        Edit folder
                      </a>
                    )}
                    {canDeleteTemplateFolder && (
                      <a
                        className="dropdown-item"
                        onClick={triggerDeleteTemplateFolder}
                      >
                        Delete folder
                      </a>
                    )}
                  </>
                )}
              />
            )}
          </div>
        )}
        contentWrapperClassName="dropdown-menu sm-filter-options right is-opened"
      />
    );
  }, [
    auth,
    templateFolder,
    templateFolderId,
    canCreateTemplate,
    canEditTemplateFolder,
    triggerCreateTemplate,
    canCreateTemplateFolder,
    canDeleteTemplateFolder,
    triggerEditTemplateFolder,
    triggerCreateTemplateFolder,
    triggerDeleteTemplateFolder
  ]);

  return (
    <Portal childClass="dropdown" id={TEMPLATES_HEADER_ACTIONS_NODE_ID}>
      <SuspenseComponent
        auth={auth}
        component={() => renderDropdown()}
        skeleton={() => <LineSkeleton height={50} width={150} />}
      />
    </Portal>
  );
};

TemplatesCtaDropdown.defaultProps = {
  templateFolder: undefined,
  templateFolderId: undefined,
  triggerEditTemplateFolder: undefined,
  triggerCreateTemplateFolder: undefined,
  triggerDeleteTemplateFolder: undefined
};

TemplatesCtaDropdown.propTypes = {
  templateFolderId: PropTypes.string,
  triggerEditTemplateFolder: PropTypes.func,
  triggerDeleteTemplateFolder: PropTypes.func,
  triggerCreateTemplateFolder: PropTypes.func,
  templateFolder: PropTypes.instanceOf(Object),
  canCreateTemplate: PropTypes.bool.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  canEditTemplateFolder: PropTypes.bool.isRequired,
  triggerCreateTemplate: PropTypes.func.isRequired,
  canCreateTemplateFolder: PropTypes.bool.isRequired,
  canDeleteTemplateFolder: PropTypes.bool.isRequired
};

export default TemplatesCtaDropdown;
