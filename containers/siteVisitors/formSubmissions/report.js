import PropTypes from "prop-types";

import SuspenseComponent from "../../../components/suspense";
import LineSkeleton from "../../../components/skeletons/common/line";

const DEFAULTS = {
  form_submissions_count: 0,
  first_form_submission_count: 0
};

const Component = ({ data }) => {
  const { attributes = {} } = data.organization_stat ? Object.values(data.organization_stat)[0] : {};
  const orgData = { ...DEFAULTS, ...attributes };

  const returningSubmissions = orgData.form_submissions_count - orgData.first_form_submission_count;

  return (
    <div className="reports-wrapper free-form small">
      <div className="report-block level">
        <div className="level-item has-text-centered">
          <div>
            <h3 className="data-head">{orgData.form_submissions_count}</h3>
            <p className="data-text">Total Submissions</p>
            {/* <p className="data-subtext">Down 1.6% | 24 hours</p> */}
          </div>
        </div>
        <div className="level-item has-text-centered">
          <div>
            <h3 className="data-head">{orgData.first_form_submission_count}</h3>
            <p className="data-text">First-time Submissions</p>
            {/* <p className="data-subtext">Up 3.9% | 24 hours</p> */}
          </div>
        </div>
        <div className="level-item has-text-centered">
          <div>
            <h3 className="data-head">{returningSubmissions}</h3>
            <p className="data-text">Returning Submissions</p>
            {/* <p className="data-subtext"> &nbsp; </p> */}
          </div>
        </div>
      </div>
    </div>
  );
};

Component.propTypes = {
  data: PropTypes.instanceOf(Object).isRequired
};

const Report = ({ auth, data }) => {
  const renderReport = () => <Component data={data} />;

  const renderSkeleton = () => (
    <div className="reports-wrapper free-form small">
      <div className="report-block level">
        <div className="level-item has-text-centered">
          <div>
            <h3 className="data-head">
              <LineSkeleton height={20} width={120} />
            </h3>
            <p className="data-text">Total Submissions</p>
          </div>
        </div>
        <div className="level-item has-text-centered">
          <div>
            <h3 className="data-head">
              <LineSkeleton height={20} width={120} />
            </h3>
            <p className="data-text">First-time Submissions</p>
          </div>
        </div>
        <div className="level-item has-text-centered">
          <div>
            <h3 className="data-head">
              <LineSkeleton height={20} width={120} />
            </h3>
            <p className="data-text">Returning Submissions</p>
          </div>
        </div>
      </div>
    </div>
  );

  return <SuspenseComponent hasData auth={auth} data={data} component={renderReport} skeleton={renderSkeleton} />;
};

Report.propTypes = {
  auth: PropTypes.instanceOf(Object).isRequired,
  data: PropTypes.instanceOf(Object).isRequired
};

export default Report;
