import PropTypes from "prop-types";

import SuspenseComponent from "../../../components/suspense";
import { capitalize, cardImageLabel } from "../../../lib/object";
import LineSkeleton from "../../../components/skeletons/common/line";

const Card = ({
  auth,
  platformSubscriptionData,
  toggleShowPaymentMethodModal
}) => {
  const card = Object.values(platformSubscriptionData?.card || {})[0];

  const renderSkeleton = () => (
    <div>
      <h6 className="sm-title">
        <LineSkeleton width={150} height={20} />
      </h6>
      <p className="sm-text-content">
        <LineSkeleton width={160} height={20} />
      </p>
      <div className="sm-links">
        <a className="has-text-dark">
          <b>
            <LineSkeleton width={70} height={15} />
          </b>
        </a>
      </div>
    </div>
  );

  const renderCard = () => (
    <div>
      <h6 className="sm-title">Payment method</h6>
      <p className="sm-text-content">
        {card ? (
          <>
            {capitalize(cardImageLabel(card.attributes.brand))}:&nbsp;
            <b>{`****${card.attributes.last_four}`}</b>
          </>
        ) : (
          "No payment method"
        )}
      </p>
      <div className="sm-links">
        {card ? <a onClick={toggleShowPaymentMethodModal}>Replace</a> : null}
      </div>
    </div>
  );

  return (
    <SuspenseComponent
      hasData
      auth={auth}
      component={renderCard}
      skeleton={renderSkeleton}
      data={platformSubscriptionData}
    />
  );
};

Card.defaultProps = {
  platformSubscriptionData: undefined
};

Card.propTypes = {
  auth: PropTypes.instanceOf(Object).isRequired,
  platformSubscriptionData: PropTypes.instanceOf(Object),
  toggleShowPaymentMethodModal: PropTypes.func.isRequired
};

export default Card;
