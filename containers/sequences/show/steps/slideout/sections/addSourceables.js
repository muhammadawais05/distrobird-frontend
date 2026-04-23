import pluralize from "pluralize";
import PropTypes from "prop-types";
import { connect } from "react-redux";
import { Field } from "react-final-form";
import Skeleton from "react-loading-skeleton";
import { useEffect, useMemo, useCallback, useState } from "react";

import {
  camelize,
  isPresent,
  omitObjectKey, // NOTE: this is in use below but linter doesn't highlight it
  dispatchOtherReplay,
  stringifyUrlAndParams
} from "../../../../../../lib/object";
import getPath from "../../../../../../config/url";
import NumberCard from "../../../../../sourceables/numberCard";
import { getModelName } from "../../../../../../config/modelMap";
import SuspenseComponent from "../../../../../../components/suspense";
import EmailInboxCard from "../../../../../sourceables/emailInboxCard";
import updatePrompt from "../../../../../../actions/prompt/updatePrompt";
import NumberGroupCard from "../../../../../sourceables/numberGroupCard";
import showSequence from "../../../../../../actions/sequences/showSequence";
import SourceablesSearch from "../../../../../sourceables/sourceablesSearch";
import destroyCampaignSourceable from "../../../../../../actions/campaignSourceables/destroyCampaignSourceable";

const CardComp = {
  number: NumberCard,
  email_inbox: EmailInboxCard,
  number_group: NumberGroupCard
};

const AddSourceables = ({
  auth,
  multi,
  online,
  campaign,
  sequence,
  inputName,
  placeholder,
  updatePrompt,
  showSequence,
  sourceableTypes,
  sourceableFetcher,
  destroyCampaignSourceable
}) => {
  const [assignables, setAssignables] = useState();
  const [sourceableData, setSourceableData] = useState();

  const cannotSend = useCallback(() => !online || !auth.organization?.id, [online, auth.organization?.id]);

  useEffect(() => {
    if (!sourceableData && !cannotSend()) {
      sourceableFetcher({
        id: campaign.id,
        type: "for_campaign_sourceables"
      }).then((response) => setSourceableData(response));
    }
  }, [cannotSend, campaign.id, sourceableData, sourceableFetcher]);

  useEffect(() => {
    if (!assignables && !cannotSend()) {
      const url = stringifyUrlAndParams(
        getPath("showSequencePath", {
          id: sequence.id,
          organization_id: auth.organization.id
        }).as,
        { type: "for_campaign_sequence_assignables" }
      );

      showSequence(url).then((response) => {
        const params = { team: [], member: [], type: "include" };
        Object.values(response.sequence_assignable || {}).forEach((assignable) => {
          params[getModelName(assignable.attributes.assignable_type)].push(assignable.attributes.assignable_id);
        });
        setAssignables(params);
      });
    }
  }, [cannotSend, assignables, sequence.id, showSequence, auth.organization.id]);

  const removeSourceable = (id) => {
    if (cannotSend()) return;

    dispatchOtherReplay(removeSourceable, id);
    destroyCampaignSourceable(id).then(() => {
      setSourceableData({
        ...sourceableData,
        campaign_sourceable: omitObjectKey(sourceableData.campaign_sourceable, id)
      });
      updatePrompt({ open: false });
    });
  };

  const deleteSourceable = (data) => {
    const source = data.number || data.emailInbox || data.numberGroup || data.verifiedNumber;
    const name =
      source.attributes.name || // number group
      source.attributes.friendly_name || // number or verified number
      source.attributes.source; // email inbox, number or verified number

    updatePrompt({
      open: true,
      confirmText: "Delete",
      headerText: `Delete ${name}`,
      disableWith: online ? undefined : "Delete",
      callback: () => removeSourceable(data.sourceable.id),
      message: `Are you sure you want to remove ${name} from this campaign`
    });
  };

  const renderExistingSources = () => {
    return Object.values(sourceableData?.campaign_sourceable || {}).map((item) => {
      const sourceType = getModelName(item.attributes.source_type);
      const source = sourceableData[sourceType][item.attributes.source_id];
      const assignableType = getModelName(source.attributes.assignable_type);
      const assignable = sourceableData[assignableType][source.attributes.assignable_id];

      const Comp = CardComp[sourceType];
      return (
        <Comp
          key={item.id}
          sourceable={item}
          assignable={assignable}
          onDelete={deleteSourceable}
          {...{
            [camelize(sourceType)]: source
          }}
        />
      );
    });
  };

  // {
  //   query: "",
  //   per_page: "",
  //   data: {
  //     numbers: {
  //       ids: [],
  //       assignables: { team: [], member: [], type: "exclude/include" }
  //     },
  //     number_groups: {
  //       ids: [],
  //       assignables: { team: [], member: [], type: "exclude/include" }
  //     },
  //     verified_numbers: {
  //       ids: [],
  //       assignables: { team: [], member: [], type: "exclude/include" }
  //     },
  //     email_inboxes: {
  //       ids: [],
  //       assignables: { team: [], member: [], type: "exclude/include" }
  //     },
  //   }
  // };
  const sourceablesParams = useMemo(() => {
    const data = {};

    if (assignables && sourceableData) {
      sourceableTypes.forEach((type) => {
        data[type] = { ids: [], assignables };
      });

      Object.values(sourceableData.campaign_sourceable || {}).forEach((item) => {
        const name = pluralize(getModelName(item.attributes.source_type));
        data[name].ids.push(item.attributes.source_id);
      });
    }

    return { data };
  }, [sourceableData, assignables, sourceableTypes]);

  const validate = (value) =>
    !value?.length && !isPresent(sourceableData?.campaign_sourceable) ? "Please make a selection" : undefined;

  const renderComponent = () => (
    <Field
      clearable
      searchable
      auth={auth}
      multi={multi}
      online={online}
      name={inputName}
      validate={validate}
      placeholder={placeholder}
      params={sourceablesParams}
      component={SourceablesSearch}
    />
  );

  const renderSkeleton = () => <Skeleton height={35} />;

  return (
    <>
      <SuspenseComponent
        hasData
        auth={auth}
        skeleton={renderSkeleton}
        component={renderComponent}
        data={assignables && sourceableData ? "" : undefined}
      />
      {renderExistingSources()}
    </>
  );
};

AddSourceables.propTypes = {
  multi: PropTypes.bool.isRequired,
  online: PropTypes.bool.isRequired,
  inputName: PropTypes.string.isRequired,
  updatePrompt: PropTypes.func.isRequired,
  placeholder: PropTypes.string.isRequired,
  showSequence: PropTypes.func.isRequired,
  sourceableFetcher: PropTypes.func.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  campaign: PropTypes.instanceOf(Object).isRequired,
  sequence: PropTypes.instanceOf(Object).isRequired,
  destroyCampaignSourceable: PropTypes.func.isRequired,
  sourceableTypes: PropTypes.instanceOf(Array).isRequired
};

export default connect(null, {
  updatePrompt,
  showSequence,
  destroyCampaignSourceable
})(AddSourceables);
