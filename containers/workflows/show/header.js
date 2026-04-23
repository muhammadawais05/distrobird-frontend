import PropTypes from "prop-types";
import { connect } from "react-redux";
import { useCallback, useState } from "react";

import DistroModal from "../../../components/modal";
import TaskAction from "../../../components/taskAction";
import { dispatchOtherReplay } from "../../../lib/object";
import DialerAction from "../../../components/dialerAction";
import SuspenseComponent from "../../../components/suspense";
import updateStatus from "../../../actions/rules/updateStatus";
import updatePrompt from "../../../actions/prompt/updatePrompt";
import WorkflowModal from "../../automations/list/workflow/modal";
import LineSkeleton from "../../../components/skeletons/common/line";

const Header = ({ auth, rule, online, canEdit, onRuleAdd, updatePrompt, updateStatus }) => {
  const [busy, setBusy] = useState(false);

  const [openModal, setOpenModal] = useState(false);

  const renderSkeleton = useCallback(() => <LineSkeleton height={42} width={120} />, []);

  const onUpdateStatus = useCallback(() => {
    if (!online) return;

    setBusy(true);
    const params = {
      id: rule.id,
      status: rule.attributes.status === "active" ? "disabled" : "active"
    };
    dispatchOtherReplay(onUpdateStatus);
    updateStatus(params)
      .then((res) => {
        onRuleAdd(res);
        updatePrompt({ open: false });
      })
      .finally(() => setBusy(false));
  }, [online, rule?.id, onRuleAdd, updateStatus, updatePrompt, rule?.attributes?.status]);

  const closeModal = useCallback(() => {
    setOpenModal(false);
  }, [setOpenModal]);

  const onEditClick = useCallback(() => {
    setOpenModal(true);
  }, [setOpenModal]);

  const onChangeStatus = useCallback(() => {
    if (rule.attributes.status === "active") {
      updatePrompt({
        open: true,
        confirmText: "Pause",
        callback: onUpdateStatus,
        disableWith: online ? undefined : "Pause",
        headerText: `Pause ${rule.attributes.name}`,
        message: `Are you sure you want to pause Workflow ${rule.attributes.name}`
      });
    } else {
      onUpdateStatus();
    }
  }, [online, updatePrompt, onUpdateStatus, rule?.attributes?.name, rule?.attributes?.status]);

  const afterSave = useCallback(
    (response = null) => {
      if (response) {
        onRuleAdd(response);
      }
    },
    [onRuleAdd]
  );

  const renderEditButton = useCallback(() => {
    return (
      <div className="level-item">
        <div className="upgrade-dropdown">
          <button
            type="button"
            aria-haspopup="true"
            onClick={onEditClick}
            aria-controls="dropdown-menu3"
            className="button is-rounded is-outlined"
            disabled={busy || !canEdit || rule?.attributes?.is_completed}
          >
            Edit
          </button>
          {(!canEdit || rule?.attributes?.is_completed) && (
            <div className="upgrade-container">
              <div className="upgrade-dropdown-content right">
                <div className="upgrade-dropdown-body">
                  <p>
                    {!canEdit ? "You don’ t have permission to access this feature" : "This rule is already completed"}
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    );
  }, [busy, canEdit, onEditClick, rule?.attributes?.is_completed]);

  const renderStatusButton = useCallback(() => {
    return (
      <div className="level-item">
        <div className="upgrade-dropdown">
          <button
            type="button"
            aria-haspopup="true"
            onClick={onChangeStatus}
            className="button is-link"
            aria-controls="dropdown-menu3"
            disabled={busy || !canEdit || rule?.attributes?.is_completed}
          >
            {rule.attributes.status === "active" ? "Pause" : "Activate"} workflow
          </button>
          {(!canEdit || rule?.attributes?.is_completed) && (
            <div className="upgrade-container">
              <div className="upgrade-dropdown-content right">
                <div className="upgrade-dropdown-body">
                  <p>
                    {!canEdit ? "You don’ t have permission to access this feature" : "This rule is already completed"}
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    );
  }, [busy, canEdit, onChangeStatus, rule?.attributes?.status, rule?.attributes?.is_completed]);

  return (
    <>
      <DistroModal open={openModal} closeModal={closeModal} modalClass="create-automation-modal">
        <WorkflowModal auth={auth} rule={rule} online={online} afterSave={afterSave} closeModal={closeModal} />
      </DistroModal>
      <section className="dashboard-nav with-sub-nav">
        <div className="level">
          <div className="level-left">
            <div className="level-item">
              <p className="subtitle">
                <span className="section-title">
                  <SuspenseComponent
                    hasData
                    auth={auth}
                    data={rule?.attributes?.name}
                    component={() => rule.attributes.name}
                    skeleton={() => <LineSkeleton height={20} width={160} />}
                  />
                </span>
              </p>
            </div>
          </div>
          <div className="level-right">
            <div data-tip="Tasks" className="level-item header-icon-wrapper qtip tip-bottom">
              <TaskAction auth={auth} />
            </div>
            <div className="level-item">
              <DialerAction auth={auth} online={online} />
            </div>
            <SuspenseComponent hasData auth={auth} data={rule} skeleton={renderSkeleton} component={renderEditButton} />
            <SuspenseComponent
              hasData
              auth={auth}
              data={rule}
              skeleton={renderSkeleton}
              component={renderStatusButton}
            />
          </div>
        </div>
      </section>
    </>
  );
};

Header.defaultProps = {
  rule: undefined
};

Header.propTypes = {
  online: PropTypes.bool.isRequired,
  rule: PropTypes.instanceOf(Object),
  canEdit: PropTypes.bool.isRequired,
  onRuleAdd: PropTypes.func.isRequired,
  updatePrompt: PropTypes.func.isRequired,
  updateStatus: PropTypes.func.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired
};

export default connect(null, { updatePrompt, updateStatus })(Header);
