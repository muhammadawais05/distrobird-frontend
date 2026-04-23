import Link from "next/link";
import PropTypes from "prop-types";
import { Fragment } from "react";
import Skeleton from "react-loading-skeleton";

import Image from "./image";
import chevronRightImage from "../public/images/chevron-right.svg";

const BreadCrumb = ({ crumbs }) => {
  const buildCrumbs = () => {
    return crumbs.map((crumb, index) => {
      if (index !== crumbs.length - 1) {
        return (
          <Fragment key={crumb[0]}>
            <Link passHref href={crumb[1]}>
              <a className="">{crumb[0]}</a>
            </Link>
            <Image alt="divider" src={chevronRightImage} className="custom-breadcrumbs-divider" />
          </Fragment>
        );
      }

      return (
        <span key={crumb[0]}>
          <b>{crumb[0]}</b>
        </span>
      );
    });
  };

  return <div className="custom-breadcrumbs">{crumbs ? buildCrumbs() : <Skeleton width={150} height={15} />}</div>;
};

BreadCrumb.defaultProps = {
  crumbs: undefined
};

BreadCrumb.propTypes = {
  crumbs: PropTypes.instanceOf(Array)
};

export default BreadCrumb;
