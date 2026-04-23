import PropTypes from "prop-types";
import { connect } from "react-redux";
import debounce from "lodash/debounce";
import { useMemo, useState } from "react";
import Skeleton from "react-loading-skeleton";

import Team from "./team";
import Member from "./member";
import getPath from "../../../config/url";
import getModel from "../../../config/modelMap";
import { useWithSWR } from "../../../components/swr/withSWR";
import SuspenseComponent from "../../../components/suspense";
import getAssignables from "../../../actions/organizations/getAssignables";
import transferConference from "../../../actions/conferences/transferConference";
import { stringifyUrlAndParams, assignablesToSelectOptions } from "../../../lib/object";
import inviteMemberToConference from "../../../actions/conferences/inviteMemberToConference";

const Callables = ({
  auth,
  online,
  hangUp,
  getAssignables,
  currentCallData,
  transferConference,
  inviteMemberToConference
}) => {
  const [value, setValue] = useState("");
  const [options, setOptions] = useState();

  const transfer = (callableType, callableId) => {
    return new Promise((_, reject) => {
      if (!online || `${currentCallData.member_id}` !== `${auth.member.id}`) {
        reject();
        return;
      }

      transferConference({
        callable_id: callableId,
        callable_type: callableType,
        id: currentCallData.call_id
      })
        .then(() => {
          hangUp(true);
        })
        .catch(reject);
    });
  };

  const invite = (memberId) => {
    return new Promise((resolve, reject) => {
      if (!online || `${currentCallData.member_id}` !== `${auth.member.id}`) {
        reject();
      } else {
        inviteMemberToConference({
          member_id: memberId,
          id: currentCallData.call_id
        })
          .then(resolve)
          .catch(reject);
      }
    });
  };

  const baseUrl = useMemo(() => {
    if (auth.organization?.id)
      return getPath("assignablesPath", {
        organization_id: auth.organization.id
      }).as;

    return "";
  }, [auth.organization?.id]);

  const params = useMemo(() => {
    const data = {
      exclusions: {
        teams: { ids: [] },
        members: { ids: [] }
      },
      type: "for_like_name_and_username"
    };
    if (currentCallData.callable_type === getModel("team")) {
      data.exclusions.teams.ids.push(currentCallData.callable_id);
    } else {
      data.exclusions.members.ids.push(currentCallData.callable_id);
    }
    Object.values(currentCallData.members || {}).forEach((leg) => {
      data.exclusions.members.ids.push(leg.member_id);
    });
    return data;
  }, [currentCallData]);

  const swrParams = useMemo(() => ({ ...params, query: "", per_page: 15 }), [params]);

  const { data } = useWithSWR({
    auth,
    online,
    baseUrl,
    params: swrParams,
    fetcher: getAssignables
  });

  const defaultOptions = data ? assignablesToSelectOptions(data) : [];

  let handleAssignablesSearch = (val) => {
    const query = val.trim();
    if (!query.length) {
      setOptions(undefined);
      return;
    }

    if (!online) return;

    const url = stringifyUrlAndParams(baseUrl, { query, ...params });

    getAssignables(url).then((response) => {
      setOptions(assignablesToSelectOptions(response));
    });
  };

  handleAssignablesSearch = debounce(handleAssignablesSearch, 300);

  const onChange = (e) => {
    const val = e.target.value;
    setValue(val);
    handleAssignablesSearch(val);
  };

  const members = () => {
    const assignables = (options || defaultOptions).find((option) => option.label === "Members");

    if (!assignables) return "";

    return (
      <div className="dropdown-list-container">
        <div className="dropdown-menu-background">
          <div className="dropdown-menu-generic-header-container">
            <h6 className="dropdown-menu-generic-header">Teamates</h6>
          </div>
          <div className="dropdown-menu-script-inner">
            {assignables.options.map((option) => (
              <Member
                key={option.id}
                member={option}
                invite={invite}
                transfer={transfer}
                disableTransfer={!!currentCallData.callCampaign}
              />
            ))}
          </div>
        </div>
      </div>
    );
  };

  const teams = () => {
    const assignables = (options || defaultOptions).find((option) => option.label === "Teams");

    if (!assignables || currentCallData.callCampaign) return "";

    return (
      <div className="dropdown-list-container">
        <div className="dropdown-menu-background">
          <div className="dropdown-menu-generic-header-container">
            <h6 className="dropdown-menu-generic-header">Teams</h6>
          </div>
          <div className="dropdown-menu-script-inner">
            {assignables.options.map((option) => (
              <Team
                team={option}
                key={option.id}
                transfer={transfer}
                disableTransfer={!!currentCallData.callCampaign}
              />
            ))}
          </div>
        </div>
      </div>
    );
  };

  const renderSkeleton = () => <Skeleton height={30} />;

  return (
    <div>
      <div className="dropdown-menu assign-conversation for-call-participants is-dark is-opened">
        <div className="dropdown-content">
          <div className="dropdown-item head">
            <div className="dropdown-item">
              <div className="control has-icons-left has-icons-right">
                <SuspenseComponent
                  hasData
                  auth={auth}
                  data={data}
                  skeleton={renderSkeleton}
                  component={() => (
                    <>
                      <input
                        type="text"
                        value={value}
                        onChange={onChange}
                        className="input search-field"
                        placeholder="Search teammates &amp; teams"
                      />
                      <span className="icon is-small is-left search-icon">
                        <i className="fas fa-search" />
                      </span>
                    </>
                  )}
                />
              </div>
            </div>
          </div>
          <div className="dropdown-menu-body">
            {members()}
            {teams()}
          </div>
        </div>
      </div>
    </div>
  );
};

Callables.propTypes = {
  hangUp: PropTypes.func.isRequired,
  online: PropTypes.bool.isRequired,
  getAssignables: PropTypes.func.isRequired,
  transferConference: PropTypes.func.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  inviteMemberToConference: PropTypes.func.isRequired,
  currentCallData: PropTypes.instanceOf(Object).isRequired
};

export default connect(null, {
  getAssignables,
  transferConference,
  inviteMemberToConference
})(Callables);
