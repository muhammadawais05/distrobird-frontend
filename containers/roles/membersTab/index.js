import PropTypes from "prop-types";

import Member from "./member";
import NewMember from "./newMember";
import SuspenseComponent from "../../../components/suspense";
import MemberSkeleton from "../../../components/skeletons/roles/member";
import NewMemberSkeleton from "../../../components/skeletons/roles/newMember";

const MembersTab = ({
  auth,
  role,
  online,
  members,
  mutateData,
  isValidating,
  mutateDataResource
}) => {
  return (
    <div className="roles-members-container">
      <div className="role-content-header">{`Members${
        role && !isValidating ? ` (${role.attributes.members_count})` : " (?)"
      }`}</div>
      <div className="role-content-body">
        <SuspenseComponent
          hasData
          auth={auth}
          data={isValidating ? undefined : role}
          skeleton={() => (
            <>
              <NewMemberSkeleton />
              <MemberSkeleton />
              <MemberSkeleton />
              <MemberSkeleton />
              <MemberSkeleton />
              <MemberSkeleton />
              <MemberSkeleton />
            </>
          )}
          component={() => {
            return (
              <>
                <NewMember
                  auth={auth}
                  online={online}
                  roleId={role.id}
                  mutateData={mutateData}
                />
                {Object.values(members || {}).map((member) => (
                  <Member
                    auth={auth}
                    role={role}
                    member={member}
                    key={member.id}
                    online={online}
                    mutateData={mutateData}
                    mutateDataResource={mutateDataResource}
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

MembersTab.defaultProps = {
  role: undefined,
  members: undefined
};

MembersTab.propTypes = {
  online: PropTypes.bool.isRequired,
  role: PropTypes.instanceOf(Object),
  members: PropTypes.instanceOf(Object),
  mutateData: PropTypes.func.isRequired,
  isValidating: PropTypes.bool.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  mutateDataResource: PropTypes.func.isRequired
};

export default MembersTab;
