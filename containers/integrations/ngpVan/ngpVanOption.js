import PropTypes from "prop-types";
import { connect } from "react-redux";
import { useRef, useState } from "react";

import getPath from "../../../config/url";
import NgpVanIntegrationModal from "./createModal";
import DistroModal from "../../../components/modal";
import NgpVanEditIntegrationModal from "./editModal";
import WithSWR from "../../../components/swr/withSWR";
import SuspenseComponent from "../../../components/suspense";
import ButtonSkeleton from "../../../components/skeletons/common/line";
import getOrganizationIntegrations from "../../../actions/organizationIntegrations/getOrganizationIntegrations";

const NgpVanOptions = ({
  auth,
  online,
  integrationId,
  getOrganizationIntegrations
}) => {
  const [showEditModal, setEditModal] = useState(false);

  const mutate = useRef();
  const params = useRef({});
  const baseUrl = useRef("");
  const mutateResource = useRef();
  const organizationIntegrationData = useRef("");

  const setCallbacks = ({ mutateData, mutateDataResource }) => {
    mutate.current = mutateData;
    mutateResource.current = mutateDataResource;
  };

  const handleEditModal = () => {
    setEditModal(!showEditModal);
  };

  if (baseUrl.current === "" && auth.organization?.id) {
    baseUrl.current = getPath("organizationIntegrationsPath", {
      organization_id: auth.organization.id
    }).as;
    params.current = { integration_id: integrationId };
  }

  const setIntegrationData = (e, data) => {
    organizationIntegrationData.current = data;
    handleEditModal();
  };

  const renderButtonSkeleton = () => {
    return <ButtonSkeleton width={150} height={30} />;
  };

  const renderButton = (data) => {
    return data?.organization_integration === undefined ? (
      <NgpVanIntegrationModal
        auth={auth}
        online={online}
        mutate={mutate.current}
        integration_id={integrationId}
      />
    ) : (
      <button
        type="button"
        onClick={(e) => setIntegrationData(e, data?.organization_integration)}
        className="button is-outlined"
      >
        Edit Integration
      </button>
    );
  };

  const renderNgpVanEditIntegrationModal = () => {
    return (
      <DistroModal
        open={showEditModal}
        closeModal={handleEditModal}
        modalClass="integrations-modal relay-modal"
      >
        <NgpVanEditIntegrationModal
          online={online}
          mutate={mutate.current}
          handleEditModal={handleEditModal}
          mutateResource={mutateResource.current}
          organizationIntegrationData={organizationIntegrationData.current}
        />
      </DistroModal>
    );
  };

  return (
    <>
      <WithSWR
        auth={auth}
        online={online}
        params={params.current}
        baseUrl={baseUrl.current}
        setCallbacks={setCallbacks}
        fetcher={getOrganizationIntegrations}
      >
        {({ data }) => {
          return (
            <SuspenseComponent
              hasData
              auth={auth}
              data={data}
              component={renderButton}
              skeleton={renderButtonSkeleton}
            />
          );
        }}
      </WithSWR>
      {renderNgpVanEditIntegrationModal()}
    </>
  );
};

NgpVanOptions.propTypes = {
  online: PropTypes.bool.isRequired,
  integrationId: PropTypes.number.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  getOrganizationIntegrations: PropTypes.func.isRequired
};

export default connect(null, { getOrganizationIntegrations })(NgpVanOptions);
