import PropTypes from "prop-types";
import { connect } from "react-redux";
import { useRef, useState } from "react";

import getPath from "../../../config/url";
import CREDS from "../../../config/creds";
import VisibilityModal from "./visibilityModal";
import DistroModal from "../../../components/modal";
import { useWithSWR } from "../../../components/swr/withSWR";
import SuspenseComponent from "../../../components/suspense";
import useAppName from "../../../components/hooks/useAppName";
import updatePrompt from "../../../actions/prompt/updatePrompt";
import ButtonSkeleton from "../../../components/skeletons/common/line";
import { url, nakedUrl, dispatchOtherReplay, stringifyUrlAndParams } from "../../../lib/object";
import getOrganizationIntegrations from "../../../actions/organizationIntegrations/getOrganizationIntegrations";
import destroyOrganizationIntegration from "../../../actions/organizationIntegrations/destroyOrganizationIntegration";

const StripeOptions = ({
  auth,
  online,
  updatePrompt,
  integrationId,
  getOrganizationIntegrations,
  destroyOrganizationIntegration
}) => {
  const appName = useAppName();

  const mutate = useRef();
  const params = useRef({});
  const baseUrl = useRef("");
  const mutateResource = useRef();

  const [busy, setBusy] = useState(false);
  const [open, setOpen] = useState(false);

  const setCallbacks = ({ mutateData, mutateDataResource }) => {
    mutate.current = mutateData;
    mutateResource.current = mutateDataResource;
  };

  if (baseUrl.current === "" && auth.organization?.id && integrationId) {
    baseUrl.current = getPath("organizationIntegrationsPath", {
      organization_id: auth.organization.id
    }).as;
    params.current = { integration_id: integrationId };
  }

  const enableIntegration = () => {
    if (!online) return;

    location.href = stringifyUrlAndParams(CREDS.stripeStandardConnectUrl, {
      scope: "read_write",
      response_type: "code",
      client_id: CREDS[process.env.NEXT_PUBLIC_STAGE].stripe[nakedUrl].client_id,
      redirect_uri: `${url}/organizations/complete-stripe-integration`
    });
  };

  const { data } = useWithSWR({
    auth,
    online,
    setCallbacks,
    params: params.current,
    baseUrl: baseUrl.current,
    fetcher: getOrganizationIntegrations
  });

  const toggleModal = () => setOpen(!open);

  const organizationIntegrationId = Object.values(data?.organization_integration || {})[0]?.id;

  const cancelIntegration = () => {
    if (!online) return;

    setBusy(true);
    dispatchOtherReplay(cancelIntegration);

    destroyOrganizationIntegration(organizationIntegrationId)
      .then(() => {
        mutateResource.current("organization_integration", organizationIntegrationId);
        updatePrompt({ open: false });
        toggleModal();
      })
      .finally(() => {
        toggleModal();
        setBusy(false);
      });
  };

  const disableIntegration = () => {
    if (busy) return;

    updatePrompt({
      open: true,
      callback: cancelIntegration,
      headerText: "Cancel stripe integration",
      message: `Disconnect your stripe account from ${appName}?`
    });
  };

  const renderButtonSkeleton = () => {
    return <ButtonSkeleton width={150} height={30} />;
  };

  const renderButton = () => {
    return (
      <>
        <DistroModal open={open} closeModal={toggleModal} modalClass="assign-number-modal relay-modal">
          <VisibilityModal
            auth={auth}
            online={online}
            disabled={busy}
            toggleModal={toggleModal}
            disableIntegration={disableIntegration}
            organizationIntegrationId={organizationIntegrationId}
          />
        </DistroModal>
        <button
          type="button"
          disabled={busy}
          onClick={organizationIntegrationId ? toggleModal : enableIntegration}
          className="button is-link"
        >
          {organizationIntegrationId ? "Edit Integration" : "Enable integration"}
        </button>
      </>
    );
  };

  return <SuspenseComponent hasData auth={auth} data={data} component={renderButton} skeleton={renderButtonSkeleton} />;
};

StripeOptions.propTypes = {
  online: PropTypes.bool.isRequired,
  updatePrompt: PropTypes.func.isRequired,
  integrationId: PropTypes.number.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  getOrganizationIntegrations: PropTypes.func.isRequired,
  destroyOrganizationIntegration: PropTypes.func.isRequired
};

export default connect(null, {
  updatePrompt,
  getOrganizationIntegrations,
  destroyOrganizationIntegration
})(StripeOptions);
