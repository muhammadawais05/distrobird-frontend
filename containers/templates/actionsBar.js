import PropTypes from "prop-types";

const TemplateActionsBar = ({
  triggerAddTags,
  templatesCount,
  canEditTemplate,
  canMoveTemplate,
  templateFolderId,
  canDeleteTemplate,
  selectedItemsCount,
  triggerMoveTemplate,
  triggerRemoveTemplate,
  triggerDeleteTemplate
}) => {
  if (!(canEditTemplate || canDeleteTemplate || canMoveTemplate)) return null;

  return (
    <section className="actions-bar">
      <div className="actions-bar-bg">
        <div className="level">
          <div className="level-left">
            {canMoveTemplate && (
              <div className="level-item">
                <button type="button" className="button is-black is-rounded" onClick={() => triggerMoveTemplate()}>
                  Move
                </button>
              </div>
            )}
            {canMoveTemplate && !!templateFolderId && (
              <div className="level-item">
                <button type="button" onClick={() => triggerRemoveTemplate()} className="button is-outlined is-rounded">
                  Remove
                </button>
              </div>
            )}
            {canDeleteTemplate && (
              <div className="level-item">
                <button
                  type="button"
                  onClick={() => triggerDeleteTemplate()}
                  className="button is-outlined is-danger is-rounded"
                >
                  Delete
                </button>
              </div>
            )}
            {canEditTemplate && (
              <div className="level-item">
                <button type="button" onClick={triggerAddTags} className="button is-outlined is-rounded">
                  Add tag
                </button>
              </div>
            )}
            <div className="level-item selection">
              <span>{selectedItemsCount}</span>&nbsp;
              {`of ${templatesCount || " ... "} selected`}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

TemplateActionsBar.defaultProps = {
  templatesCount: undefined,
  templateFolderId: undefined
};

TemplateActionsBar.propTypes = {
  templatesCount: PropTypes.number,
  templateFolderId: PropTypes.string,
  triggerAddTags: PropTypes.func.isRequired,
  canEditTemplate: PropTypes.bool.isRequired,
  canMoveTemplate: PropTypes.bool.isRequired,
  canDeleteTemplate: PropTypes.bool.isRequired,
  triggerMoveTemplate: PropTypes.func.isRequired,
  selectedItemsCount: PropTypes.number.isRequired,
  triggerDeleteTemplate: PropTypes.func.isRequired,
  triggerRemoveTemplate: PropTypes.func.isRequired
};

export default TemplateActionsBar;
