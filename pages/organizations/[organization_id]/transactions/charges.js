// import React from "react";
import PropTypes from "prop-types";

import withUser from "../../../../containers/hocs/withUser";
// import Charges from "../../../../containers/transactions/charges";
// import MainLayout from "../../../../components/layout/dashboard";
// import ProductsSidebars from "../../../../containers/common/productsSidebar";

// import reports from "../../../../components/css/reports";
// import campaigns from "../../../../components/css/campaigns";
// import relayForms from "../../../../components/css/relay-forms";
// import relayTables from "../../../../components/css/relay-tables";

const Component = ({ auth, online, organizationStat }) => {
  // return (
  //   <MainLayout auth={auth} online={online} title="Transactions | One time charges">
  //     <ProductsSidebars auth={auth} online={online} organizationStat={organizationStat} />
  //     <Charges auth={auth} online={online} organizationStat={organizationStat} />
  //     <style jsx>{relayTables}</style>
  //     <style jsx>{relayForms}</style>
  //     <style jsx>{reports}</style>
  //     <style jsx>{campaigns}</style>
  //   </MainLayout>
  // );
  return null;
};

Component.propTypes = {
  online: PropTypes.bool.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  organizationStat: PropTypes.instanceOf(Object).isRequired
};

export default withUser(Component);
