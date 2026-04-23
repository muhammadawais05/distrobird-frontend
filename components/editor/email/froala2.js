import PropTypes from "prop-types";
import dynamic from "next/dynamic";
import { useCallback, useRef, useEffect, useState } from "react";

import CREDS from "../../../config/creds";
import useIsClient from "../../hooks/useIsClient";
import LineSkeleton from "../../skeletons/common/line";

// Require Editor CSS files.
import "froala-editor/css/froala_style.min.css";
import "froala-editor/css/froala_editor.pkgd.min.css";

const getFroalaSkeleton = () => <LineSkeleton height={15} width={200} />;

// TODO update this when we move to React 18. can use suspense
const FroalaEditor = dynamic(() => import("react-froala-wysiwyg"), {
  ssr: false,
  loading: getFroalaSkeleton
});

const handleConfig = ({
  config,
  editor,
  onFocus,
  disabled,
  multiLine,
  inputName,
  editorClass,
  placeholder,
  setIsEditorInitialized
}) => {
  return {
    // https://github.com/froala/wysiwyg-editor/issues/2173

    // NOTE: if this is changed, consider checking comment input box and typing event data accuracy especially when you delete all content. Older versions of froala had this issue.
    enter: 2,
    //
    multiLine,
    editorClass,
    key: CREDS.froala,
    iconsTemplate: "font_awesome_5",
    placeholderText: placeholder || "Type here...",
    pastePlain: true,
    codeMirror: false,
    fileUpload: false,
    attribution: false,
    fileAllowedTypes: [],
    filesManagerAllowedTypes: [],
    imageAllowedTypes: [],
    htmlAllowComments: false,
    htmlAllowedStyleProps: [],
    htmlAllowedTags: ["span"], // NOTE: this is to support mentions or merge variables
    htmlAllowedEmptyTags: ["span"], // NOTE: this is to support mentions or merge variables
    htmlAllowedAttrs: ["data-markup"], // NOTE: this is to support mentions or merge variables
    htmlExecuteScripts: false,
    immediateReactModelUpdate: true,
    quickInsertEnabled: false,
    videoUpload: false,
    videoAllowedTypes: [],
    videoAllowedProviders: [],
    wordAllowedStyleProps: [],
    wordPasteKeepFormatting: false,
    shortcutsEnabled: ["undo", "redo"],
    ...config,
    events: {
      initialized() {
        this.toolbar.hide();
        editor.current = this;
        setIsEditorInitialized(this);

        if (disabled) {
          // NOTE: we need this line to be here in order for it to disable properly
          setTimeout(() => this.edit.off(), 0);
        }
      },
      focus(event) {
        onFocus?.(event, inputName);
      },
      blur() {
        this.selection.save();
      }
    }
  };
};

const Froala = ({
  input,
  config,
  onFocus,
  disabled,
  multiLine,
  placeholder,
  editorClass,
  setInsertMethod,
  setIsEditorInitialized
}) => {
  const editor = useRef(null);
  const isClient = useIsClient();

  const [allConfig, setAllConfig] = useState();

  useEffect(() => {
    if (isClient) {
      setAllConfig(
        handleConfig({
          config,
          editor,
          onFocus,
          disabled,
          isClient,
          multiLine,
          editorClass,
          placeholder,
          inputName: input.name,
          setIsEditorInitialized
        })
      );
    }
  }, [isClient]);

  const insertText = useCallback((text) => {
    editor.current.selection.restore();
    editor.current.html.insert(text, true);
    editor.current.undo.saveStep();
  }, []);

  useEffect(() => {
    setInsertMethod(insertText);
  }, [insertText, setInsertMethod]);

  const onChange = useCallback((e) => input.onChange(e), [input]);

  return allConfig ? (
    <FroalaEditor disabled={disabled} model={input.value} onModelChange={onChange} config={allConfig} />
  ) : null;
};

Froala.defaultProps = {
  disabled: false,
  editorClass: "",
  onFocus: undefined
};

Froala.propTypes = {
  onFocus: PropTypes.func,
  disabled: PropTypes.bool,
  editorClass: PropTypes.string,
  multiLine: PropTypes.bool.isRequired,
  placeholder: PropTypes.string.isRequired,
  setInsertMethod: PropTypes.func.isRequired,
  input: PropTypes.instanceOf(Object).isRequired,
  config: PropTypes.instanceOf(Object).isRequired,
  setIsEditorInitialized: PropTypes.func.isRequired
};

export default Froala;
