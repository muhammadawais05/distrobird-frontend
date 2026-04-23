import PropTypes from "prop-types";
import { connect } from "react-redux";
import { useMemo, useState, useEffect } from "react";

import getPath from "../../config/url";
import { showRole } from "../../actions/roles";
import { useWithSWR } from "../../components/swr/withSWR";

import RolesTab from "./rolesTab";
import MembersTab from "./membersTab";
import PermissionsTab from "./permissionsTab";
import { DISABLE_ALL_REVALIDATION } from "../../config/swr";

const Table = ({
  auth,
  online,
  showRole,
  rolesData,
  mutateRolesData,
  mutateRolesDataResource
}) => {
  const [selectedRoleId, setSelectedRoleId] = useState(
    Object.values(rolesData?.role || {}).slice(-1)?.[0]?.id
  );

  useEffect(() => {
    if (selectedRoleId && rolesData.role[selectedRoleId]) return undefined;
    return setSelectedRoleId(
      Object.values(rolesData?.role || {}).slice(-1)?.[0]?.id
    );
  }, [selectedRoleId, rolesData?.role]);

  const baseUrl = useMemo(() => {
    if (selectedRoleId && auth.organization?.id) {
      return getPath("rolePath", {
        id: selectedRoleId,
        organization_id: auth.organization.id
      }).as;
    }
    return "";
  }, [auth.organization?.id, selectedRoleId]);

  const { data, mutateData, isValidating, mutateDataResource } = useWithSWR({
    auth,
    online,
    baseUrl,
    fetcher: showRole,
    config: DISABLE_ALL_REVALIDATION
  });

  return (
    <div className="roles-table-wrapper">
      <RolesTab
        auth={auth}
        online={online}
        roles={rolesData?.role}
        selectedRoleId={selectedRoleId}
        mutateRolesData={mutateRolesData}
        setSelectedRoleId={setSelectedRoleId}
        mutateRolesDataResource={mutateRolesDataResource}
      />
      <MembersTab
        auth={auth}
        online={online}
        members={data?.member}
        mutateData={mutateData}
        isValidating={isValidating}
        role={data?.role[selectedRoleId]}
        mutateDataResource={mutateDataResource}
      />
      <PermissionsTab
        auth={auth}
        online={online}
        isValidating={isValidating}
        permissions={data?.permission}
        role={data?.role[selectedRoleId]}
        mutateDataResource={mutateDataResource}
      />
    </div>
  );
};

Table.defaultProps = {
  rolesData: undefined
};

Table.propTypes = {
  online: PropTypes.bool.isRequired,
  showRole: PropTypes.func.isRequired,
  rolesData: PropTypes.instanceOf(Object),
  mutateRolesData: PropTypes.func.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  mutateRolesDataResource: PropTypes.func.isRequired
};

export default connect(null, { showRole })(Table);
