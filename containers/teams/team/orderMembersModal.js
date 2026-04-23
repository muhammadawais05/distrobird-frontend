import PropTypes from "prop-types";
import { connect } from "react-redux";
import { useCallback, useEffect, useState } from "react";

import getPath from "../../../config/url";
import showTeam from "../../../actions/teams/showTeam";
import OrderMembers from "../../../components/orderMembers";
import { dispatchOtherReplay, stringifyUrlAndParams } from "../../../lib/object";

// NOTE: used by call and sms settings
const OrderMembersModal = ({ auth, online, teamId, showTeam, rankingType, updateAction, closeOrderingModal }) => {
  const [members, setMembers] = useState();
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (!online || members) return;

    const url = stringifyUrlAndParams(
      getPath("teamPath", {
        id: teamId,
        organization_id: auth.organization.id
      }).as,
      { type: "for_ordering", order_by: rankingType }
    );
    showTeam(url, false).then((data) => {
      const roles = {};
      const membersArr = [];
      (data.data?.included || []).forEach((included) => {
        if (included.type === "role") {
          roles[included.id] = included;
        }
      });
      (data.data?.included || []).forEach((included) => {
        if (included.type === "member") {
          membersArr.push({ ...included.attributes, role: roles[included.attributes.role_id].attributes.name });
        }
      });
      setMembers(membersArr);
    });
  }, [auth.organization, members, online, rankingType, showTeam, teamId]);

  const submit = useCallback(() => {
    if (!online) return undefined;

    setSubmitting(true);
    dispatchOtherReplay(submit);

    const finalOrder = members.map((member, index) => {
      return { value: index + 1, member_id: member.id };
    });
    return updateAction({
      team_id: teamId,
      team_members: finalOrder,
      ranking_type: rankingType
    })
      .then(() => {
        closeOrderingModal();
      })
      .catch(() => setSubmitting(false));
  }, [online, teamId, members, rankingType, updateAction, closeOrderingModal]);

  return (
    <OrderMembers
      submit={submit}
      members={members}
      setMembers={setMembers}
      submitting={submitting}
      disabled={!online || submitting}
      closeOrderingModal={closeOrderingModal}
    />
  );
};

OrderMembersModal.propTypes = {
  online: PropTypes.bool.isRequired,
  showTeam: PropTypes.func.isRequired,
  teamId: PropTypes.string.isRequired,
  updateAction: PropTypes.func.isRequired,
  rankingType: PropTypes.string.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  closeOrderingModal: PropTypes.func.isRequired
};

export default connect(null, { showTeam })(OrderMembersModal);
