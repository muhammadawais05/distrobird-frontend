import Router from "next/router";
import PropTypes from "prop-types";
import { connect } from "react-redux";
import { useState, useMemo, useCallback, useEffect } from "react";

import getPath from "../../../config/url";
import SuspenseComponent from "../../../components/suspense";
import { landingPagePath } from "../../../lib/authOperations";
import useWithSwrPages from "../../../components/swr/withSwrPages";
import getUserOrganizations from "../../../actions/users/getUserOrganizations";
import { isEnterKeyEvent, perPage, stringifyUrlAndParams } from "../../../lib/object";
import getUserOrganizationMember from "../../../actions/users/getUserOrganizationMember";
import WorkspaceItemsBlockSleleton from "../../../components/skeletons/workSpace/workSpaceBlock";

const EMPTY_OBJECT = {};

// TODO clean this up
const ChooseWorkSpaceList = ({ auth, query, online, Component, getUserOrganizations, getUserOrganizationMember }) => {
  const [params, setParams] = useState({
    query,
    normalize: true,
    type: "for_user_organizations"
  });

  const baseUrl = useMemo(() => {
    if (auth.user?.id) {
      return getPath("userOrganizationsPath", {
        id: auth.user.id
      }).as;
    }
    return "";
  }, [auth.user?.id]);

  const fetchOn = () => !!auth.user;

  const { data, loadMore, isLoadingMore, isReachingEnd, clearSwrPages } = useWithSwrPages({
    auth,
    online,
    params,
    baseUrl,
    fetchOn,
    resource: "organization",
    fetcher: getUserOrganizations
  });

  const onChooseWorkspace = useCallback(
    (organizationId) => {
      if (!online) return;

      const currentPath = Router.asPath;
      const { name } = data.organization[organizationId].attributes;
      Router.push(stringifyUrlAndParams(getPath("switchingWorkspacePath").as, { name })).then(() => {
        const workspaceParams = { organization_id: organizationId, type: "for_user_organization_member" };
        if (auth.member?.id) workspaceParams.member_id = auth.member.id;
        getUserOrganizationMember(workspaceParams)
          .then(({ organization, organizationStat }) => {
            const pathParams = { organization_id: organization.attributes.slug };
            const pathName = landingPagePath(organization, organizationStat.attributes);
            Router.push(getPath(pathName, pathParams).as);
          })
          .catch(() => {
            Router.push(currentPath);
          });
      });
    },
    [getUserOrganizationMember, online, data]
  );

  useEffect(() => {
    setParams((currentParams) => ({ ...currentParams, query }));
  }, [query]);

  const renderWorkSpaceSkeleton = useCallback(() => <WorkspaceItemsBlockSleleton />, []);

  useEffect(() => {
    clearSwrPages(baseUrl, params);
  }, [baseUrl, clearSwrPages, params]);

  const orgIds = useMemo(() => {
    return Object.keys(data?.organization || {}).reverse();
  }, [data?.organization]);

  const renderResourceItems = useCallback(() => {
    if (orgIds.length) {
      return orgIds.map((id) => {
        const props = {
          id,
          data,
          isEnterKeyEvent, // TODO there is no need to pass this in as props.. import directly in component
          onChooseWorkspace
        };
        return <Component {...props} key={id} />;
      });
    }
    if (!isLoadingMore) {
      // This should only show up if there are really no items returned. Shouldn't show up on initial get.
      return <div className="workspace-result-empty">No workspaces to display</div>;
    }
  }, [data, isLoadingMore, onChooseWorkspace, orgIds]);

  const renderWorkSpaceItems = useCallback(() => {
    return (
      <>
        {renderResourceItems(isLoadingMore)}
        {isLoadingMore ? (
          renderWorkSpaceSkeleton()
        ) : isReachingEnd || orgIds.length % perPage ? (
          ""
        ) : (
          <a
            tabIndex="0"
            role="button"
            onClick={loadMore}
            className="more-workspaces"
            onKeyUp={(e) => isEnterKeyEvent(e) && loadMore()}
          >
            Load more workspaces
          </a>
        )}
        <hr />
      </>
    );
  }, [isLoadingMore, isReachingEnd, loadMore, orgIds.length, renderResourceItems, renderWorkSpaceSkeleton]);

  return (
    <SuspenseComponent
      hasData
      auth={auth}
      component={renderWorkSpaceItems}
      skeleton={renderWorkSpaceSkeleton}
      data={data ? EMPTY_OBJECT : undefined}
    />
  );
};

ChooseWorkSpaceList.propTypes = {
  online: PropTypes.bool.isRequired,
  query: PropTypes.string.isRequired,
  Component: PropTypes.number.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  getUserOrganizations: PropTypes.func.isRequired,
  getUserOrganizationMember: PropTypes.func.isRequired
};

export default connect(null, { getUserOrganizations, getUserOrganizationMember })(ChooseWorkSpaceList);
