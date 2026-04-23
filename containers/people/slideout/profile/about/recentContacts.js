import PropTypes from "prop-types";
import { connect } from "react-redux";
import { useCallback, useMemo, useRef } from "react";

import getPath from "../../../../../config/url";
import Image from "../../../../../components/image";
import getModel from "../../../../../config/modelMap";
import { addNbspToTip } from "../../../../../lib/object";
import { useWithSWR } from "../../../../../components/swr/withSWR";
import SuspenseComponent from "../../../../../components/suspense";
import getContactEvents from "../../../../../actions/contactEvents/getContactEvents";
import RecentContactsSkeleton from "../../../../../components/skeletons/people/recentContact";

const RecentContacts = ({ auth, online, resource, resourceType, getContactEvents }) => {
  const params = useRef({
    per_page: 5,
    contactable_id: resource.id,
    type: "for_recent_contacts",
    contactable_type: resourceType
  });

  const baseUrl = useMemo(() => {
    return getPath("contactEventsPath", {
      organization_id: auth.organization.id
    }).as;
  }, [auth.organization.id]);

  const { data } = useWithSWR({
    auth,
    online,
    baseUrl,
    params: params.current,
    fetcher: getContactEvents
  });

  // TODO .. we need to fetch the thumbnail actually
  const renderImage = (imageUrl) => (
    <Image src={`${imageUrl}`} alt="team member avatar" className="recent-contact-img" />
  );

  const renderInitial = (name, colorCode) => (
    <div style={{ backgroundColor: colorCode }} className="recent-contact-img avatar-placeholder">
      {name[0]}
    </div>
  );

  const getTeamName = useCallback(
    (attributes) => {
      // If assignable is team and team still exists, append team name to data-tipe
      if (attributes.assignable_type === getModel("team"))
        return data.team?.[attributes.assignable_id]?.attributes?.name;
    },
    [data?.team]
  );

  const memberThumbnail = useCallback(
    (attributes, member) => {
      const teamName = getTeamName(attributes);
      const memberName = member.attributes.name;
      const colorCode = member.attributes.color_code;
      const imageUrl = member.attributes.picture?.[0]?.url;
      const dataTip = teamName ? `${memberName}\n ${teamName}` : memberName;

      return (
        <div key={member.id} data-tip={addNbspToTip(dataTip)} className="recent-contact qtip tip-bottom">
          {imageUrl ? renderImage(imageUrl) : renderInitial(memberName, colorCode)}
        </div>
      );
    },
    [getTeamName]
  );

  const renderData = useCallback(() => {
    const members = [];
    Object.values(data?.contact_event || {}).forEach(({ attributes }) => {
      const member = data.member?.[attributes.member_id]; // it's possible the member has left the organization
      if (member) members.push(memberThumbnail(attributes, member));
    });
    return members.length ? members : "No Recent Contacts";
  }, [data?.contact_event, data?.member, memberThumbnail]);

  const renderSkeleton = () => <RecentContactsSkeleton />;

  return (
    <div className="user-info-block is-left is-marginless">
      <div className="user-info-head">
        <b>Recently spoke with</b>
      </div>
      <div className="recent-contact-wrapper">
        <SuspenseComponent hasData auth={auth} data={data} component={renderData} skeleton={renderSkeleton} />
      </div>
    </div>
  );
};

RecentContacts.propTypes = {
  online: PropTypes.bool.isRequired,
  resourceType: PropTypes.string.isRequired,
  getContactEvents: PropTypes.func.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  resource: PropTypes.instanceOf(Object).isRequired
};

export default connect(null, { getContactEvents })(RecentContacts);
