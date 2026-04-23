import Router from "next/router";
import PropTypes from "prop-types";
import { connect } from "react-redux";

import { useWithSWR } from "../../components/swr/withSWR";
import { landingPagePath } from "../../lib/authOperations";
import { ONLY_FOCUS_REVALIDATION } from "../../config/swr";
import useIsClient from "../../components/hooks/useIsClient";
import getCurrentUser from "../../actions/users/getCurrentUser";
import getPath, { isPathType, viewWithCompletedOrg } from "../../config/url";

const onAuthPath = (pathname) => isPathType(pathname, "auth");
const onAdminPath = (pathname) => isPathType(pathname, "admin");
const onStaticPath = (pathname) => isPathType(pathname, "static");

const signInPath = getPath("signInPath").href;
const currentUserPath = getPath("currentUserPath").as;
const newWorkspacePath = getPath("newWorkspacePath").href;
const chooseWorkSpacePath = getPath("chooseWorkSpacePath").as;
const partnerAccountsPath = getPath("partnerAccountsPath").href;

const withUser = (WrappedComponent) => {
  const WithUser = (props) => {
    const isClient = useIsClient();

    let redirectTo;
    const pathname = isClient ? Router.pathname : "";

    const {
      online,
      getCurrentUser,
      organizationStat,
      auth: { user, member, organization }
    } = props;

    const fetchOn = () => true;

    useWithSWR({
      online,
      fetchOn,
      fetcher: getCurrentUser,
      baseUrl: currentUserPath,
      config: ONLY_FOCUS_REVALIDATION
    });

    const notAdmin = () => user.attributes.role !== "admin";

    const dashboardPath = () => {
      const {
        attributes: { slug }
      } = organization;
      const pathName = landingPagePath(organization, organizationStat);
      return getPath(pathName, { organization_id: slug }).as;
    };

    const chooseWorkspaceOrDashboardPath = () => (organization ? dashboardPath() : chooseWorkSpacePath);

    // Handle Redirects
    // User who isn't authenticated but trying to visit an authenticated page. User need to sign in.
    // Need to set the link to redirect a user to who tried to visit an authenticated page without signing in
    // Using storage instead of query params to reduce redirect exploits
    const noUserAndNotOnAuthPath = () => {
      if (user === null && !onAuthPath(pathname)) {
        const str = window.location.href.substring(window.location.origin.length);
        // TODO: this needs to consider other paths
        // NOTE: this works because current dashboardPaths are /organizations/xyz
        const slug = str.split("/", 4)[2];
        sessionStorage.setItem("RedirectInfo", JSON.stringify({ redirect_url: str, organization_slug: slug }));
        return (redirectTo = signInPath);
      }
      return undefined;
    };

    // RedirectInfo is present either from noUserAndNotOnAuthPath or
    // when a user accepts an invite, signs in with social login that redirects
    const redirectionRequired = () => {
      if (pathname !== signInPath) return;

      redirectTo = sessionStorage.getItem("RedirectInfo");
      if (redirectTo) return (redirectTo = JSON.parse(redirectTo).redirect_url);

      redirectTo = sessionStorage.getItem("InvitationId");
      if (redirectTo) return (redirectTo = getPath("AcceptInvitationPath").as);
    };
    // End Handle Redirects

    // When a user just signs up or returns to initial signup process
    const userHasNoOrg = () => {
      if (user.attributes.members_count === 0 && pathname !== newWorkspacePath) return (redirectTo = newWorkspacePath);

      return undefined;
    };

    // Note that if a user logs in and that user has one org, member object will be present from backend response
    // and we will automatically send user to the org's dash. Nonetheless, we might also do the former if a user was
    // redirected to sign in from an org's dashboard url in noUserAndNotOnAuthPath.
    const userIsLoggedInButNoOrgSelected = () => {
      if (
        user.attributes.members_count > 1 &&
        !member &&
        pathname !== newWorkspacePath &&
        pathname !== chooseWorkSpacePath
      )
        return (redirectTo = chooseWorkSpacePath);

      return undefined;
    };

    // Users who have logged into an org should only see org related paths
    // Ex. They should not see sign in/up pages or onboarding pages (if org profile is complete)
    // or dashboards of other orgs. This code doesn't affect static pages
    const orgSelectedButNotOnOrgPaths = () => {
      if (
        organization &&
        ((Router.query.organization_id && Router.query.organization_id !== organization.attributes.slug) ||
          (member?.attributes?.status === "completed" && !viewWithCompletedOrg(pathname)))
      )
        return (redirectTo = dashboardPath());

      return undefined;
    };

    // Admin and partners should see only admin and partner routes respectively
    const isForbidden = () => {
      if (
        notAdmin() &&
        (onAdminPath(pathname) || (!organization?.attributes?.partner_id && pathname === partnerAccountsPath))
      )
        return (redirectTo = chooseWorkspaceOrDashboardPath());

      return undefined;
    };

    // When user creates or selects an incomplete org, they must finish onboarding for the org
    const userOrgProfileIsIncomplete = () => {
      if (!member) return;

      const memberStatus = member.attributes.status;
      if (memberStatus === "completed") return;

      if (memberStatus === "created_org" || memberStatus === "invited") {
        const connectEmailPath = getPath("connectEmailPath");
        if (pathname !== connectEmailPath.href) return (redirectTo = connectEmailPath.as);
      } else if (user.attributes.unconfirmed_email) {
        const confirmEmailPath = getPath("confirmEmailPath");
        if (pathname !== confirmEmailPath.href) return (redirectTo = confirmEmailPath.as);
      } else if (memberStatus === "connected_email") {
        const pickFreeNumberPath = getPath("pickFreeNumberPath");
        if (pathname !== pickFreeNumberPath.href) return (redirectTo = pickFreeNumberPath.as);
      } else if (memberStatus === "picked_free_number") {
        const inviteMembersPath = getPath("inviteMembersPath");
        if (pathname !== inviteMembersPath.href) return (redirectTo = inviteMembersPath.as);
      }
    };

    // when user is undefined move on to the component and render the component's skeleton
    // This block will not run on server since user will always be undefined on server. We also don't want to run these checks on static pages.
    if (user !== undefined && pathname && !onStaticPath(pathname)) {
      if (noUserAndNotOnAuthPath()) {
      } else if (user) {
        redirectionRequired() ||
          userHasNoOrg() ||
          userOrgProfileIsIncomplete() ||
          userIsLoggedInButNoOrgSelected() ||
          isForbidden() ||
          orgSelectedButNotOnOrgPaths();
      }
    }

    if (redirectTo) Router.push(redirectTo);
    return redirectTo ? null : <WrappedComponent {...props} />;
  };

  function mapStateToProps({ auth, organizationStat }) {
    return { auth, organizationStat };
  }

  WithUser.propTypes = {
    online: PropTypes.bool.isRequired,
    getCurrentUser: PropTypes.func.isRequired,
    auth: PropTypes.instanceOf(Object).isRequired,
    organizationStat: PropTypes.instanceOf(Object).isRequired
  };

  return connect(mapStateToProps, { getCurrentUser })(WithUser);
};

export default withUser;
