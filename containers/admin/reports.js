import PropTypes from "prop-types";
import { connect } from "react-redux";
import { useMemo, useCallback } from "react";

import getPath from "../../config/url";
import SuspenseComponent from "../../components/suspense";
import { useWithSWR } from "../../components/swr/withSWR";
import LineSkeleton from "../../components/skeletons/common/line";
import getPlatformData from "../../actions/platformData/getPlatformData";

const params = { type: "for_admin_stats" };

const AdminReport = ({ auth, online, getPlatformData }) => {
  const baseUrl = useMemo(() => {
    if (auth.user?.attributes?.role === "admin") {
      return getPath("platformDataPath").as;
    }
    return "";
  }, [auth.user?.attributes?.role]);

  const { data } = useWithSWR({
    auth,
    params,
    online,
    baseUrl,
    fetcher: getPlatformData
  });

  const platformData = useMemo(() => Object.values(data?.platform_data || {})[0], [data]);

  const renderSkeleton = useCallback(() => {
    return <LineSkeleton width={50} height={30} />;
  }, []);

  return (
    <div className="reports-wrapper">
      <div className="report-block level">
        <div className="level-item has-text-centered">
          <div>
            <h3 className="data-head">
              <SuspenseComponent
                hasData
                auth={auth}
                data={platformData}
                skeleton={renderSkeleton}
                component={() => platformData.attributes.orgs_today}
              />
            </h3>
            <p className="data-text">Orgs Today</p>
            <p className="data-subtext"> &nbsp; </p>
          </div>
        </div>
        <div className="level-item has-text-centered">
          <div>
            <h3 className="data-head">
              <SuspenseComponent
                hasData
                auth={auth}
                data={platformData}
                skeleton={renderSkeleton}
                component={() => platformData.attributes.licenses_today}
              />
            </h3>
            <p className="data-text">Licences Today</p>
            <p className="data-subtext"> &nbsp; </p>
          </div>
        </div>
        <div className="level-item has-text-centered">
          <div>
            <h3 className="data-head">
              <SuspenseComponent
                hasData
                auth={auth}
                data={platformData}
                skeleton={renderSkeleton}
                component={() => platformData.attributes.organizations_count}
              />
            </h3>
            <p className="data-text">Total # Orgs</p>
            <p className="data-subtext"> &nbsp; </p>
          </div>
        </div>
        <div className="level-item has-text-centered">
          <div>
            <h3 className="data-head">
              <SuspenseComponent
                hasData
                auth={auth}
                data={platformData}
                skeleton={renderSkeleton}
                component={() => platformData.attributes.licenses_count - platformData.attributes.free_licenses_count}
              />
            </h3>
            <p className="data-text">Total # Licences</p>
            <p className="data-subtext"> &nbsp; </p>
          </div>
        </div>
      </div>
    </div>
  );
};

AdminReport.propTypes = {
  online: PropTypes.bool.isRequired,
  getPlatformData: PropTypes.func.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired
};

export default connect(null, {
  getPlatformData
})(AdminReport);
