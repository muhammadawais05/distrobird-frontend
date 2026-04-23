// import React from "react";
// import dayjs from "dayjs";
// import PropTypes from "prop-types";

// const LimitReached = ({ name, limitDate, limitReached }) => {
//   if (!limitReached) return null;

//   return (
//     <div className="conversation-alert-accordion">
//       <h3 className="conversation-alert-title">
//         Unlock messages prior to {dayjs(limitDate).format("MMMM Do, YYYY")} in{" "}
//         {name}
//       </h3>
//       <p>
//         To view all the messages in your workspace’s history, upgrade to one of
//         our paid plans.
//       </p>
//       <br />
//       <button type="button" className="button is-medium is-dark is-rounded">
//         <b>Upgrade options</b>
//       </button>
//     </div>
//   );
// };

// LimitReached.defaultProps = {
//   name: undefined,
//   limitDate: undefined
// };

// LimitReached.propTypes = {
//   name: PropTypes.string,
//   limitDate: PropTypes.string,
//   limitReached: PropTypes.bool.isRequired
// };

// export default LimitReached;
