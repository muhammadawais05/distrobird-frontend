import PropTypes from "prop-types";
import { connect } from "react-redux";
import { useMemo } from "react";

// import Addons from "./addons";
import Products from "./products";
import getPath from "../../../config/url";
import { useWithSWR } from "../../../components/swr/withSWR";
import useAppName from "../../../components/hooks/useAppName";
import { buildProductMatrix } from "../../../lib/resourceUtil/billing";
import getPlatformSubscriptions from "../../../actions/platformSubscriptions/getPlatformSubscriptions";
import getSubscriptionTierBillablePlatformProducts from "../../../actions/subscriptionTierBillablePlatformProducts/getSubscriptionTierBillablePlatformProducts";

const ProductsAndAddons = ({
  auth,
  online,
  canView,
  organizationStat,
  getPlatformSubscriptions,
  getSubscriptionTierBillablePlatformProducts
}) => {
  const appName = useAppName();

  const stbppsBaseUrl = useMemo(() => {
    return getPath("subscriptionTierBillablePlatformProductsPath").as;
  }, []);

  const platformSubscriptionsBaseUrl = useMemo(() => {
    if (!auth.organization?.id) return "";

    return getPath("platformSubscriptionsPath", {
      organization_id: auth.organization.id
    }).as;
  }, [auth.organization?.id]);

  const fetchOn = () => canView;

  const { data: stbppsData } = useWithSWR({
    auth,
    online,
    fetchOn,
    baseUrl: stbppsBaseUrl,
    fetcher: getSubscriptionTierBillablePlatformProducts
  });

  const { data: platformSubscriptionsData } = useWithSWR({
    auth,
    online,
    fetchOn,
    fetcher: getPlatformSubscriptions,
    baseUrl: platformSubscriptionsBaseUrl
  });

  const productMatrix = useMemo(() => {
    if (stbppsData && platformSubscriptionsData) return buildProductMatrix(stbppsData, platformSubscriptionsData);
    return undefined;
  }, [platformSubscriptionsData, stbppsData]);

  return (
    <div className="billing-content-wrapper">
      <div>
        <div className="table-options-wrapper">
          <div className="table-options-group level has-text">
            <div className="level-left filters-section delete-contacts has-text">
              <div className="level-item">
                <p className="filter-text">{`View and modify products you're subscribed to on ${appName}`}</p>
              </div>
            </div>
          </div>
        </div>
        <Products auth={auth} productMatrix={productMatrix} organizationStat={organizationStat} />
      </div>
      {/* <hr className="billing-divider" />
      <div>
        <h2 className="team-title sm-sp">Add-ons</h2>
        <div className="table-options-wrapper">
          <div className="table-options-group level has-text">
            <div className="level-left filters-section delete-contacts has-text">
              <div className="level-item">
                <p className="filter-text">View and modify addons you're subscribed to on {`${appName}`}</p>
              </div>
            </div>
          </div>
        </div>
        <Addons auth={auth} addons={Object.values(productMatrix?.addons || {})} />
      </div> */}
    </div>
  );
};

ProductsAndAddons.propTypes = {
  online: PropTypes.bool.isRequired,
  canView: PropTypes.bool.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  getPlatformSubscriptions: PropTypes.func.isRequired,
  organizationStat: PropTypes.instanceOf(Object).isRequired,
  getSubscriptionTierBillablePlatformProducts: PropTypes.func.isRequired
};

export default connect(null, {
  getPlatformSubscriptions,
  getSubscriptionTierBillablePlatformProducts
})(ProductsAndAddons);
