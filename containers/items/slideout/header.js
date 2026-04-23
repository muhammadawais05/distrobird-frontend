import PropTypes from "prop-types";

const CreateItemHeader = ({ closeCreateItemSlideOut, action }) => (
  <header className="slideout-header level">
    <div className="level-left">
      <div className="level-item tasks-title">
        <i className="fas fa-check" />
        {` ${action === "edit" ? "Edit" : "Create"} Item`}
      </div>
    </div>
    <div className="level-right">
      <div className="level-item">
        <button
          type="button"
          className="button is-small is-outlined"
          onClick={closeCreateItemSlideOut}
        >
          Close
        </button>
      </div>
    </div>
  </header>
);

CreateItemHeader.propTypes = {
  closeCreateItemSlideOut: PropTypes.func.isRequired,
  action: PropTypes.string.isRequired
};

export default CreateItemHeader;
