import PropTypes from "prop-types";
import { connect } from "react-redux";
import { useCallback, useEffect, useState } from "react";

import {
  dispatchOtherReplay,
  stringifyUrlAndParams
} from "../../../../../lib/object";
import getPath from "../../../../../config/url";
import OrderMembers from "../../../../../components/orderMembers";
import getMembers from "../../../../../actions/members/getMembers";
import getRouteModeRankings from "../../../../../actions/routeModeRankings/getRouteModeRankings";
import updateRouteModeRankings from "../../../../../actions/routeModeRankings/updateRouteModeRankings";

const OrderMembersModal = ({
  auth,
  online,
  teamId,
  rankableId,
  getMembers,
  rankingType,
  rankableType,
  closeOrderingModal,
  getRouteModeRankings,
  updateRouteModeRankings
}) => {
  const [members, setMembers] = useState();
  const [submitting, setSubmitting] = useState(false);

  const [membersList, setMembersList] = useState();
  const [routeModeRankings, setRouteModeRankings] = useState();

  useEffect(() => {
    if (!online || members) return;

    const url = stringifyUrlAndParams(
      getPath("membersPath", { organization_id: auth.organization.id }).as,
      { team_id: teamId, type: "for_in_team", per_page: "all" }
    );
    getMembers(url)
      .then((data) => {
        setMembers(data.member);
      })
      .catch();
  }, [auth.organization?.id, getMembers, members, online, teamId]);

  useEffect(() => {
    if (!online || routeModeRankings) return;

    getRouteModeRankings(
      {
        order_by: rankingType,
        route_mode_rankable_id: rankableId,
        route_mode_rankable_type: rankableType
      },
      false
    )
      .then((data) => {
        setRouteModeRankings(data.data);
      })
      .catch();
  }, [
    online,
    rankableId,
    rankingType,
    rankableType,
    routeModeRankings,
    getRouteModeRankings
  ]);

  useEffect(() => {
    if (membersList || !members || !routeModeRankings) return;

    setMembersList(() => {
      const ary = [];
      routeModeRankings.forEach((rmr) => {
        if (members[rmr.attributes.member_id])
          ary.push(members[rmr.attributes.member_id].attributes);
      });
      return ary;
    });
  }, [routeModeRankings, membersList, members]);

  const submit = useCallback(() => {
    if (!online) return undefined;

    setSubmitting(true);
    dispatchOtherReplay(submit);

    const memberRouteModeRanking = routeModeRankings.reduce((obj, val) => {
      obj[val.attributes.member_id] = val.id;
      return obj;
    }, {});

    const newRankings = membersList.map((member, index) => ({
      [rankingType]: index + 1,
      id: memberRouteModeRanking[member.id]
    }));

    return updateRouteModeRankings({ route_mode_rankings: newRankings })
      .then(() => {
        closeOrderingModal();
      })
      .catch(() => {
        setSubmitting(false);
      });
  }, [
    online,
    membersList,
    rankingType,
    routeModeRankings,
    closeOrderingModal,
    updateRouteModeRankings
  ]);

  return (
    <OrderMembers
      submit={submit}
      members={membersList}
      setMembers={setMembersList}
      disabled={!online || submitting}
      closeOrderingModal={closeOrderingModal}
    />
  );
};

OrderMembersModal.propTypes = {
  online: PropTypes.bool.isRequired,
  teamId: PropTypes.string.isRequired,
  getMembers: PropTypes.func.isRequired,
  rankableId: PropTypes.string.isRequired,
  rankingType: PropTypes.string.isRequired,
  rankableType: PropTypes.string.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  closeOrderingModal: PropTypes.func.isRequired,
  getRouteModeRankings: PropTypes.func.isRequired,
  updateRouteModeRankings: PropTypes.func.isRequired
};

export default connect(null, {
  getMembers,
  getRouteModeRankings,
  updateRouteModeRankings
})(OrderMembersModal);
