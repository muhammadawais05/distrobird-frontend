import PropTypes from "prop-types";
import { useRouter } from "next/router";

import { numberWithCommas } from "../../../lib/number";
import getPath from "../../../config/url";

const Addon = ({ auth, addon }) => {
  const router = useRouter();

  return (
    <div className="billing-flex-item wider is-purchased">
      <div className="billing-product-card-header">
        <h6>
          <b>{addon.addonName}</b>
        </h6>
      </div>
      <p className="billing-product-item addons-pricing">
        <b>{`${numberWithCommas(addon.amount / 100.0)}${
          addon.paymentType === "recurring" ? "/month" : ""
        }${
          addon.restrictions.num_of_units
            ? ` for ${addon.restrictions.num_of_units} units`
            : ""
        }`}</b>
      </p>
      <p className="billing-product-item">{addon.description}</p>

      <button
        type="button"
        onClick={() => {
          router.push(
            getPath("addonPath", {
              stbpp_id: addon.stbppId,
              organization_id: auth.organization.attributes.slug
            }).as
          );
        }}
        className="billing-product-action button is-outlined is-rounded is-fullwidth"
      >
        View details
      </button>
    </div>
  );
};

Addon.propTypes = {
  auth: PropTypes.instanceOf(Object).isRequired,
  addon: PropTypes.instanceOf(Object).isRequired
};

export default Addon;
