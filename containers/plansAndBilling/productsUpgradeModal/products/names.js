import PropTypes from "prop-types";

import Image from "../../../../components/image";
import SuspenseComponent from "../../../../components/suspense";
import LineSkeleton from "../../../../components/skeletons/common/line";
import activeAngleImage from "../../../../public/images/active-angle.svg";
import nonActiveAngleImage from "../../../../public/images/non-active-angle.svg";
import transparentActiveImage from "../../../../public/images/transparent-active.svg";

const ProductNames = ({ auth, productMatrix, currentSubStep }) => {
  const renderNames = () => (
    <>
      {Object.values(productMatrix.groups).map((obj, index) => {
        const { platformFeatureGroup } = obj;
        const isChecked = index <= currentSubStep - 1;

        return (
          <div key={platformFeatureGroup.id} className={`billing-step-item${isChecked ? " is-checked" : ""}`}>
            <span>{platformFeatureGroup.attributes.name}</span>
            {index !== Object.values(productMatrix.groups).length - 1 && (
              <Image alt="" className="img-is-checked" src={activeAngleImage} />
            )}
            {index !== Object.values(productMatrix.groups).length - 1 && (
              <Image alt="" className="img-not-checked" src={nonActiveAngleImage} />
            )}
            {index !== 0 && <Image alt="" className="transparent-angle" src={transparentActiveImage} />}
          </div>
        );
      })}
    </>
  );

  const renderSkeleton = () => (
    <>
      <div className="billing-step-item">
        <span>
          <LineSkeleton width={120} height={15} />
        </span>
        <Image alt="" className="img-is-checked" src={activeAngleImage} />
        <Image alt="" className="img-not-checked" src={nonActiveAngleImage} />
      </div>
      <div className="billing-step-item">
        <span>
          <LineSkeleton width={120} height={15} />
        </span>
        <Image alt="" className="transparent-angle" src={transparentActiveImage} />
      </div>
    </>
  );

  return (
    <div className="billing-step-container">
      <SuspenseComponent hasData auth={auth} data={productMatrix} component={renderNames} skeleton={renderSkeleton} />
    </div>
  );
};

ProductNames.defaultProps = {
  productMatrix: undefined
};

ProductNames.propTypes = {
  currentSubStep: PropTypes.number.isRequired,
  productMatrix: PropTypes.instanceOf(Object),
  auth: PropTypes.instanceOf(Object).isRequired
};

export default ProductNames;
