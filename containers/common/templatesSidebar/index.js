import PropTypes from "prop-types";
import { connect } from "react-redux";
import { useMemo, useCallback } from "react";

import getPath from "../../../config/url";
import { checkMemberCan } from "../can/member";
import AsyncSidebarBox from "../../../components/sideBarBoxes/asyncSidebarBox";
import RegularSideBarBox from "../../../components/sideBarBoxes/regularSidebarBox";
import { useTemplatesDispatchContext } from "../../../components/contexts/templates";
import getTemplateFolders from "../../../actions/templateFolders/getTemplateFolders";
import { READ_TEMPLATES, READ_TEMPLATE_FOLDERS } from "../../../config/ability/constants";
import CompanyHeaderSideBarBox from "../../../components/sideBarBoxes/companyHeaderSidebarBox";

const READ_TEMPLATES_ACTIONS = [READ_TEMPLATES];
const READ_TEMPLATE_FOLDER_ACTIONS = [READ_TEMPLATE_FOLDERS];

const TemplatesSidebars = ({ auth, online, organizationStat, getTemplateFolders }) => {
  const templatesDispatch = useTemplatesDispatchContext();

  const baseUrl = useMemo(() => {
    if (auth.organization?.id) {
      return getPath("templateFoldersPath", {
        organization_id: auth.organization.id
      }).as;
    }
    return "";
  }, [auth.organization?.id]);

  const emptyState = () => <></>;

  const canReadTemplates = auth.member
    ? checkMemberCan({
        auth,
        actions: READ_TEMPLATES_ACTIONS
      })
    : true;

  const canReadTemplateFolders = auth.member
    ? checkMemberCan({
        auth,
        actions: READ_TEMPLATE_FOLDER_ACTIONS
      })
    : true;

  const setCallbacks = useCallback(
    (payload) => {
      templatesDispatch({ payload, type: "SET_CALLBACKS" });
    },
    [templatesDispatch]
  );

  return (
    <nav className="sub-sidebar">
      <CompanyHeaderSideBarBox auth={auth} online={online} />

      <div className="menu-links-wrapper">
        {canReadTemplates && (
          <RegularSideBarBox
            auth={auth}
            resourceItems={[
              {
                name: "All",
                count: organizationStat.templates_count === undefined ? null : organizationStat.templates_count,
                ...getPath("templatesPath", {
                  organization_id: auth.organization?.attributes?.slug
                })
              }
            ]}
          />
        )}
        {canReadTemplateFolders && (
          <AsyncSidebarBox
            auth={auth}
            online={online}
            title="Folders"
            baseUrl={baseUrl}
            emptyState={emptyState}
            resourceNameColumn="name"
            setCallbacks={setCallbacks}
            resourceName="template_folder"
            pathname="showTemplateFolderPath"
            resourceLoader={getTemplateFolders}
            organizationStat={organizationStat}
            resourceCountColumn="templates_count"
          />
        )}
      </div>
    </nav>
  );
};

TemplatesSidebars.propTypes = {
  online: PropTypes.bool.isRequired,
  getTemplateFolders: PropTypes.func.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  organizationStat: PropTypes.instanceOf(Object).isRequired
};

export default connect(null, { getTemplateFolders })(TemplatesSidebars);
