import Router from "next/router";
import PropTypes from "prop-types";
import { useState, useCallback } from "react";

import TemplatesList from "./list";
import getPath from "../../config/url";
import TemplatesHeader from "./header";
import DistroModal from "../../components/modal";
import { checkMemberCan } from "../common/can/member";
import { READ_TEMPLATES } from "../../config/ability/constants";
import TemplateFolderCreateModal from "../templateFolders/createModal";

const Templates = ({ auth, online, organizationStat }) => {
  const [showCreateFolderModal, setShowCreateFolderModal] = useState(false);

  const canReadTemplates = checkMemberCan({ auth, actions: [READ_TEMPLATES] });

  const toggleShowCreateFolderModal = useCallback(() => setShowCreateFolderModal(!showCreateFolderModal), [
    showCreateFolderModal
  ]);

  const templateFolderAfterCreate = useCallback(
    (response) => {
      const id = Object.keys(response.template_folder)[0];
      Router.push(
        getPath("showTemplateFolderPath", {
          id,
          organization_id: auth.organization.attributes.slug
        }).as
      );
    },
    [auth.organization?.attributes.slug]
  );

  const renderCreateTemplateFolderModal = useCallback(() => {
    return (
      <DistroModal modalClass="relay-modal" open={showCreateFolderModal} closeModal={toggleShowCreateFolderModal}>
        <TemplateFolderCreateModal
          auth={auth}
          online={online}
          afterCreate={templateFolderAfterCreate}
          toggleModal={toggleShowCreateFolderModal}
        />
      </DistroModal>
    );
  }, [auth, online, showCreateFolderModal, templateFolderAfterCreate, toggleShowCreateFolderModal]);

  return (
    <>
      {renderCreateTemplateFolderModal()}
      <section className="dashboard-wrapper">
        <TemplatesHeader auth={auth} online={online} />
        <TemplatesList
          auth={auth}
          online={online}
          canReadTemplates={canReadTemplates}
          organizationStat={organizationStat}
          triggerCreateTemplateFolder={toggleShowCreateFolderModal}
        />
      </section>
    </>
  );
};

Templates.propTypes = {
  online: PropTypes.bool.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  organizationStat: PropTypes.instanceOf(Object).isRequired
};

export default Templates;
