import Proptypes from "prop-types";

const Header = ({ callSetting, closeCallSettingsSlideOut }) => (
  <header className="slideout-header level">
    <div className="level-left">
      <div className="level-item tasks-title">
        {callSetting.attributes.period === "within_office_hours"
          ? "Call settings — Office hours"
          : "Call settings — Outside office hours"}
      </div>
    </div>
    <div className="level-right header-action">
      <div className="close-button" onClick={closeCallSettingsSlideOut} />
    </div>
  </header>
);

Header.propTypes = {
  closeCallSettingsSlideOut: Proptypes.func.isRequired,
  callSetting: Proptypes.instanceOf(Object).isRequired
};

export default Header;
