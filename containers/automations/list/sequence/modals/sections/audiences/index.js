import PropTypes from "prop-types";
import { connect } from "react-redux";
import { Form } from "react-final-form";
import { useState, useEffect, useCallback } from "react";

import CsvUpload from "./csvUpload";
import {
  isPresent,
  omitObjectKey,
  parse422Errors,
  stripValueObject,
  dispatchOtherReplay,
  stringifyUrlAndParams,
  combineResourceObjects
} from "../../../../../../../lib/object";
import AddNewPerson from "./addNewPerson";
import getPath from "../../../../../../../config/url";
import { FORM_WITH_VALUES } from "../../../../../../../config/form";
import updatePrompt from "../../../../../../../actions/prompt/updatePrompt";
import { orgVocab } from "../../../../../../../lib/resourceUtil/organization";
import AddFragmentable from "../../../../../../fragmentables/addFragmentable";
import showSequence from "../../../../../../../actions/sequences/showSequence";
import generalNotification from "../../../../../../../lib/notifications/general";
import { openToastr } from "../../../../../../../reducers/toastrBox/toastrBoxReducer";
import createSequenceAudience from "../../../../../../../actions/sequenceAudiences/createSequenceAudience";
import destroySequenceFragmentable from "../../../../../../../actions/sequenceFragmentables/destroySequenceFragmentable";

const TYPE = "for_sequence_fragmentables";

const Component = ({
  auth,
  online,
  nextStep,
  sequence,
  afterSave,
  openToastr,
  setSequence,
  updatePrompt,
  onCloseModal,
  showSequence,
  createSequenceAudience,
  destroySequenceFragmentable
}) => {
  const [error, setError] = useState(null);
  const [invalid, setInvalid] = useState(true);
  const [indexData, setIndexData] = useState({});

  const [initialValues] = useState(() => ({ allow_audience_update: sequence.attributes.allow_audience_update }));

  useEffect(() => {
    // todo maybe move online && auth.organization?.id into a function and just call it.. for auth.organization.id
    // todo .. is it possible for organization to be nil in here?
    if (!Object.keys(indexData).length && online && auth.organization?.id) {
      const url = stringifyUrlAndParams(
        getPath("showSequencePath", {
          id: sequence.id,
          organization_id: auth.organization.id
        }).as,
        { type: TYPE }
      );
      showSequence(url).then((response) => {
        const obj = combineResourceObjects(
          { [sequence.id]: sequence },
          { [sequence.id]: Object.values(response.sequence)[0] }
        );
        afterSave({ sequence: obj });
        setSequence(Object.values(obj)[0]);
        setIndexData(response);
      });
    }
  }, [online, afterSave, sequence, indexData, showSequence, auth.organization?.id, setSequence]);

  const destroyFragment = (id) => {
    if (!online || !auth.organization?.id) return;

    dispatchOtherReplay(destroyFragment, id);

    destroySequenceFragmentable(id).then(() => {
      const data = {
        ...indexData,
        sequence_fragmentable: omitObjectKey(indexData.sequence_fragmentable, id)
      };
      updatePrompt({ open: false });
      setIndexData(data);
    });
  };

  const onDeleteFragment = (fragment, sequenceFragmentable) => {
    updatePrompt({
      open: true,
      confirmText: "Delete",
      headerText: `Delete ${fragment.type}`,
      disableWith: online ? undefined : "Delete",
      callback: () => destroyFragment(sequenceFragmentable.id),
      message: `Deleting this ${fragment.type} will not remove the ${orgVocab(auth).contacts} from the sequence`
    });
  };

  const saveAudience = (values) => {
    if (!online || !auth.organization?.id) return undefined;

    const data = {
      fragmentables: {},
      sequence_id: sequence.id,
      type: "for_automations_sequence",
      people_ids: values.people_ids || [],
      allow_audience_update: values.allow_audience_update
    };

    let str = "";
    const fragmentables = stripValueObject(values.fragmentables);
    Object.values(fragmentables).forEach((item) => {
      str = item.split("-");
      data.fragmentables[str[0]] = data.fragmentables[str[0]] || [];
      data.fragmentables[str[0]].push(str[1]);
    });

    dispatchOtherReplay(saveAudience, values);

    return createSequenceAudience(data)
      .then((res) => {
        openToastr(
          generalNotification({
            resource: "sequences",
            notificationText: "Sequence audiences saved successfully"
          })
        );
        afterSave({ sequence: res.sequence });
        nextStep();
      })
      .catch((err) => parse422Errors(err, setError));
  };

  const validate = useCallback(
    ({ fragmentables, people_ids: peopleIds }) => {
      const errors = {};
      if (!(isPresent(peopleIds) || isPresent(fragmentables)) && !sequence.attributes.audiences_count) {
        errors.people_ids = "Audiences is required";
      }
      return errors;
    },
    [sequence.attributes.audiences_count]
  );

  return (
    <Form
      validate={validate}
      onSubmit={saveAudience}
      initialValues={initialValues}
      subscription={FORM_WITH_VALUES}
      render={({ form, values, submitting, handleSubmit, hasValidationErrors }) => {
        return (
          <>
            <div className="relay-modal-body form-body no-scroll">
              {error && <p className="error-toast">{error.detail}</p>}
              <AddFragmentable
                auth={auth}
                form={form}
                online={online}
                values={values}
                indexData={indexData}
                deleteFragment={onDeleteFragment}
              />
              {/* // todo maybe reset form input so user know it isnt selected?? */}

              <AddNewPerson auth={auth} form={form} online={online} />

              <CsvUpload auth={auth} form={form} online={online} setInvalid={setInvalid} sequenceId={sequence.id} />
            </div>
            <footer className="relay-modal-footer">
              <button type="button" onClick={onCloseModal} className="button is-outlined">
                Cancel
              </button>

              <button
                type="button"
                onClick={handleSubmit}
                disabled={invalid || submitting || hasValidationErrors}
                className={`button is-link${submitting ? " is-loading-custom" : ""}`}
              >
                Continue
              </button>
            </footer>
          </>
        );
      }}
    />
  );
};

Component.propTypes = {
  online: PropTypes.bool.isRequired,
  nextStep: PropTypes.func.isRequired,
  afterSave: PropTypes.func.isRequired,
  openToastr: PropTypes.func.isRequired,
  setSequence: PropTypes.func.isRequired,
  onCloseModal: PropTypes.func.isRequired,
  updatePrompt: PropTypes.func.isRequired,
  showSequence: PropTypes.func.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  createSequenceAudience: PropTypes.func.isRequired,
  sequence: PropTypes.instanceOf(Object).isRequired,
  destroySequenceFragmentable: PropTypes.func.isRequired
};

export default connect(null, {
  openToastr,
  updatePrompt,
  showSequence,
  createSequenceAudience,
  destroySequenceFragmentable
})(Component);
