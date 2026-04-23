import PropTypes from "prop-types";

import withUser from "../../../../containers/hocs/withUser";
import MainLayout from "../../../../components/layout/dashboard";
import TemplateFolderShow from "../../../../containers/templateFolders/show";
import TemplatesSidebar from "../../../../containers/common/templatesSidebar/index";

import settings from "../../../../components/css/settings";
import relayForms from "../../../../components/css/relay-forms";
import relayTables from "../../../../components/css/relay-tables";
import TemplatesProvider from "../../../../components/contexts/templates";

const Component = ({ online, auth, organizationStat }) => {
  return (
    <MainLayout auth={auth} title="Template Folder" online={online}>
      <TemplatesProvider>
        <TemplatesSidebar
          auth={auth}
          online={online}
          organizationStat={organizationStat}
        />
        <TemplateFolderShow
          auth={auth}
          online={online}
          organizationStat={organizationStat}
        />
      </TemplatesProvider>
      <style jsx>{relayTables}</style>
      <style jsx>{relayForms}</style>
      <style jsx>{settings}</style>
    </MainLayout>
  );
};

Component.propTypes = {
  online: PropTypes.bool.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  organizationStat: PropTypes.instanceOf(Object).isRequired
};

export default withUser(Component);
