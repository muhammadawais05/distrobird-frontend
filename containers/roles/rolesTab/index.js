import PropTypes from "prop-types";
import { useMemo } from "react";

import Role from "./role";
import NewRole from "./newRole";
import SuspenseComponent from "../../../components/suspense";
import RoleSkeleton from "../../../components/skeletons/roles/role";
import NewRoleSkeleton from "../../../components/skeletons/roles/newRole";

const RolesTab = ({
  auth,
  roles,
  online,
  selectedRoleId,
  mutateRolesData,
  setSelectedRoleId,
  mutateRolesDataResource
}) => {
  const rolesArr = useMemo(() => {
    return roles ? Object.values(roles || {}).reverse() : undefined;
  }, [roles]);

  return (
    <div className="roles-names-container">
      <div className="role-content-header">Roles Names</div>
      <div className="role-content-body">
        <SuspenseComponent
          hasData
          auth={auth}
          data={roles}
          skeleton={() => (
            <>
              <NewRoleSkeleton />
              <RoleSkeleton />
              <RoleSkeleton />
              <RoleSkeleton />
              <RoleSkeleton />
              <RoleSkeleton />
              <RoleSkeleton />
            </>
          )}
          component={() => {
            return (
              <>
                <NewRole
                  auth={auth}
                  online={online}
                  mutateRolesData={mutateRolesData}
                  setSelectedRoleId={setSelectedRoleId}
                />
                {rolesArr.map((role) => (
                  <Role
                    role={role}
                    auth={auth}
                    key={role.id}
                    online={online}
                    selectedRoleId={selectedRoleId}
                    mutateRolesData={mutateRolesData}
                    setSelectedRoleId={setSelectedRoleId}
                    mutateRolesDataResource={mutateRolesDataResource}
                  />
                ))}
              </>
            );
          }}
        />
      </div>
    </div>
  );
};

RolesTab.defaultProps = {
  roles: undefined,
  selectedRoleId: undefined
};

RolesTab.propTypes = {
  selectedRoleId: PropTypes.string,
  online: PropTypes.bool.isRequired,
  roles: PropTypes.instanceOf(Object),
  mutateRolesData: PropTypes.func.isRequired,
  setSelectedRoleId: PropTypes.func.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  mutateRolesDataResource: PropTypes.func.isRequired
};

export default RolesTab;
