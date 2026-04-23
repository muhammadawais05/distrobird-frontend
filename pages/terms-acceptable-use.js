import PropTypes from "prop-types";

import withUser from "../containers/hocs/withUser";
import useAppName from "../components/hooks/useAppName";
import StaticPagesLayout from "../components/layout/staticPages";
import AcceptableUse from "../containers/staticPages/acceptableUse";

import pageLayoutsStyles from "../components/css/page-layouts";

const Component = ({ auth, organizationStat }) => {
  const appName = useAppName();

  return (
    <>
      <StaticPagesLayout title={`Legal — ${appName}`}>
        <AcceptableUse auth={auth} organizationStat={organizationStat} />
      </StaticPagesLayout>
      <style jsx>{pageLayoutsStyles}</style>
    </>
  );
};

Component.propTypes = {
  auth: PropTypes.instanceOf(Object).isRequired,
  organizationStat: PropTypes.instanceOf(Object).isRequired
};

export default withUser(Component);
