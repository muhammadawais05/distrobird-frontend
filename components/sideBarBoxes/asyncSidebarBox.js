import Link from "next/link";
import PropTypes from "prop-types";
import {
  Accordion,
  AccordionItem,
  AccordionItemButton,
  AccordionItemHeading,
  AccordionItemState
} from "react-accessible-accordion";
import { useRouter } from "next/router";

import LoadMore from "../loadMore";
import getPath from "../../config/url";
import SuspenseComponent from "../suspense";
import { doNothing } from "../../lib/object";
import { numberWithCommas2 } from "../../lib/number";
import AysnSideBarLinkSkeletion from "../skeletons/sideBar/asyncSideBarBox";
import SideBarLinkSkeletion from "../skeletons/sideBar/sideBarLinkSkeletion";
import AnimationWrapper from "../../containers/common/animations/animationWrapper";
import CollapsibleWrapper from "../../containers/common/animations/collapsibleWrapper";

const params = { per_page: 10 };

const AsyncSidebarBox = ({
  auth,
  title,
  online,
  onData,
  baseUrl,
  pathname,
  emptyState,
  defaultRows,
  setCallbacks,
  resourceName,
  resourceLoader,
  statCountColumn,
  organizationStat,
  resourceNameColumn,
  resourceCountColumn
}) => {
  const router = useRouter();

  const renderLoadMore = (resourceCount, loading) => {
    if (loading) return <a className="sidebar-menu-more">Loading...</a>;

    if (
      resourceCount &&
      statCountColumn &&
      auth.organization &&
      organizationStat[statCountColumn] !== undefined &&
      organizationStat[statCountColumn] > resourceCount
    )
      return <a className="sidebar-menu-more">+ {organizationStat[statCountColumn] - resourceCount} Load More</a>;

    return null;
  };

  const renderLinkSkeleton = () => <AysnSideBarLinkSkeletion />;

  const renderDefaultRow = ({ linkName, pathName, resourceCount }) => {
    const linkProps = getPath(pathName, {
      organization_id: auth.organization.attributes.slug
    });
    return (
      <li key={linkName} className={`sidebar-menu-item${router.pathname === linkProps.href ? " is-active" : ""}`}>
        <Link {...linkProps}>
          <a>
            <span className="link-text">{linkName}</span>
            <span className="link-count">{resourceCount}</span>
          </a>
        </Link>
      </li>
    );
  };

  const renderDefaultRowSkeleton = (linkName) => (
    <li key={linkName} className="sidebar-menu-item">
      <SideBarLinkSkeletion />
    </li>
  );

  const renderDefaultRows = () => {
    return defaultRows.map((row) => {
      const { linkName, resourceCount } = row;
      return (
        <SuspenseComponent
          hasData
          auth={auth}
          key={linkName}
          component={renderDefaultRow}
          data={resourceCount === null ? undefined : row}
          skeleton={() => renderDefaultRowSkeleton(linkName)}
        />
      );
    });
  };

  const renderRow = (id, data) => {
    const item = data[resourceName][id];
    const linkProps = getPath(pathname, {
      id,
      organization_id: auth.organization.attributes.slug
    });

    return (
      <li key={id} className={`sidebar-menu-item${router.pathname === linkProps.href ? " is-active" : ""}`}>
        <Link {...linkProps}>
          <a>
            <span className="link-text">{item.attributes[resourceNameColumn]}</span>
            <span className="link-count">{numberWithCommas2(item.attributes[resourceCountColumn])}</span>
          </a>
        </Link>
      </li>
    );
  };

  const titleUuid = title.replace(/\s+/g, "");

  return (
    <div className="sub-sidebar-section">
      <ul className="sub-sidebar-menu">
        <Accordion allowZeroExpanded allowMultipleExpanded preExpanded={[titleUuid]}>
          <AccordionItem uuid={titleUuid}>
            <AccordionItemHeading>
              <AccordionItemButton>
                <li className="sidebar-menu-head collapsible">
                  <span className="menu-title">{title}</span>
                  <i className="fas fa-angle-down" aria-hidden="true" />
                </li>
              </AccordionItemButton>
            </AccordionItemHeading>
            <AccordionItemState>
              {({ expanded }) => (
                <AnimationWrapper>
                  {expanded && (
                    <CollapsibleWrapper uuid={titleUuid}>
                      {renderDefaultRows()}
                      <LoadMore
                        auth={auth}
                        onData={onData}
                        online={online}
                        params={params}
                        baseUrl={baseUrl}
                        renderRow={renderRow}
                        setCallbacks={setCallbacks}
                        resourceName={resourceName}
                        renderEmptyState={emptyState}
                        resourceLoader={resourceLoader}
                        renderLoadMore={renderLoadMore}
                        renderSkeleton={renderLinkSkeleton}
                      />
                    </CollapsibleWrapper>
                  )}
                </AnimationWrapper>
              )}
            </AccordionItemState>
          </AccordionItem>
        </Accordion>
      </ul>
      <hr />
    </div>
  );
};

AsyncSidebarBox.defaultProps = {
  baseUrl: "",
  defaultRows: [],
  onData: doNothing,
  setCallbacks: doNothing,
  statCountColumn: undefined
};

AsyncSidebarBox.propTypes = {
  onData: PropTypes.func,
  baseUrl: PropTypes.string,
  setCallbacks: PropTypes.func,
  statCountColumn: PropTypes.string,
  online: PropTypes.bool.isRequired,
  title: PropTypes.string.isRequired,
  emptyState: PropTypes.func.isRequired,
  pathname: PropTypes.string.isRequired,
  defaultRows: PropTypes.instanceOf(Array),
  resourceName: PropTypes.string.isRequired,
  resourceLoader: PropTypes.func.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  resourceNameColumn: PropTypes.string.isRequired,
  resourceCountColumn: PropTypes.string.isRequired,
  organizationStat: PropTypes.instanceOf(Object).isRequired
};

export default AsyncSidebarBox;
