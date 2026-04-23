import PropTypes from "prop-types";
import { useCallback } from "react";
import { connect } from "react-redux";

import SequenceItemActions from "./actions";
import updateStatus from "../../../../actions/sequenceItems/updateStatus";
import CheckboxSlider from "../../../../components/inputs/checkboxSlider";

const SequenceItemFooter = ({
  auth,
  busy,
  online,
  setBusy,
  updateStatus,
  sequenceItem,
  onOpenSlideout,
  updateStepsData
}) => {
  const { id, attributes } = sequenceItem;

  const onUpdateStatus = useCallback(
    (status) =>
      new Promise((resolve, reject) => {
        if (busy) {
          reject();
        } else {
          setBusy(true);
          const params = {
            id,
            status: status ? status : attributes.status === "disabled" ? "active" : "disabled"
          };
          updateStatus(params)
            .then((res) => {
              updateStepsData(res, id);
              setBusy(false);
              resolve();
            })
            .catch(() => {
              setBusy(false);
              reject();
            });
        }
      }),
    [attributes.status, busy, id, setBusy, updateStatus, updateStepsData]
  );

  const onCheckboxClick = useCallback(() => onUpdateStatus(), [onUpdateStatus]);

  return (
    <div className="campaign-footer">
      <div className="level">
        <SequenceItemActions
          auth={auth}
          busy={busy}
          online={online}
          sequenceItem={sequenceItem}
          onOpenSlideout={onOpenSlideout}
          onUpdateStatus={onUpdateStatus}
        />
        <div className="level-right">
          {attributes.status !== "draft" && (
            <>
              <div className="level-item">
                <label className="toggle-text" onClick={onCheckboxClick}>
                  {attributes.status === "disabled" ? "Enable step" : "Disable step"}
                </label>
              </div>
              <div className="level-item">
                <div className="toggle-block">
                  <CheckboxSlider
                    className="check"
                    onChange={onCheckboxClick}
                    disabled={busy || !online}
                    checked={attributes.status !== "disabled"}
                  />
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

SequenceItemFooter.propTypes = {
  busy: PropTypes.bool.isRequired,
  online: PropTypes.bool.isRequired,
  setBusy: PropTypes.func.isRequired,
  updateStatus: PropTypes.func.isRequired,
  onOpenSlideout: PropTypes.func.isRequired,
  updateStepsData: PropTypes.func.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  sequenceItem: PropTypes.instanceOf(Object).isRequired
};

export default connect(null, { updateStatus })(SequenceItemFooter);
