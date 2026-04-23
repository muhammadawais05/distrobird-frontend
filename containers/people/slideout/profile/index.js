import PropTypes from "prop-types";
import { connect } from "react-redux";
import { useRef, useMemo, useState, useEffect, useCallback } from "react";

import Tab from "./tab";
import Body from "./body";
import Thumbnail from "./thumbnail";
import getPath from "../../../../config/url";
import { checkMemberCan } from "../../../common/can/member";
import { dispatchOtherReplay } from "../../../../lib/object";
import { useWithSWR } from "../../../../components/swr/withSWR";
import getChannels from "../../../../actions/channels/getChannels";
import useOrgBalance from "../../../../components/hooks/useOrgBalance";
import createEnrichment from "../../../../actions/enrichments/createEnrichment";
import getEveryoneApiData from "../../../../actions/enrichments/getEveryoneApiData";
import { EDIT_PEOPLE, ENRICH_PEOPLE, ADD_OR_REMOVE_PEOPLE_FROM_GROUP } from "../../../../config/ability/constants";

const EDIT_ACTIONS = [EDIT_PEOPLE];
const ENRICH_ACTIONS = [ENRICH_PEOPLE];
const MODIFY_GROUP_ACTIONS = [ADD_OR_REMOVE_PEOPLE_FROM_GROUP];

const Profile = ({
  auth,
  tabs,
  data,
  online,
  resource,
  currentTab,
  getChannels,
  clearbitData,
  resourceType,
  setCurrentTab,
  updateResource,
  createEnrichment,
  getEveryoneApiData
}) => {
  const channelParams = useRef({
    per_page: "all",
    person_id: resource.id,
    type: "for_person_channels"
  });
  const eveyoneApiParams = useRef({ person_id: resource.id });

  const [defaultEmail, setDefaultEmail] = useState();
  const [defaultPhone, setDefaultPhone] = useState();
  const [otherChannels, setOtherChannels] = useState([]);
  const [enrichingEmail, setEnrichingEmail] = useState(false);
  const [enrichingPhone, setEnrichingPhone] = useState(false);

  const channelsBaseUrl = useMemo(() => {
    if (!auth.organization?.id) return undefined;

    return getPath("channelsPath", {
      organization_id: auth.organization.id
    }).as;
  }, [auth.organization?.id]);

  const everyoneApiBaseUrl = useMemo(() => {
    if (!auth.organization?.id) return undefined;

    return getPath("everyoneApiDataPath", {
      organization_id: auth.organization.id
    }).as;
  }, [auth.organization?.id]);

  const isEmailChannel = (channel) => channel.attributes.channel_type === "email";

  const fetchOn = useCallback(() => {
    if (resourceType === "site_visitor") throw new Error("stop");

    return true;
  }, [resourceType]);

  const { data: channelsData, mutateData: mutateChannels } = useWithSWR({
    auth,
    online,
    fetchOn,
    fetcher: getChannels,
    baseUrl: channelsBaseUrl,
    params: channelParams.current
  });

  const {
    data: everyoneApiData,
    mutateData: mutateEveryoneApi,
    mutateDataResource: deleteEveryoneApi
  } = useWithSWR({
    auth,
    online,
    fetchOn,
    fetcher: getEveryoneApiData,
    baseUrl: everyoneApiBaseUrl,
    params: eveyoneApiParams.current
  });

  const { hasCredit, toggleAddCredit } = useOrgBalance();

  const enrich = useCallback(() => {
    if (!online || enrichingEmail || enrichingPhone) return;

    toggleAddCredit();
    if (!hasCredit) return;

    dispatchOtherReplay(enrich);

    if (defaultPhone) {
      setEnrichingPhone(true);
      createEnrichment({ channel_id: defaultPhone.id })
        .then((response) => {
          if (everyoneApiData.everyone_api_data) {
            deleteEveryoneApi("everyone_api_data");
          }
          mutateEveryoneApi(response);
        })
        .finally(() => setEnrichingPhone(false));
    }

    if (defaultEmail) {
      setEnrichingEmail(true);
      createEnrichment({ channel_id: defaultEmail.id })
        .then((response) => {
          if (response.clearbit_data) {
            updateResource(
              {
                person: {
                  [resource.id]: {
                    ...resource,
                    attributes: {
                      ...resource.attributes,
                      clearbit_data_id: Object.keys(response.clearbit_data)[0]
                    }
                  }
                },
                ...response
              },
              false
            );
          }
        })
        .finally(() => setEnrichingEmail(false));
    }
  }, [
    online,
    resource,
    hasCredit,
    defaultEmail,
    defaultPhone,
    updateResource,
    enrichingEmail,
    enrichingPhone,
    toggleAddCredit,
    createEnrichment,
    mutateEveryoneApi,
    deleteEveryoneApi,
    everyoneApiData?.everyone_api_data
  ]);

  console.log(resourceType, channelsData);

  useEffect(() => {
    if (resourceType === "person" && channelsData?.channel) {
      let channelEmail;
      let channelPhone;

      const filteredChannels = Object.values(channelsData.channel).filter((channel) => {
        if (channel.attributes.is_default) {
          if (isEmailChannel(channel)) channelEmail = channel;
          else channelPhone = channel;
        }
        return !channel.attributes.is_default;
      });

      if (filteredChannels.length) setOtherChannels(filteredChannels);
      if (channelEmail) setDefaultEmail(channelEmail);
      if (channelPhone) setDefaultPhone(channelPhone);
    }
  }, [resourceType, channelsData?.channel]);

  const canEdit = checkMemberCan({ auth, actions: EDIT_ACTIONS });
  const canEnrich = checkMemberCan({ auth, actions: ENRICH_ACTIONS });
  const canModifyGroup = checkMemberCan({
    auth,
    actions: MODIFY_GROUP_ACTIONS
  });

  return (
    <section className="slideout-body">
      <section className="site-visit slideout-content-wrapper is-active">
        <Thumbnail
          enrich={enrich}
          resource={resource}
          canEnrich={canEnrich}
          resourceType={resourceType}
          defaultPhone={defaultPhone}
          defaultEmail={defaultEmail}
          clearbitData={clearbitData}
          enriching={enrichingEmail || enrichingPhone}
        />
        <Tab tabs={tabs} currentTab={currentTab} setCurrentTab={setCurrentTab} />
        <Body
          auth={auth}
          data={data}
          online={online}
          canEdit={canEdit}
          resource={resource}
          currentTab={currentTab}
          defaultPhone={defaultPhone}
          defaultEmail={defaultEmail}
          resourceType={resourceType}
          clearbitData={clearbitData}
          otherChannels={otherChannels}
          canModifyGroup={canModifyGroup}
          enrichingEmail={enrichingEmail}
          enrichingPhone={enrichingPhone}
          mutateChannels={mutateChannels}
          updateResource={updateResource}
          everyoneApiData={everyoneApiData}
        />
      </section>
    </section>
  );
};

Profile.defaultProps = {
  data: {},
  clearbitData: undefined,
  updateResource: undefined // todo if this is optional then we need to check when we call it
};

Profile.propTypes = {
  updateResource: PropTypes.func,
  online: PropTypes.bool.isRequired,
  data: PropTypes.instanceOf(Object),
  getChannels: PropTypes.func.isRequired,
  currentTab: PropTypes.string.isRequired,
  setCurrentTab: PropTypes.func.isRequired,
  resourceType: PropTypes.string.isRequired, // person or site_visitor
  clearbitData: PropTypes.instanceOf(Object),
  tabs: PropTypes.instanceOf(Array).isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  resource: PropTypes.instanceOf(Object).isRequired
};

export default connect(null, {
  getChannels,
  createEnrichment,
  getEveryoneApiData
})(Profile);
