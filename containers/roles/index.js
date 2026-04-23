import PropTypes from "prop-types";
import { connect } from "react-redux";
import { useMemo } from "react";

import Desc from "./desc";
import Table from "./table";
import RolesHeader from "./header";
import getPath from "../../config/url";
import { getRoles } from "../../actions/roles";
import { useWithSWR } from "../../components/swr/withSWR";

const ROLE_PARAMS = { type: "for_all" };

const Roles = ({ auth, online, getRoles }) => {
  const baseUrl = useMemo(() => {
    if (auth.organization?.id) {
      return getPath("rolesPath", { organization_id: auth.organization.id }).as;
    }
    return "";
  }, [auth.organization?.id]);

  const { data: rolesData, mutateData, mutateDataResource } = useWithSWR({
    auth,
    online,
    baseUrl,
    fetcher: getRoles,
    params: ROLE_PARAMS
  });

  return (
    <section className="dashboard-wrapper">
      <RolesHeader auth={auth} online={online} />
      <section className="dashboard-body">
        <Desc />
        <Table
          auth={auth}
          online={online}
          rolesData={rolesData}
          mutateRolesData={mutateData}
          mutateRolesDataResource={mutateDataResource}
        />
      </section>
    </section>
  );
};

Roles.propTypes = {
  online: PropTypes.bool.isRequired,
  getRoles: PropTypes.func.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired
};

export default connect(null, { getRoles })(Roles);
