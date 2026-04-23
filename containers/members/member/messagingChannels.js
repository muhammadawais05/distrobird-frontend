import PropTypes from "prop-types";
import { connect } from "react-redux";
import { useMemo } from "react";

import getPath from "../../../config/url";
import MessagingChannel from "../../common/messagingChannel";
import showMember from "../../../actions/members/showMember";
import { useWithSWR } from "../../../components/swr/withSWR";

const MessagingChannelsTab = ({ memberId, auth, online, showMember }) => {
  const baseUrl = useMemo(() => {
    if (auth.organization && memberId) {
      return getPath("showMemberPath", {
        id: memberId,
        organization_id: auth.organization.id
      }).as;
    }
    return undefined;
  }, [auth.organization, memberId]);

  const { data } = useWithSWR({ auth, online, baseUrl, fetcher: showMember });

  return <MessagingChannel auth={auth} online={online} assignableType="member" assignable={data?.member?.[memberId]} />;
};

MessagingChannelsTab.defaultProps = {
  memberId: undefined
};

MessagingChannelsTab.propTypes = {
  memberId: PropTypes.string,
  online: PropTypes.bool.isRequired,
  showMember: PropTypes.func.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired
};

export default connect(null, { showMember })(MessagingChannelsTab);
