import PropTypes from "prop-types";

import SuspenseStyle from "../css/suspense";
import { doNothing } from "../../lib/object";

const Suspense = ({ auth, noAuth, data, hasData, skeleton, component }) => {
  const showSkeleton = (auth.user === undefined && !noAuth) || (hasData && data === undefined);

  return (
    <>
      {showSkeleton ? (
        <>
          {skeleton()}
          <style jsx>{SuspenseStyle}</style>
        </>
      ) : (
        component(data)
      )}
    </>
  );
};

Suspense.defaultProps = {
  noAuth: false,
  hasData: false,
  auth: undefined,
  data: undefined,
  skeleton: doNothing,
  component: doNothing
};

// TODO
Suspense.propTypes = {
  data: PropTypes.any,
  noAuth: PropTypes.bool,
  hasData: PropTypes.bool,
  skeleton: PropTypes.func,
  component: PropTypes.func,
  auth: PropTypes.objectOf(PropTypes.any)
};

export default Suspense;
