import PropTypes from "prop-types";

import Cards from "./cards";
import BankAccount from "./bankAccount";
import LastPayment from "./lastPayment";
import BillingContacts from "./billingContacts";

const General = ({ auth, online, canView, canEdit }) => {
  return (
    <div className="billing-content-wrapper">
      <LastPayment auth={auth} online={online} canView={canView} />
      <Cards auth={auth} canView={canView} canEdit={canEdit} online={online} />
      <BankAccount
        auth={auth}
        online={online}
        canView={canView}
        canEdit={canEdit}
      />
      <BillingContacts
        auth={auth}
        online={online}
        canView={canView}
        canEdit={canEdit}
      />
    </div>
  );
};

General.propTypes = {
  online: PropTypes.bool.isRequired,
  canEdit: PropTypes.func.isRequired,
  canView: PropTypes.bool.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired
};

export default General;
