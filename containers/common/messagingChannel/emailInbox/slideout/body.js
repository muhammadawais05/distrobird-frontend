import PropTypes from "prop-types";

import General from "./general";
import Preferences from "./preferences";

const Body = ({
  auth,
  change,
  online,
  values,
  currentTab,
  assignableId,
  assignableType,
  validatingEmailsToCc,
  validatingEmailsToBcc,
  emailInboxAssignableId,
  setValidatingEmailsToCc,
  setValidatingEmailsToBcc
}) => {
  return (
    <section className="form-body">
      {currentTab === "Preferences" ? (
        <Preferences values={values} />
      ) : (
        <General
          auth={auth}
          change={change}
          online={online}
          values={values}
          assignableId={assignableId}
          assignableType={assignableType}
          validatingEmailsToCc={validatingEmailsToCc}
          validatingEmailsToBcc={validatingEmailsToBcc}
          emailInboxAssignableId={emailInboxAssignableId}
          setValidatingEmailsToCc={setValidatingEmailsToCc}
          setValidatingEmailsToBcc={setValidatingEmailsToBcc}
        />
      )}
    </section>
  );
};

Body.propTypes = {
  online: PropTypes.bool.isRequired,
  change: PropTypes.func.isRequired,
  currentTab: PropTypes.string.isRequired,
  assignableId: PropTypes.string.isRequired,
  assignableType: PropTypes.string.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  values: PropTypes.instanceOf(Object).isRequired,
  validatingEmailsToCc: PropTypes.bool.isRequired,
  validatingEmailsToBcc: PropTypes.bool.isRequired,
  setValidatingEmailsToCc: PropTypes.func.isRequired,
  setValidatingEmailsToBcc: PropTypes.func.isRequired,
  emailInboxAssignableId: PropTypes.string.isRequired
};

export default Body;
