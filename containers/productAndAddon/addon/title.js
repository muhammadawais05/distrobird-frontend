import PropTypes from "prop-types";

import { capitalize } from "../../../lib/object";
import SuspenseComponent from "../../../components/suspense";
import LineSkeleton from "../../../components/skeletons/common/line";

const Title = ({ auth, addonName }) => {
  return (
    <h1 className="options-title">
      <SuspenseComponent
        hasData
        auth={auth}
        data={addonName}
        component={() => `${capitalize(addonName)}`}
        skeleton={() => <LineSkeleton width={250} height={35} />}
      />
    </h1>
  );
};

Title.defaultProps = {
  addonName: undefined
};

Title.propTypes = {
  addonName: PropTypes.string,
  auth: PropTypes.instanceOf(Object).isRequired
};

export default Title;
