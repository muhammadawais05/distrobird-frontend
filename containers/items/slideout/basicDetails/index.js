import PropTypes from "prop-types";
import { Field } from "react-final-form";

import FormLabel from "../../../../components/formLabel";
import TextArea from "../../../../components/inputs/textarea";
import renderDropzoneInput from "../../../../components/inputs/file/import";
import AsyncValidateTextInput from "../../../../components/fields/asyncTextInput";

const acceptedFiles = { "image/*": [] };

const ItemBasicDetailsTab = ({ form, values, validateItemName, removeCoverImage, setIsAsyncValidatingName }) => {
  const onNameChange = (e) => form.change("name", e.target.value);
  const onImageChange = (_, newFiles) => form.change("cover_image", newFiles);
  return (
    <>
      <div className="input-group">
        <FormLabel label="Item Name" showTooltip />
        <AsyncValidateTextInput
          name="name"
          id="item-name"
          placeholder=""
          className="input-text"
          onChange={onNameChange}
          onBlur={validateItemName}
          setAsyncValidatingState={setIsAsyncValidatingName}
          validate={(value) => (value ? undefined : "Invalid")}
        />
      </div>
      <div className="input-group">
        <FormLabel label="Description" showTooltip />
        <Field name="description" component={TextArea} className="input-textarea" />
      </div>
      <div className="input-group">
        <FormLabel label="Add Cover Image" showTooltip />
        <Field
          maxSize={500000}
          name="cover_image"
          accept={acceptedFiles}
          className="file-input"
          onChange={onImageChange}
          files={values.cover_image}
          existingFiles={values.image}
          component={renderDropzoneInput}
          removeExistingFile={removeCoverImage}
          getFileTypeError={() => "Select an image"}
        />
      </div>
    </>
  );
};

ItemBasicDetailsTab.propTypes = {
  removeCoverImage: PropTypes.func.isRequired,
  validateItemName: PropTypes.func.isRequired,
  form: PropTypes.instanceOf(Object).isRequired,
  values: PropTypes.instanceOf(Object).isRequired,
  setIsAsyncValidatingName: PropTypes.func.isRequired
};

export default ItemBasicDetailsTab;
