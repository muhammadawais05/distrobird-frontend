import PropTypes from "prop-types";
import { connect } from "react-redux";

import ToastrBoxContainer from "./toastrBoxContainer";

const Toastr = ({ open, notifications }) => {
  return open ? <ToastrBoxContainer notifications={notifications} /> : "";
};

Toastr.propTypes = {
  open: PropTypes.bool.isRequired,
  notifications: PropTypes.instanceOf(Object).isRequired
};

const mapStateToProps = ({ toastrBox: { open, notifications } }) => {
  return { open, notifications };
};

export default connect(mapStateToProps, null)(Toastr);
