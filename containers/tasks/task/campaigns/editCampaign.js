import PropTypes from "prop-types";

const EditCampaign = ({ onEdit }) => {
  return (
    <div className="unlink-template-notification inline">
      <div className="unlink-msg-wrapper">
        <p>You can edit the campaign message for this particular recipient.</p>
      </div>
      <button type="button" onClick={onEdit} className="button is-link is-rounded is-dark">
        Edit
      </button>
    </div>
  );
};

EditCampaign.propTypes = {
  onEdit: PropTypes.func.isRequired
};

export default EditCampaign;
