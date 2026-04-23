import PropTypes from "prop-types";
import { useRouter } from "next/router";

import getPath from "../../../config/url";
import { capitalize } from "../../../lib/object";

const Product = ({ auth, group, product, position, organizationStat }) => {
  const router = useRouter();

  const licensesCount =
    product.tierName.toLowerCase() === "free"
      ? organizationStat.members_count - group.assignedLicensesCount
      : product.licensesCount || 0;

  const assignedLicensesCount =
    product.tierName.toLowerCase() === "free"
      ? organizationStat.members_count - group.assignedLicensesCount
      : product.assignedLicensesCount || 0;

  return (
    <div className="table-row">
      <div className="table-cell">{position}</div>
      <div className="table-cell is-long">{`${product.productName} (${product.tierName})`}</div>
      <div className="table-cell is-long">
        <progress
          max="100"
          className="progress"
          value={
            licensesCount ? (assignedLicensesCount / licensesCount) * 100 : 0
          }
        />
        <span className="count">{`${assignedLicensesCount || 0}/${
          licensesCount || 0
        }`}</span>
      </div>
      <div className="table-cell">{licensesCount - assignedLicensesCount}</div>
      <div className="table-cell">
        {capitalize(
          product.status ||
            (product.tierName.toLowerCase() === "free"
              ? "Purchase not required"
              : "Not purchased")
        )}
      </div>
      <div className="table-cell is-short">
        <button
          onClick={() => {
            if (product.tierName.toLowerCase() !== "free") {
              router.push(
                getPath("productPath", {
                  stbpp_id: product.stbppId,
                  organization_id: auth.organization.attributes.slug
                }).as
              );
            }
          }}
          type="button"
          className="button is-small"
          disabled={product.tierName.toLowerCase() === "free"}
        >
          View details
        </button>
      </div>
    </div>
  );
};

Product.propTypes = {
  position: PropTypes.number.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  group: PropTypes.instanceOf(Object).isRequired,
  product: PropTypes.instanceOf(Object).isRequired,
  organizationStat: PropTypes.instanceOf(Object).isRequired
};

export default Product;
