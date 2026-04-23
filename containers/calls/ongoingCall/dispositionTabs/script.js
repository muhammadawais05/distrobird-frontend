import PropTypes from "prop-types";

const Script = ({ currentCallData }) => {
  return (
    <div className="dropdown-menu-body">
      <div className="dropdown-menu-main-container">
        <div className="dropdown-menu-generic-item active">
          <div
            className="dropdown-menu-background"
            dangerouslySetInnerHTML={{
              __html: currentCallData.campaignAudience.attributes.body
            }}
          />
        </div>
      </div>
    </div>
  );
};

Script.propTypes = {
  currentCallData: PropTypes.instanceOf(Object).isRequired
};

export default Script;
