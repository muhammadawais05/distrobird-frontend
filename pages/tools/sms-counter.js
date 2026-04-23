import PropTypes from "prop-types";

import withUser from "../../containers/hocs/withUser";
import useAppName from "../../components/hooks/useAppName";
import SmsCounter from "../../containers/staticPages/smsCounter";
import StaticPagesLayout from "../../components/layout/staticPages";

import altoFormsStyles from "../../components/css/alto-forms";
import pageLayoutsStyles from "../../components/css/page-layouts";

const Component = ({ auth, organizationStat }) => {
  const appName = useAppName();

  return (
    <>
      <StaticPagesLayout title={`SMS Counter — ${appName}`}>
        <SmsCounter auth={auth} organizationStat={organizationStat} />
      </StaticPagesLayout>
      <style jsx>{altoFormsStyles}</style>
      <style jsx>{pageLayoutsStyles}</style>
    </>
  );
};

Component.propTypes = {
  auth: PropTypes.instanceOf(Object).isRequired,
  organizationStat: PropTypes.instanceOf(Object).isRequired
};

export default withUser(Component);
