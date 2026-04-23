import PropTypes from "prop-types";
import { useMemo } from "react";

import MembersSearch from "../../../../containers/members/membersSearch";

const Member = ({ auth, value, online, handleChange }) => {
  const params = useMemo(() => {
    return { type: "for_org_members", name: value?.value };
  }, [value?.value]);

  return (
    <MembersSearch
      clearable
      searchable
      auth={auth}
      value={value}
      online={online}
      params={params}
      cacheOptions={false}
      onChange={handleChange}
      className="select-option"
      placeholder="Search by name or email"
    />
  );
};

Member.defaultProps = {
  value: undefined
};

Member.propTypes = {
  online: PropTypes.bool.isRequired,
  value: PropTypes.instanceOf(Object),
  handleChange: PropTypes.func.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired
};

export default Member;
