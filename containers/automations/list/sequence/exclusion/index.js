import pluralize from "pluralize";
import PropTypes from "prop-types";
import { connect } from "react-redux";
import debounce from "lodash/debounce";
import { useMemo, useState } from "react";
import { Field, Form } from "react-final-form";

import ExclusionAudiences from "./audiences";
import getPath from "../../../../../config/url";
import Image from "../../../../../components/image";
import { FORM_VALUES_ONLY } from "../../../../../config/form";
import loadingImage from "../../../../../public/images/loading.gif";
import updatePrompt from "../../../../../actions/prompt/updatePrompt";
import NumberInput from "../../../../../components/inputs/numberInput";
import useWithSwrPages from "../../../../../components/swr/withSwrPages";
import generalNotification from "../../../../../lib/notifications/general";
import OnFormFieldChange from "../../../../../components/onFormFieldChange";
import CheckBoxSlider from "../../../../../components/inputs/checkboxSlider";
import { openToastr } from "../../../../../reducers/toastrBox/toastrBoxReducer";
import { doNothing, capitalize, omitObjectKey, dispatchOtherReplay } from "../../../../../lib/object";
import updateSequenceExclusion from "../../../../../actions/sequenceExclusions/updateSequenceExclusion";
import CheckBoxSliderAccordion from "../../../../../components/verticalAccordion/checkBoxSliderAccordion";
import updateSequenceExclusionStatus from "../../../../../actions/sequenceExclusions/updateSequenceExclusionStatus";
import getSequenceExclusionAudiences from "../../../../../actions/sequenceExclusionAudiences/getSequenceExclusionAudiences";

const EXCLUSION_STATUSES = { exclude_all: true, include_all: false };

const Component = ({
  auth,
  vocab,
  online,
  exclusion,
  openToastr,
  busyObjects,
  updatePrompt,
  setBusyObjects,
  sequenceAudiences,
  sequenceExclusion,
  exclusionsAllowed,
  setSequenceAudiences,
  updateSequenceExclusion,
  mutateSequenceExclusion,
  getSequenceExclusionAudiences,
  updateSequenceExclusionStatus
}) => {
  const key = `sequenceExclusion-${sequenceExclusion.id}`;
  const isEnabled = EXCLUSION_STATUSES[sequenceExclusion.attributes.status];

  const [revalidateCounter, setRevalidateCounter] = useState(0);
  const [days, setDays] = useState(
    exclusion.attributes.is_exited_exclusion ? sequenceExclusion.attributes.days : undefined
  );

  const cannotSend = () => !online || !auth.organization?.id;

  const params = useMemo(() => ({ days, sequence_exclusion_id: sequenceExclusion.id }), [sequenceExclusion.id, days]);

  const baseUrl = useMemo(() => {
    if (auth.organization?.id && isEnabled) {
      return getPath("sequenceExclusionAudiencesPath", {
        organization_id: auth.organization.id
      }).route;
    }
    return "";
  }, [auth.organization?.id, isEnabled]);

  const { data, onAdd, clear, loadMore, isLoadingMore, isReachingEnd } = useWithSwrPages({
    auth,
    online,
    params,
    baseUrl,
    fetcher: getSequenceExclusionAudiences,
    resource: "sequence_exclusion_audience"
  });

  const dataIds = useMemo(() => {
    return Object.keys(data?.sequence_exclusion_audience || {}).reverse();
  }, [data?.sequence_exclusion_audience]);

  const changeSequenceExclusionStatus = (closePrompt = true) => {
    if (cannotSend()) return undefined;

    setBusyObjects({ ...busyObjects, [key]: true });
    dispatchOtherReplay(changeSequenceExclusionStatus, closePrompt);

    return updateSequenceExclusionStatus(sequenceExclusion.id)
      .then((res) => {
        openToastr(
          generalNotification({
            resource: "sequences",
            notificationText: "Exclusion status saved successfully"
          })
        );
        mutateSequenceExclusion(res);
        setRevalidateCounter(revalidateCounter + 1);
        if (closePrompt) updatePrompt({ open: false });
      })
      .finally(() => {
        setBusyObjects(omitObjectKey(busyObjects, key));
      });
  };

  const showDisableSequenceExclusionPrompt = () => {
    updatePrompt({
      open: true,
      confirmText: "Disable",
      headerText: "Disable exclusion",
      callback: changeSequenceExclusionStatus,
      disableWith: online ? undefined : "Disable",
      message: `Disabling this exclusion will put all matched ${vocab} into the sequence even if they are matched in other exclusions`
    });
  };

  const onChangeSequenceExclusion = () => {
    return isEnabled && dataIds.length ? showDisableSequenceExclusionPrompt() : changeSequenceExclusionStatus(false);
  };

  const saveDays = () => {
    if (cannotSend() || busyObjects.days) return;

    setBusyObjects({ ...busyObjects, days: true });
    dispatchOtherReplay(saveDays);
    updateSequenceExclusion({ id: sequenceExclusion.id, days })
      .then((res) => {
        openToastr(
          generalNotification({
            resource: "sequences",
            notificationText: "Sequence exclusion updated successfully"
          })
        );
        mutateSequenceExclusion(res);
      })
      .finally(() => {
        setBusyObjects(omitObjectKey(busyObjects, "days"));
      });
  };

  const debouncedOnChange = debounce((value) => {
    if (value) setDays(parseInt(value, 10));
  }, 300);

  const renderHeader = () => {
    return (
      <div className="settings-block-header">
        <div className="header-text is-flex">
          <div className="toggle-block">
            <CheckBoxSlider
              className="check"
              checked={isEnabled}
              onChange={onChangeSequenceExclusion}
              disabled={!online || !!busyObjects[key] || !exclusionsAllowed}
            />
            <div className="toggle-text" />
          </div>
          <p className="exclusions-head-text">
            <span className="exclusions-count">{sequenceExclusion.attributes.sequence_exclusion_audiences_count}</span>{" "}
            {capitalize(pluralize(vocab, sequenceExclusion.attributes.sequence_exclusion_audiences_count))}{" "}
            {exclusion.attributes.name}
            {exclusion.attributes.is_exited_exclusion && (
              <>
                {" in the last "}
                <Form
                  onSubmit={doNothing}
                  subscription={FORM_VALUES_ONLY}
                  render={() => {
                    return (
                      <>
                        <Field
                          min={1}
                          isInteger
                          type="text"
                          className="input-text"
                          component={NumberInput}
                          disabled={!exclusionsAllowed}
                          name={exclusion.attributes.key}
                          defaultValue={sequenceExclusion.attributes.days}
                        />
                        <OnFormFieldChange onChange={debouncedOnChange} field={exclusion.attributes.key} />
                      </>
                    );
                  }}
                />
                days
                {sequenceExclusion.attributes.days !== days && (
                  <div onClick={saveDays}> - {busyObjects.days ? "Saving.." : "Save"}</div>
                )}
              </>
            )}
          </p>
        </div>
        {busyObjects[key] ? (
          <div className="right is-flex">
            <Image src={loadingImage} className="loading-icon" alt="" />
          </div>
        ) : null}
      </div>
    );
  };

  const renderBody = () => (
    <ExclusionAudiences
      auth={auth}
      data={data}
      clear={clear}
      onAdd={onAdd}
      online={online}
      dataIds={dataIds}
      loadMore={loadMore}
      busyObjects={busyObjects}
      isLoadingMore={isLoadingMore}
      isReachingEnd={isReachingEnd}
      setBusyObjects={setBusyObjects}
      exclusionsAllowed={exclusionsAllowed}
      revalidateCounter={revalidateCounter}
      sequenceAudiences={sequenceAudiences}
      setSequenceAudiences={setSequenceAudiences}
    />
  );

  return (
    <CheckBoxSliderAccordion
      renderBody={renderBody}
      className="settings-block"
      renderHeader={renderHeader}
      isOpened={!!dataIds.length}
    />
  );
};

Component.propTypes = {
  online: PropTypes.bool.isRequired,
  vocab: PropTypes.string.isRequired,
  openToastr: PropTypes.func.isRequired,
  updatePrompt: PropTypes.func.isRequired,
  setBusyObjects: PropTypes.func.isRequired,
  exclusionsAllowed: PropTypes.bool.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  setSequenceAudiences: PropTypes.func.isRequired,
  exclusion: PropTypes.instanceOf(Object).isRequired,
  updateSequenceExclusion: PropTypes.func.isRequired,
  mutateSequenceExclusion: PropTypes.func.isRequired,
  busyObjects: PropTypes.instanceOf(Object).isRequired,
  getSequenceExclusionAudiences: PropTypes.func.isRequired,
  updateSequenceExclusionStatus: PropTypes.func.isRequired,
  sequenceAudiences: PropTypes.instanceOf(Object).isRequired,
  sequenceExclusion: PropTypes.instanceOf(Object).isRequired
};

export default connect(null, {
  openToastr,
  updatePrompt,
  updateSequenceExclusion,
  getSequenceExclusionAudiences,
  updateSequenceExclusionStatus
})(Component);
