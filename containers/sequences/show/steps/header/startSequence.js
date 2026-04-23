import dayjs from "dayjs";
import PropTypes from "prop-types";
import { connect } from "react-redux";
import { Field, Form } from "react-final-form";
import { useState, useCallback } from "react";

import DistroModal from "../../../../../components/modal";
import { FORM_WITH_VALUES } from "../../../../../config/form";
import SuspenseComponent from "../../../../../components/suspense";
import RadioInput from "../../../../../components/inputs/radioInput";
import DatePicker from "../../../../../components/inputs/datePicker";
import updatePrompt from "../../../../../actions/prompt/updatePrompt";
import updateStatus from "../../../../../actions/sequences/updateStatus";
import LineSkeleton from "../../../../../components/skeletons/common/line";
import startSequence from "../../../../../actions/sequences/startSequence";
import TimezoneSelect from "../../../../../components/fields/timezoneSelect";
import { dispatchOtherReplay, parse422Errors } from "../../../../../lib/object";
import { startPeriodOptions, startSequenceInitialValues } from "../../../../../lib/resourceUtil/campaign";

const StartSequence = ({ auth, data, online, sequence, updatePrompt, updateStatus, startSequence, mutateSequence }) => {
  const [open, setOpen] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState(null);

  const onCloseModal = useCallback(() => setOpen(false), []);

  // TODO
  const hasActiveCampaign = useCallback(
    () => Object.values(data?.sequence_item || {}).some(({ attributes: { status } }) => status === "active"),
    [data?.sequence_item]
  );

  const onStartSequence = useCallback(() => {
    if (hasActiveCampaign()) {
      setOpen(true);
    } else {
      updatePrompt({
        open: true,
        declineText: "Close",
        headerText: "Start sequence",
        message: "You can't start the sequence without an active campaign step"
      });
    }
  }, [updatePrompt, hasActiveCampaign]);

  const start = useCallback(
    (values) => {
      if (!online || !auth.organization?.id) return undefined;

      dispatchOtherReplay(start, values);

      const payload = {
        id: sequence.id,
        timezone: values.timezone.value,
        start_period: values.start_period
      };

      if (values.start_period === "custom") {
        payload.start_at = Array.isArray(values.start_at)
          ? dayjs(values.start_at[0]).format("YYYY-MM-DD HH:mm")
          : values.start_at;
      }

      return startSequence(payload)
        .then((res) => {
          mutateSequence(res);
          onCloseModal();
        })
        .catch((err) => parse422Errors(err, setError));
    },
    [online, onCloseModal, sequence?.id, startSequence, mutateSequence, auth.organization?.id]
  );

  const renderSkeleton = useCallback(() => <LineSkeleton height={42} width={120} />, []);

  const onUpdateStatus = useCallback(() => {
    if (!online || busy) return;

    setBusy(true);
    const params = {
      id: sequence.id,
      status: sequence.attributes.status === "disabled" ? "active" : "disabled"
    };
    dispatchOtherReplay(onUpdateStatus);
    updateStatus(params)
      .then((res) => mutateSequence(res))
      .finally(() => setBusy(false));
  }, [busy, online, updateStatus, sequence?.id, mutateSequence, sequence?.attributes?.status]);

  const renderStartOrPauseButton = useCallback(() => {
    return (
      <>
        <DistroModal open={open} closeModal={onCloseModal} modalclass="create-task-modal relay-modal">
          <header className="relay-modal-header">
            <div className="relay-modal-header-text">Start Automation</div>
            <div className="close-button" onClick={onCloseModal} />
          </header>
          <Form
            onSubmit={start}
            subscription={FORM_WITH_VALUES}
            initialValues={startSequenceInitialValues(sequence)}
            render={({ values, submitting, handleSubmit, hasValidationErrors }) => (
              <form onSubmit={handleSubmit}>
                <div className="relay-modal-body form-body">
                  {error && <p className="error-toast">{error?.detail}</p>}
                  <div className="input-group">
                    <label className="input-label" htmlFor="scheduling-start-calling">
                      <div className="label-text">Start time</div>
                    </label>
                    <div className="radio-button-group y-axis">
                      {startPeriodOptions.map((option) => {
                        return (
                          <div key={option.value} className="radio-button-wrapper">
                            <Field
                              type="radio"
                              name="start_period"
                              label={option.label}
                              value={option.value}
                              component={RadioInput}
                              className="radio-button"
                              labelClassName="radio-button-label"
                            />
                          </div>
                        );
                      })}
                    </div>
                    {values.start_period === "custom" && (
                      <div className="input-sub-group singline offset">
                        <div className="custom-date-block">
                          <div className="static-input-group">
                            <div className="static-content left">Date &amp; Time</div>
                            <Field
                              withTime
                              name="start_at"
                              options={{
                                minDate: "today",
                                allowInput: false,
                                minTime: new Date()
                              }}
                              component={DatePicker}
                              className="input-text static-left extended"
                              validate={(val) => (val?.length ? undefined : "Start date is required!")}
                            />
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                  {values.start_period === "custom" && (
                    <div className="input-group">
                      <TimezoneSelect name="timezone" label="Timezone" />
                    </div>
                  )}
                </div>
                <footer className="relay-modal-footer">
                  <button type="button" onClick={onCloseModal} className="button is-outlined">
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={submitting || hasValidationErrors}
                    className={`button is-link ${submitting ? " is-loading-custom" : ""}`}
                  >
                    {values.start_period === "custom" ? "Schedule" : "Launch"}
                  </button>
                </footer>
              </form>
            )}
          />
        </DistroModal>

        {sequence.attributes.status === "draft" ? (
          <button type="button" onClick={onStartSequence} className="button is-link is-rounded">
            Start sequence
          </button>
        ) : (
          <button type="button" disabled={busy} onClick={onUpdateStatus} className="button is-link is-rounded">
            {sequence.attributes.status === "disabled" ? "Resume" : "Pause"}
          </button>
        )}
      </>
    );
  }, [busy, open, start, error, sequence, onCloseModal, onUpdateStatus, onStartSequence]);

  return (
    <SuspenseComponent
      hasData
      auth={auth}
      data={sequence}
      skeleton={renderSkeleton}
      component={renderStartOrPauseButton}
    />
  );
};

StartSequence.defaultProps = {
  data: undefined,
  sequence: undefined
};

StartSequence.propTypes = {
  online: PropTypes.bool.isRequired,
  data: PropTypes.instanceOf(Object),
  sequence: PropTypes.instanceOf(Object),
  updateStatus: PropTypes.func.isRequired,
  updatePrompt: PropTypes.func.isRequired,
  startSequence: PropTypes.func.isRequired,
  mutateSequence: PropTypes.func.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired
};

export default connect(null, { startSequence, updateStatus, updatePrompt })(StartSequence);
