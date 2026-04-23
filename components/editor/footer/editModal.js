import PropTypes from "prop-types";

const EditModal = ({ editorType }) => (
  <div className="level-right">
    <div className="level-item">
      <div className="dropdown is-up">
        <span>{editorType.current.label}</span>
      </div>
    </div>
  </div>
);

EditModal.propTypes = {
  editorType: PropTypes.instanceOf(Object).isRequired
};

export default EditModal;
