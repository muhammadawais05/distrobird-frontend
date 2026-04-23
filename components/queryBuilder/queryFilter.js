import PropTypes from "prop-types";
import { connect } from "react-redux";
import { useRef } from "react";

import getPath from "../../config/url";
import QueryBuilder from "./queryBuilder";
import { useWithSWR } from "../swr/withSWR";
import getResourceFilters from "../../actions/utilities/getResourceFilters";

// Data layer wrapper over query builder
const QueryFilter = ({ auth, online, params, onChange, getResourceFilters }) => {
  const baseUrl = useRef(getPath("getResourceFiltersPath").as);

  const { data } = useWithSWR({
    auth,
    online,
    params,
    baseUrl: baseUrl.current,
    fetcher: getResourceFilters
  });

  return (
    <QueryBuilder
      auth={auth}
      attributes={data}
      onChange={onChange}
      loadingData={!data} // filters should always exist
    />
  );
};

QueryFilter.propTypes = {
  online: PropTypes.bool.isRequired,
  onChange: PropTypes.func.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  getResourceFilters: PropTypes.func.isRequired,
  params: PropTypes.instanceOf(Object).isRequired
};

export default connect(null, { getResourceFilters })(QueryFilter);
