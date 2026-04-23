import PropTypes from "prop-types";
import MeteredProductAccordion from "./meteredProductAccordion";

const blacklist = ["stripe_transaction_fee", "stripe_transaction_percent"];

const MeteredProductAccordions = ({ partner, data, values }) => {
  const {
    attributes: {
      data: { metered_pricing }
    }
  } = Object.values(data.platform_data)[0];

  return (
    <>
      {Object.keys(metered_pricing).map((key) => {
        if (blacklist.includes(key)) return "";

        const product = { key, value: metered_pricing[key] };
        return <MeteredProductAccordion key={key} values={values} product={product} partner={partner} />;
      })}
    </>
  );
};

MeteredProductAccordions.propTypes = {
  data: PropTypes.instanceOf(Object).isRequired,
  values: PropTypes.instanceOf(Object).isRequired,
  partner: PropTypes.instanceOf(Object).isRequired
};

export default MeteredProductAccordions;
