import PropTypes from "prop-types";

const Component = ({ onShowMemberMention }) => (
  <div onClick={onShowMemberMention} className="dropdown is-up">
    <div
      aria-haspopup="true"
      className="dropdown-trigger"
      aria-controls="dropdown-menu3"
    >
      <div
        data-tip="Mention&nbsp;team&nbsp;member"
        className="options-icon-wrapper qtip tip-top"
      >
        <i className="fas fa-at options-icon" />
      </div>
    </div>
  </div>
);

Component.propTypes = {
  onShowMemberMention: PropTypes.func.isRequired
};

export default Component;
