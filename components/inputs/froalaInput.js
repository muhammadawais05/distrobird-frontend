import PropTypes from "prop-types";

import Froala from "../editor/email/froala2";

const FroalaInput = ({
  meta,
  input,
  config,
  disabled,
  multiLine,
  onKeydown,
  placeholder,
  editorClass,
  onInitialize,
  onFroalaFocus,
  setInsertMethod
}) => {
  return (
    <>
      <Froala
        input={input}
        config={config}
        disabled={disabled}
        onKeydown={onKeydown}
        multiLine={multiLine}
        onFocus={onFroalaFocus}
        editorClass={editorClass}
        placeholder={placeholder}
        setInsertMethod={setInsertMethod}
        setIsEditorInitialized={onInitialize}
      />
      {meta.error && meta.modified && <p className="error-text">{meta.error}</p>}
      {meta.submitError && <p className="error-text">{meta.submitError}</p>}
      <style jsx global>{`
        .fr-element i,
        .fr-element b {
          font-weight: normal;
          font-style: normal;
        }
        .tribute-container {
          position: absolute;
          top: 0;
          left: 0;
          height: auto;
          max-height: 300px;
          max-width: 500px;
          overflow: auto;
          display: block;
          z-index: 999999;
        }
        .tribute-container ul {
          margin: 0;
          margin-top: 2px;
          padding: 0;
          list-style: none;
          background: #efefef;
        }
        .tribute-container li {
          padding: 5px 5px;
          cursor: pointer;
        }
        .tribute-container li.highlight,
        .tribute-container li:hover {
          background: #ddd;
        }
        .tribute-container li span {
          font-weight: bold;
        }
        .tribute-container li.no-match {
          cursor: default;
        }
        .tribute-container .menu-highlighted {
          font-weight: bold;
        }
      `}</style>
    </>
  );
};

FroalaInput.defaultProps = {
  multiLine: true,
  disabled: false,
  onKeydown: undefined,
  editorClass: undefined,
  placeholder: "Type here",
  onFroalaFocus: undefined
};

FroalaInput.propTypes = {
  disabled: PropTypes.bool,
  multiLine: PropTypes.bool,
  onKeydown: PropTypes.func,
  onFroalaFocus: PropTypes.func,
  placeholder: PropTypes.string,
  editorClass: PropTypes.string,
  onInitialize: PropTypes.func.isRequired,
  setInsertMethod: PropTypes.func.isRequired,
  meta: PropTypes.instanceOf(Object).isRequired,
  input: PropTypes.instanceOf(Object).isRequired,
  config: PropTypes.instanceOf(Object).isRequired
};

export default FroalaInput;
