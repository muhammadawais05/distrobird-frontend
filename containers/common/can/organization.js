import PropTypes from "prop-types";

import {
  organizationAbility,
  OrganizationSubscriber
} from "../../../config/ability/organization";

export const useOgranizationCan = ({
  mode,
  auth,
  record,
  actions,
  organizationStat
}) => {
  const subscriber = new OrganizationSubscriber(
    auth.organization,
    organizationStat,
    record
  );

  const any = () => {
    const canAction = actions.find((action) =>
      organizationAbility.can(action, subscriber)
    );

    return !!canAction;
  };

  const every = () => {
    const cantAction = actions.find(
      (action) => !organizationAbility.can(action, subscriber)
    );

    return !cantAction;
  };

  return mode === "any" ? any() : every();
};

const OrganizationCan = ({
  mode,
  auth,
  record,
  actions,
  children,
  organizationStat
}) => {
  const isAllowed = useOgranizationCan({
    mode,
    actions,
    auth,
    record,
    organizationStat
  });
  return <>{children(isAllowed)}</>;
};

OrganizationCan.defaultProps = {
  actions: [],
  mode: "every",
  record: undefined,
  organizationStat: undefined
};

OrganizationCan.propTypes = {
  mode: PropTypes.string,
  record: PropTypes.instanceOf(Object),
  actions: PropTypes.instanceOf(Array),
  auth: PropTypes.instanceOf(Object).isRequired,
  organizationStat: PropTypes.instanceOf(Object),
  children: PropTypes.instanceOf(Object).isRequired
};

export default OrganizationCan;
