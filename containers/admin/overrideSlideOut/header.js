import PropTypes from "prop-types";
import { formatTableDate, formatTableTime } from "../../../lib/dateUtil";

const SlideOutHeader = ({ organization, closeSlideOut }) => {
  const { attributes } = organization;

  return (
    <div className="profile-details-header">
      <div className="header-info">
        <p className="profile-username">{attributes.name}</p>
        <p className="user-last-contacted">
          {"Created: "}
          <>{formatTableTime(attributes.created_at)}</>
          {" - "}
          <>{formatTableDate(attributes.created_at)}</>
        </p>
      </div>
      <div className="header-actions">
        <div className="close-button" onClick={closeSlideOut} />
      </div>
    </div>
  );
};

SlideOutHeader.propTypes = {
  closeSlideOut: PropTypes.func.isRequired,
  organization: PropTypes.instanceOf(Object).isRequired
};

export default SlideOutHeader;
