import PropTypes from "prop-types";
import { useMemo } from "react";

import TeamsSearch from "../../../../containers/teams/teamsSearch";

const Team = ({ auth, value, online, handleChange }) => {
  const params = useMemo(() => {
    return { type: "for_like_name", name: value?.value };
  }, [value?.value]);

  return (
    <TeamsSearch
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

Team.defaultProps = {
  value: undefined
};

Team.propTypes = {
  online: PropTypes.bool.isRequired,
  value: PropTypes.instanceOf(Object),
  handleChange: PropTypes.func.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired
};

export default Team;
