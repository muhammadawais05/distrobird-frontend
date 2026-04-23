import Link from "next/link";
import PropTypes from "prop-types";
import {
  Accordion,
  AccordionItem,
  AccordionItemState,
  AccordionItemButton,
  AccordionItemHeading
} from "react-accessible-accordion";
import { withRouter } from "next/router";

import SuspenseComponent from "../suspense";
import { numberWithCommas2 } from "../../lib/number";
import SideBarLinkSkeletion from "../skeletons/sideBar/sideBarLinkSkeletion";
import AnimationWrapper from "../../containers/common/animations/animationWrapper";
import CollapsibleWrapper from "../../containers/common/animations/collapsibleWrapper";

const RegularSideBarBox = ({ auth, title, router, resourceItems, isAdmin }) => {
  const renderLinkSkeleton = () => <SideBarLinkSkeletion />;

  const renderLinks = ({ linkProps, count, name }) => {
    return linkProps.href ? (
      <Link {...linkProps}>
        <a>
          <span className="link-text">{name}</span>
          {count !== undefined && <span className="link-count">{numberWithCommas2(count)}</span>}
        </a>
      </Link>
    ) : (
      <a>
        <span className="link-text">{name}</span>
        {count !== undefined && <span className="link-count">{numberWithCommas2(count)}</span>}
      </a>
    );
  };

  const getResourceItems = () => {
    return resourceItems.map(({ name, type, href, as, count }) => {
      const linkProps = { href, as };
      const data = { name, count, linkProps };
      return (
        <li
          key={`${name}-${type}`}
          className={`sidebar-menu-item${router.pathname === linkProps.href ? " is-active" : ""}`}
        >
          <SuspenseComponent
            hasData
            auth={auth}
            component={renderLinks}
            skeleton={renderLinkSkeleton}
            data={count === null ? undefined : data}
          />
        </li>
      );
    });
  };

  const getTitle = () => {
    return (
      <li className="sidebar-menu-head collapsible">
        <span className="menu-title">{title}</span> <i className="fas fa-angle-down" aria-hidden="true" />
      </li>
    );
  };

  const titleUuid = title?.replace(/\s+/g, "");

  return (
    <div className="sub-sidebar-section">
      <ul className="sub-sidebar-menu">
        {title ? (
          <Accordion allowZeroExpanded allowMultipleExpanded preExpanded={[titleUuid]}>
            <AccordionItem uuid={titleUuid}>
              <AccordionItemHeading>
                {/* TODO USE CSS TO REMOVE THE DEFAULT ICON */}
                <AccordionItemButton>{getTitle()}</AccordionItemButton>
              </AccordionItemHeading>
              <AccordionItemState>
                {({ expanded }) => (
                  <AnimationWrapper>
                    {expanded && <CollapsibleWrapper uuid={titleUuid}>{getResourceItems()}</CollapsibleWrapper>}
                  </AnimationWrapper>
                )}
              </AccordionItemState>
            </AccordionItem>
          </Accordion>
        ) : (
          <>{getResourceItems()}</>
        )}
      </ul>
      {isAdmin && <hr />}
    </div>
  );
};

RegularSideBarBox.defaultProps = {
  isAdmin: true,
  title: undefined
};

RegularSideBarBox.propTypes = {
  isAdmin: PropTypes.bool,
  title: PropTypes.string,
  resourceItems: PropTypes.arrayOf(
    PropTypes.shape({
      count: PropTypes.number,
      href: PropTypes.string.isRequired,
      name: PropTypes.string.isRequired
    })
  ).isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  router: PropTypes.instanceOf(Object).isRequired
};

export default withRouter(RegularSideBarBox);
