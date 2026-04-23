// import React from "react";
import PropTypes from "prop-types";
import withUser from "../../../../containers/hocs/withUser";
// import PaymentForms from "../../../../containers/paymentForms";
// import MainLayout from "../../../../components/layout/dashboard";
// import ProductsSidebars from "../../../../containers/common/productsSidebar";

// import itemsStyles from "../../../../components/css/items";
// import relayForms from "../../../../components/css/relay-forms";
// import relayTables from "../../../../components/css/relay-tables";

const Component = ({ auth, online, organizationStat }) => {
  // return (
  //   <MainLayout online={online} auth={auth} title="Payment Forms">
  //     <ProductsSidebars auth={auth} online={online} organizationStat={organizationStat} />
  //     <PaymentForms auth={auth} online={online} organizationStat={organizationStat} />
  //     <style jsx>{relayTables}</style>
  //     <style jsx>{itemsStyles}</style>
  //     <style jsx>{relayForms}</style>
  //   </MainLayout>
  // )
  return null;
};

Component.propTypes = {
  online: PropTypes.bool.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  organizationStat: PropTypes.instanceOf(Object).isRequired
};

export default withUser(Component);
