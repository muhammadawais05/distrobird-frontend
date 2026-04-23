import PropTypes from "prop-types";
import dynamic from "next/dynamic";
import { useCallback, useRef, useEffect, useState } from "react";

import CREDS from "../../../config/creds";
import useIsClient from "../../hooks/useIsClient";
import { MAX_EMAIL_SIZE } from "../../../config/form";
import getPath, { baseUrl } from "../../../config/url";

// Require Editor CSS files.
import "froala-editor/css/froala_style.min.css";
import "froala-editor/css/froala_editor.pkgd.min.css";
import "froala-editor/css/plugins/image.min.css";
import "froala-editor/css/plugins/emoticons.min.css";

// TODO update this when we move to React 18. can use suspense
const FroalaEditor = dynamic(
  async () => {
    const values = await Promise.all([
      import("react-froala-wysiwyg"), // must be first import since we are doing values[0] in return
      import("froala-editor/js/plugins/link.min.js"),
      import("froala-editor/js/plugins/image.min.js"),
      import("froala-editor/js/plugins/emoticons.min.js")
    ]);
    return values[0];
  },
  {
    ssr: false,
    loading: () => null
  }
);

const handleConfig = ({
  editor,
  onFocus,
  disabled,
  inputName,
  dimensions,
  placeholder,
  imageUploadURL,
  setIsEditorInitialized
}) => {
  return {
    ...dimensions,
    // NOTE: if this is changed, remember to change how template snippet is generated for email on the backend since we target the wrapping div tags.
    // NOTE: if this is changed, consider checking typing event data accuracy especially when you delete all content. Older versions of froala had this issue.
    enter: 1,
    //
    key: CREDS.froala,
    attribution: false,
    toolbarBottom: true,
    iconsTemplate: "font_awesome_5",
    immediateReactModelUpdate: true,
    placeholderText: placeholder || "Type here...",
    // Images
    imageUploadURL,
    imageCORSProxy: "",
    linkNoOpener: true,
    imageAddNewLine: true,
    imageUploadMethod: "POST",
    imageMaxSize: MAX_EMAIL_SIZE,
    imageAllowedTypes: ["jpeg", "jpg", "png", "gif", "bmp"],
    //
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
      // "image.error": function(error, response) {} // can be useful later
    }
  };
};

const Froala = ({
  auth,
  input,
  onFocus,
  disabled,
  dimensions,
  placeholder,
  setInsertMethod,
  setToggleToolbarMethod,
  setIsEditorInitialized
}) => {
  const editor = useRef(null);
  const isToolbarDisplayed = useRef(false);

  const isClient = useIsClient();

  const insertText = useCallback((text) => {
    console.log(text);
    editor.current.selection.restore();
    editor.current.html.insert(text, true);
    editor.current.undo.saveStep();
  }, []);

  const toggleToolbar = useCallback(() => {
    if (!editor.current?.toolbar) return;

    if (isToolbarDisplayed.current) {
      editor.current.toolbar.hide();
    } else {
      editor.current.toolbar.show();
    }
    isToolbarDisplayed.current = !isToolbarDisplayed.current;
  }, []);

  useEffect(() => {
    setInsertMethod(insertText);
    setToggleToolbarMethod(toggleToolbar);
  }, [insertText, setInsertMethod, setToggleToolbarMethod, toggleToolbar]);

  const [config, setConfig] = useState();

  // NOTE: isClient is the only dep here cos froala will not update config after instantiating
  useEffect(() => {
    if (isClient) {
      setConfig(
        handleConfig({
          editor,
          onFocus,
          disabled,
          dimensions,
          placeholder,
          inputName: input.name,
          setIsEditorInitialized,
          imageUploadURL: baseUrl() + getPath("uploadsPath", { organization_id: auth.organization.id }).as
        })
      );
    }
  }, [isClient]);

  const onChange = useCallback((e) => input.onChange(e), [input]);

  return config ? (
    <FroalaEditor config={config} disabled={disabled} model={input.value} onModelChange={onChange} />
  ) : null;
};

Froala.defaultProps = {
  disabled: false,
  placeholder: "Type your message"
};

Froala.propTypes = {
  disabled: PropTypes.bool,
  placeholder: PropTypes.string,
  onFocus: PropTypes.func.isRequired,
  setInsertMethod: PropTypes.func.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  input: PropTypes.instanceOf(Object).isRequired,
  setToggleToolbarMethod: PropTypes.func.isRequired,
  setIsEditorInitialized: PropTypes.func.isRequired,
  dimensions: PropTypes.instanceOf(Object).isRequired
};

export default Froala;
