import PropTypes from "prop-types";

const ActionsBar = ({
  count,
  checkedItems,
  canCreateGroup,
  canEnrichPeople,
  selectAllDbItems,
  onSelectAllDbItems,
  openGroupCreateModal
}) => {
  return checkedItems.size ? (
    <section className="actions-bar">
      <div className="level">
        <div className="level-left">
          {canCreateGroup && (
            <div className="level-item">
              <button type="button" className="button is-dark is-rounded" onClick={openGroupCreateModal}>
                Create Group
              </button>
            </div>
          )}
          <div className="level-item">
            <button type="button" onClick={onSelectAllDbItems} className="button is-outlined">
              {checkedItems.size === count ? "Deselect All" : "select All"}
            </button>
          </div>
          {canEnrichPeople && (
            <div className="level-item">
              <button type="button" className="button is-outlined" disabled={checkedItems.size === 0}>
                Enrich Data
              </button>
            </div>
          )}
          <div className="level-item">
            <button type="button" className="button is-outlined" disabled={!(checkedItems.size === 1)}>
              Start Conversation
            </button>
          </div>
          <div className="level-item selection">
            {selectAllDbItems ? count : checkedItems.size} of {count || "unkown"} selected
          </div>
        </div>
      </div>
    </section>
  ) : null;
};

ActionsBar.defaultProps = {
  count: undefined
};

ActionsBar.propTypes = {
  count: PropTypes.number,
  canCreateGroup: PropTypes.bool.isRequired,
  canEnrichPeople: PropTypes.bool.isRequired,
  selectAllDbItems: PropTypes.bool.isRequired,
  onSelectAllDbItems: PropTypes.func.isRequired,
  openGroupCreateModal: PropTypes.func.isRequired,
  checkedItems: PropTypes.instanceOf(Map).isRequired
};

export default ActionsBar;
