import PropTypes from "prop-types";
import ReactTags from "react-tag-autocomplete";
import { useState, useCallback } from "react";

import Image from "../image";
import styles from "../css/thirdParty/tagInput";
import closeImage from "../../public/images/close.svg";

const TagInput = ({
  meta,
  tags,
  input,
  allowNew,
  addOnBlur,
  suggestions,
  placeholder,
  handleDelete,
  tagComponent,
  getSuggestions,
  handleValidate,
  minQueryLength,
  handleAddition,
  inputAttributes,
  additionalDelimiters
}) => {
  const [delimiters] = useState(["Enter", "Tab"].concat(additionalDelimiters));

  const onHandleDelete = useCallback(
    (index) => {
      if (index < 0) return;

      if (handleDelete) {
        handleDelete(index);
      } else {
        const newTags = (input.value || []).filter((_, i) => index !== i);
        input.onChange(newTags);
      }
    },
    [handleDelete, input]
  );

  const handleInputChange = useCallback(
    (query) => {
      if (getSuggestions) getSuggestions(query);
    },
    [getSuggestions]
  );

  const onHandleAddition = useCallback(
    (newTag) => {
      if (handleAddition) {
        // NOTE: We have form fields that send in custom add functions. Sometimes it's helpful to send up the current field state
        handleAddition(newTag, input?.value, input?.name);
      } else {
        const newTags = (input.value || []).concat([newTag]);
        input.onChange(newTags);
      }
    },
    [handleAddition, input]
  );

  // React-tags doesn't match properly unless you do this. See https://github.com/i-like-robots/react-tags/issues/215
  const suggestionsFilter = useCallback(() => true, []);

  const defaultTagComponent = useCallback(({ tag, removeButtonText, onDelete }) => {
    return (
      <div className="tag-block" key={tag.id || tag.name} title={removeButtonText}>
        <div className="tag-text">{tag.name}</div>
        <Image alt="remove" onClick={onDelete} className="tag-close-icon" src={closeImage} />
      </div>
    );
  }, []);

  return (
    <>
      <ReactTags
        allowNew={allowNew}
        addOnBlur={addOnBlur}
        delimiters={delimiters}
        suggestions={suggestions}
        onDelete={onHandleDelete}
        // classNames={{ searchInput: "fliters-input input-textarea" }}
        onInput={handleInputChange}
        placeholderText={placeholder}
        onAddition={onHandleAddition}
        minQueryLength={minQueryLength}
        handleValidate={handleValidate}
        tags={tags || input.value || []}
        inputAttributes={inputAttributes}
        suggestionsFilter={suggestionsFilter}
        tagComponent={tagComponent || defaultTagComponent}
      />
      {meta.error && meta.touched && <p className="error-text">{meta.error}</p>}
      {meta.submitError && <p className="error-text">{meta.submitError}</p>}
      <style jsx>{styles}</style>
    </>
  );
};

TagInput.defaultProps = {
  meta: {},
  tags: undefined,
  suggestions: [],
  allowNew: false,
  addOnBlur: false,
  input: undefined,
  minQueryLength: 1,
  inputAttributes: {},
  handleDelete: undefined,
  tagComponent: undefined,
  additionalDelimiters: [],
  handleValidate: undefined,
  getSuggestions: undefined,
  handleAddition: undefined,
  placeholder: "Select an option"
};

TagInput.propTypes = {
  allowNew: PropTypes.bool,
  addOnBlur: PropTypes.bool,
  handleDelete: PropTypes.func,
  tagComponent: PropTypes.func,
  placeholder: PropTypes.string,
  handleValidate: PropTypes.func,
  handleAddition: PropTypes.func,
  getSuggestions: PropTypes.func,
  minQueryLength: PropTypes.number,
  tags: PropTypes.instanceOf(Array),
  meta: PropTypes.instanceOf(Object),
  suggestions: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.string.isRequired,
      name: PropTypes.string.isRequired
    })
  ),
  input: PropTypes.instanceOf(Object),
  inputAttributes: PropTypes.instanceOf(Object),
  additionalDelimiters: PropTypes.instanceOf(Array)
};

export default TagInput;
