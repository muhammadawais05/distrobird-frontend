import PropTypes from "prop-types";

import { capitalize } from "../../../lib/object";
import SuspenseComponent from "../../../components/suspense";
import LineSkeleton from "../../../components/skeletons/common/line";

const Title = ({ auth, productName, tierName }) => {
  return (
    <h1 className="options-title">
      <SuspenseComponent
        hasData
        auth={auth}
        data={productName ? tierName : undefined}
        skeleton={() => <LineSkeleton width={250} height={35} />}
        component={() => `${capitalize(productName)} (${capitalize(tierName)})`}
      />
    </h1>
  );
};

Title.defaultProps = {
  tierName: undefined,
  productName: undefined
};

Title.propTypes = {
  tierName: PropTypes.string,
  productName: PropTypes.string,
  auth: PropTypes.instanceOf(Object).isRequired
};

export default Title;
