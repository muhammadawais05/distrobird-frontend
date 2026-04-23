import PropTypes from "prop-types";

const MergeContactHeader = ({ closeSlideOut }) => (
  <header className="slideout-header level">
    <div className="level-left">
      <div className="level-item tasks-title">Merge Duplicates</div>
    </div>
    <div className="level-right header-action">
      <div role="button" onClick={closeSlideOut} className="close-button" />
    </div>
  </header>
);

MergeContactHeader.propTypes = {
  closeSlideOut: PropTypes.func.isRequired
};

export default MergeContactHeader;
