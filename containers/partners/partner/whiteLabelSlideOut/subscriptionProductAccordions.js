import PropTypes from "prop-types";

import SubscriptionProductAccordion from "./subscriptionProductAccordion";
import { parseStbppsForWhiteLabel } from "../../../../lib/resourceUtil/admin";

const SubscriptionProductAccordions = ({ partner, data, values }) => {
  const subscriptionProducts = parseStbppsForWhiteLabel(data);
  return (
    <>
      {Object.values(subscriptionProducts.products).map(product => {
        return (
          <SubscriptionProductAccordion
            values={values}
            key={product.key}
            product={product}
            partner={partner}
          />
        );
      })}
      {Object.values(subscriptionProducts.addons).map(addon => {
        return (
          <SubscriptionProductAccordion
            key={addon.key}
            values={values}
            product={addon}
            partner={partner}
          />
        );
      })}
    </>
  );
};

SubscriptionProductAccordions.propTypes = {
  data: PropTypes.instanceOf(Object).isRequired,
  values: PropTypes.instanceOf(Object).isRequired,
  partner: PropTypes.instanceOf(Object).isRequired
};

export default SubscriptionProductAccordions;
