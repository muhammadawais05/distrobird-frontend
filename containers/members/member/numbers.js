import PropTypes from "prop-types";
import { connect } from "react-redux";

import AssignableIndex from "../../numbers/assignableIndex";
import showMember from "../../../actions/members/showMember";

const NumbersTab = ({ auth, online, assignable, headerActionsNodeId }) => {
  return (
    <AssignableIndex
      auth={auth}
      online={online}
      canViewAssignable
      assignableType="member"
      assignable={assignable}
      headerActionsNodeId={headerActionsNodeId}
    />
  );
};

NumbersTab.defaultProps = {
  assignable: undefined
};

NumbersTab.propTypes = {
  online: PropTypes.bool.isRequired,
  assignable: PropTypes.instanceOf(Object),
  auth: PropTypes.instanceOf(Object).isRequired
};

export default connect(null, { showMember })(NumbersTab);
