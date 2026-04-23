import PropTypes from "prop-types";
import { useRouter } from "next/router";
import { useState, useEffect, useCallback } from "react";

import List from "./list";
import ConnectEmail from "./connectEmail";
import useIsClient from "../../../../components/hooks/useIsClient";
import Summary from "../../../../components/skeletons/emailInboxes/summary";

const EmailInboxes = ({ auth, online, canCreate, assignable, assignableType, toggleAddChannelModal }) => {
  const router = useRouter();
  const isClient = useIsClient();

  const [nylasData, setNylasData] = useState();
  const [paramsReady, setParamsReady] = useState(false);

  const renderSkeleton = useCallback(() => <Summary />, []);

  useEffect(() => {
    if (router.isReady && isClient) {
      const { code, state, reason } = router.query;
      setNylasData(code || reason || state ? { state, reason, code } : undefined);
      setParamsReady(true);
    }
  }, [router.isReady, router.query, isClient]);

  const renderView = () => {
    return nylasData ? (
      <ConnectEmail
        auth={auth}
        online={online}
        nylasData={nylasData}
        assignable={assignable}
        setNylasData={setNylasData}
        assignableType={assignableType}
      />
    ) : (
      <List
        auth={auth}
        online={online}
        canCreate={canCreate}
        assignable={assignable}
        assignableType={assignableType}
        toggleAddChannelModal={toggleAddChannelModal}
      />
    );
  };

  return (
    <div className="settings-tab-inner">
      {paramsReady ? (
        renderView()
      ) : (
        <div className="settings-misc-content-container no-scroll">
          {renderSkeleton()}
          <hr />
        </div>
      )}
    </div>
  );
};

EmailInboxes.defaultProps = {
  assignable: undefined
};

EmailInboxes.propTypes = {
  online: PropTypes.bool.isRequired,
  canCreate: PropTypes.bool.isRequired,
  assignable: PropTypes.instanceOf(Object),
  assignableType: PropTypes.string.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  toggleAddChannelModal: PropTypes.func.isRequired
};

export default EmailInboxes;
