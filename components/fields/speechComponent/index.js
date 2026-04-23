import PropTypes from "prop-types";
import Parser from "html-react-parser";
import { useMemo, useCallback } from "react";

import DefaultAudio from "./default";
import SelectField from "../selectField";
import UploadSpeech from "./uploadSpeech";
import FormListeners from "./formListeners";
import IvrTextToSpeech from "./textToSpeech";
import AnimationWrapper from "../../../containers/common/animations/animationWrapper";
import { defaultFiles, ivrSpeechFormatsObject, voiceTypeOptions } from "../../../lib/resourceUtil/callSettings";

const initialGreetingComponents = {
  upload: UploadSpeech,
  default: DefaultAudio,
  text_to_speech: IvrTextToSpeech
};

const SpeechComponent = ({
  form,
  unset,
  format,
  speech,
  online,
  values,
  speechUrl,
  voiceType,
  speechText,
  withWrapper,
  formatLabel,
  doNotValidate,
  allowFileUpload,
  formatFieldName,
  speechFieldName,
  allowTextToSpeech,
  allowDefaultOption,
  voiceTypeFieldName,
  speechUrlFieldName,
  speechTextFieldName,
  speechTextFieldLabel
}) => {
  const options = useMemo(() => {
    const arr = [];
    if (allowDefaultOption) arr.push(defaultFiles[speechFieldName]);
    if (allowFileUpload) arr.push(ivrSpeechFormatsObject.upload);
    if (allowTextToSpeech) arr.push(ivrSpeechFormatsObject.text_to_speech);
    return arr;
  }, [speechFieldName, allowFileUpload, allowTextToSpeech, allowDefaultOption]);

  const dirty = useMemo(() => {
    const { initialValues } = form.getState();
    return (
      values[formatFieldName] !== initialValues[formatFieldName] ||
      values[speechFieldName] !== initialValues[speechFieldName] ||
      values[speechUrlFieldName] !== initialValues[speechUrlFieldName] ||
      values[speechTextFieldName] !== initialValues[speechTextFieldName]
    );
  }, [form, values, formatFieldName, speechFieldName, speechUrlFieldName, speechTextFieldName]);

  const reset = useCallback(() => {
    const { initialValues } = form.getState();
    form.change(formatFieldName, initialValues[formatFieldName]);
    form.change(speechFieldName, initialValues[speechFieldName]);
    form.change(speechUrlFieldName, initialValues[speechUrlFieldName]);
    form.change(speechTextFieldName, initialValues[speechTextFieldName]);
  }, [form, formatFieldName, speechFieldName, speechUrlFieldName, speechTextFieldName]);

  const onFormatFieldChange = useCallback(
    (value) => {
      form.change(formatFieldName, value);
      form.change(speechTextFieldName, "");
      form.change(speechFieldName, undefined);
      form.change(speechUrlFieldName, undefined);
      form.change(voiceTypeFieldName, voiceTypeOptions[0]);
    },
    [form, formatFieldName, speechFieldName, speechUrlFieldName, voiceTypeFieldName, speechTextFieldName]
  );

  const Component = initialGreetingComponents[format];

  return (
    <>
      <FormListeners
        change={form.change}
        speechFieldName={speechFieldName}
        voiceTypeFieldName={voiceTypeFieldName}
        speechUrlFieldName={speechUrlFieldName}
        speechTextFieldName={speechTextFieldName}
      />
      <div className="input-group">
        <label className="input-label">{Parser(formatLabel)}</label>
        <SelectField options={options} name={formatFieldName} onChange={onFormatFieldChange} />
      </div>
      <AnimationWrapper>
        <Component
          reset={reset}
          dirty={dirty}
          unset={unset}
          values={values}
          online={online}
          speech={speech}
          speechUrl={speechUrl}
          voiceType={voiceType}
          withWrapper={withWrapper}
          speechText={speechText || ""}
          doNotValidate={doNotValidate}
          speechFieldName={speechFieldName}
          speechUrlFieldName={speechUrlFieldName}
          voiceTypeFieldName={voiceTypeFieldName}
          speechTextFieldName={speechTextFieldName}
          speechTextFieldLabel={speechTextFieldLabel}
        />
      </AnimationWrapper>
    </>
  );
};

SpeechComponent.defaultProps = {
  speechUrl: "",
  speechText: "",
  unset: undefined,
  speech: undefined,
  withWrapper: false,
  doNotValidate: false,
  allowFileUpload: true,
  allowTextToSpeech: true,
  allowDefaultOption: false
};

SpeechComponent.propTypes = {
  unset: PropTypes.func,
  withWrapper: PropTypes.bool,
  speechUrl: PropTypes.string,
  speechText: PropTypes.string,
  doNotValidate: PropTypes.bool,
  allowFileUpload: PropTypes.bool,
  online: PropTypes.bool.isRequired,
  allowTextToSpeech: PropTypes.bool,
  allowDefaultOption: PropTypes.bool,
  format: PropTypes.string.isRequired,
  formatLabel: PropTypes.string.isRequired,
  speech: PropTypes.objectOf(PropTypes.object),
  speechFieldName: PropTypes.string.isRequired,
  formatFieldName: PropTypes.string.isRequired,
  form: PropTypes.instanceOf(Object).isRequired,
  values: PropTypes.instanceOf(Object).isRequired,
  speechUrlFieldName: PropTypes.string.isRequired,
  voiceTypeFieldName: PropTypes.string.isRequired,
  speechTextFieldName: PropTypes.string.isRequired,
  speechTextFieldLabel: PropTypes.string.isRequired,
  voiceType: PropTypes.objectOf(PropTypes.string).isRequired
};

export default SpeechComponent;
