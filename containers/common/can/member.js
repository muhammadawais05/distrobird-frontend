import PropTypes from "prop-types";

import { memberAbility, MemberSubscriber } from "../../../config/ability/member";

export const checkMemberCan = ({ mode, auth, record, actions, organizationStat, permissionType = "role" }) => {
  const subscriber = new MemberSubscriber({
    record,
    permissionType,
    organizationStat,
    member: auth.member
  });

  const any = () => {
    const canAction = actions.find((action) => memberAbility.can(action, subscriber));

    return !!canAction;
  };

  const every = () => {
    const cantAction = actions.find((action) => !memberAbility.can(action, subscriber));
    return !cantAction;
  };

  return mode === "any" ? any() : every();
};

const MemberCan = ({ mode, auth, record, actions, children, permissionType, organizationStat }) => {
  const isAllowed = checkMemberCan({
    mode,
    auth,
    record,
    actions,
    permissionType,
    organizationStat
  });
  return <>{children(isAllowed)}</>;
};

MemberCan.defaultProps = {
  actions: [],
  mode: "every",
  record: undefined,
  permissionType: "role",
  organizationStat: undefined
};

MemberCan.propTypes = {
  mode: PropTypes.string,
  permissionType: PropTypes.string,
  record: PropTypes.instanceOf(Object),
  actions: PropTypes.instanceOf(Array),
  auth: PropTypes.instanceOf(Object).isRequired,
  organizationStat: PropTypes.instanceOf(Object),
  children: PropTypes.instanceOf(Object).isRequired
};

export default MemberCan;
