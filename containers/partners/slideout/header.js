import PropTypes from "prop-types";

const CreatePartnerHeader = ({ action, closeSlideOut }) => (
  <header className="slideout-header level">
    <div className="level-left">
      <div className="level-item tasks-title">
        <i className="fas fa-check" />
        {` ${action === "edit" ? "Edit" : "Create"} Partner`}
      </div>
    </div>
    <div className="level-right header-action">
      <div role="button" onClick={closeSlideOut} className="close-button" />
    </div>
  </header>
);

CreatePartnerHeader.propTypes = {
  action: PropTypes.string.isRequired,
  closeSlideOut: PropTypes.func.isRequired
};

export default CreatePartnerHeader;
