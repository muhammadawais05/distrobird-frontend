import pluralize from "pluralize";
import PropTypes from "prop-types";
import { connect } from "react-redux";
import { useRouter } from "next/router";
import { Field, Form } from "react-final-form";
import { useMemo, useState, useEffect, useCallback } from "react";

import {
  titleize,
  isPresent,
  omitObjectKey,
  parse422Errors,
  stripValueObject,
  dispatchOtherReplay,
  stringifyUrlAndParams
} from "../../../../../../lib/object";
import getPath from "../../../../../../config/url";
import TeamCard from "../../../../../teams/team/teamCard";
import { FORM_SUBSCRIPTION } from "../../../../../../config/form";
import MemberCard from "../../../../../members/member/memberCard";
import SuspenseComponent from "../../../../../../components/suspense";
import updatePrompt from "../../../../../../actions/prompt/updatePrompt";
import getModel, { getModelName } from "../../../../../../config/modelMap";
import AssignablesSearch from "../../../../../assignable/assignablesSearch";
import showSequence from "../../../../../../actions/sequences/showSequence";
import generalNotification from "../../../../../../lib/notifications/general";
import Members from "../../../../../../components/skeletons/sequences/members";
import { openToastr } from "../../../../../../reducers/toastrBox/toastrBoxReducer";
import createSequenceAssignable from "../../../../../../actions/sequenceAssignables/createSequenceAssignable";
import destroySequenceAssignable from "../../../../../../actions/sequenceAssignables/destroySequenceAssignable";

const Component = ({
  auth,
  online,
  sequence,
  afterSave,
  openToastr,
  onCloseModal,
  updatePrompt,
  showSequence,
  createSequenceAssignable,
  destroySequenceAssignable
}) => {
  const router = useRouter();
  const [error, setError] = useState(null);
  const [indexData, setIndexData] = useState({});

  const cannotSend = useCallback(() => !online || !auth.organization?.id, [online, auth.organization?.id]);

  useEffect(() => {
    if (!Object.keys(indexData).length && !cannotSend()) {
      const url = stringifyUrlAndParams(
        getPath("showSequencePath", {
          id: sequence.id,
          organization_id: auth.organization.id
        }).as,
        { type: "for_sequence_assignables" }
      );

      showSequence(url).then((response) => setIndexData(response));
    }
  }, [indexData, cannotSend, sequence, showSequence, auth.organization.id]);

  const destroyAssignable = (id, assignableType) => {
    if (cannotSend()) return undefined;

    dispatchOtherReplay(destroyAssignable, id);
    return destroySequenceAssignable(id)
      .then((res) => {
        openToastr(
          generalNotification({
            resource: "sequences",
            notificationText: `${titleize(assignableType)} removed successfully`
          })
        );
        setIndexData({
          ...indexData,
          sequence_assignable: omitObjectKey(indexData.sequence_assignable, id)
        });
        afterSave(res);
        updatePrompt({ open: false });
      })
      .catch();
  };

  const deleteAssignable = ({ id, title, assignableType }) => {
    updatePrompt({
      open: true,
      confirmText: "Delete",
      headerText: `Remove ${title}`,
      disableWith: online ? undefined : "Delete",
      callback: () => destroyAssignable(id, assignableType),
      message: `${title} will be removed from this sequence. Note that any phone number, verified number or email inbox assigned to ${title} will also be removed from steps in this sequence.`
    });
  };

  const renderAssignables = () => {
    return Object.values(indexData.sequence_assignable || {}).map((aa) => {
      const assignable = indexData[getModelName(aa.attributes.assignable_type)][aa.attributes.assignable_id];
      const data = {
        id: aa.id,
        key: aa.id,
        onClick: deleteAssignable,
        title: assignable.attributes.name
      };
      return aa.attributes.assignable_type === getModel("team") ? (
        <TeamCard
          {...data}
          label={`${pluralize("member", assignable.attributes.team_members_count, true)}`}
          membersCount={assignable.attributes.team_members_count}
          members={assignable.attributes.first_three_team_member_ids.map((id) => indexData.member[id])}
        />
      ) : (
        <MemberCard {...data} label={assignable.attributes.email} colorCode={assignable.attributes.color_code} />
      );
    });
  };

  const assignableParams = useMemo(() => {
    const data = {
      exclusions: {
        teams: { ids: [] },
        members: { ids: [] }
      }
    };
    Object.values(indexData.sequence_assignable || {}).forEach((item) => {
      const name = pluralize(getModelName(item.attributes.assignable_type));
      data.exclusions[name].ids.push(item.attributes.assignable_id);
    });
    return data;
  }, [indexData.sequence_assignable]);

  const validate = (values) => {
    const errors = {};
    if (!isPresent(values.assignables) && !isPresent(indexData.sequence_assignable)) {
      errors.assignables = "A team or member is required";
    }
    return errors;
  };

  const onSubmit = (values) => {
    if (cannotSend()) return undefined;

    const data = { assignables: {}, sequence_id: sequence.id };

    let str = "";
    Object.values(stripValueObject(values.assignables)).forEach((item) => {
      str = item.split("-");
      data.assignables[str[0]] = data.assignables[str[0]] || [];
      data.assignables[str[0]].push(str[1]);
    });

    dispatchOtherReplay(onSubmit, values);
    return createSequenceAssignable(data)
      .then((res) => {
        openToastr(
          generalNotification({
            resource: "sequences",
            notificationText: "Sequence members/teams saved successfully"
          })
        );
        afterSave(res);
        const seq = Object.values(res.sequence)[0];
        if (seq.attributes.ready_to_start && seq.attributes.status === "draft") {
          router.push(
            getPath("showSequencePath", {
              id: sequence.id,
              organization_id: auth.organization.attributes.slug
            }).as
          );
        } else {
          onCloseModal();
        }
      })
      .catch((err) => parse422Errors(err, setError));
  };

  return (
    <Form
      onSubmit={onSubmit}
      validate={validate}
      subscription={FORM_SUBSCRIPTION}
      render={({ hasValidationErrors, submitting, handleSubmit }) => {
        return (
          <form onSubmit={handleSubmit}>
            <div className="relay-modal-body form-body no-scroll">
              {error && <p className="error-toast">{error.detail}</p>}
              <div className="input-group">
                <label htmlFor="assign-team-member" className="input-label single-line">
                  {/* // TODO use vocab */}
                  <div className="label-text">Assign Reps to sequence</div>
                </label>

                <Field
                  multi
                  clearable
                  searchable
                  auth={auth}
                  online={online}
                  name="assignables"
                  params={assignableParams}
                  component={AssignablesSearch}
                  placeholder="Select member/team"
                />
                <div className="input-sub-group">
                  <SuspenseComponent
                    hasData
                    auth={auth}
                    data={indexData}
                    skeleton={Members}
                    component={renderAssignables}
                  />
                </div>
              </div>
            </div>
            <footer className="relay-modal-footer">
              <button type="button" onClick={onCloseModal} className="button is-outlined">
                Cancel
              </button>
              <button
                type="submit"
                disabled={submitting || hasValidationErrors}
                className={`button is-link${submitting ? " is-loading-custom" : ""}`}
              >
                Save
              </button>
            </footer>
          </form>
        );
      }}
    />
  );
};

Component.propTypes = {
  online: PropTypes.bool.isRequired,
  afterSave: PropTypes.func.isRequired,
  openToastr: PropTypes.func.isRequired,
  updatePrompt: PropTypes.func.isRequired,
  onCloseModal: PropTypes.func.isRequired,
  showSequence: PropTypes.func.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  sequence: PropTypes.instanceOf(Object).isRequired,
  createSequenceAssignable: PropTypes.func.isRequired,
  destroySequenceAssignable: PropTypes.func.isRequired
};

export default connect(null, {
  openToastr,
  updatePrompt,
  showSequence,
  createSequenceAssignable,
  destroySequenceAssignable
})(Component);
