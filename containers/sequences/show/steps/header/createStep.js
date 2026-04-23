import PropTypes from "prop-types";
import { connect } from "react-redux";
import { useCallback } from "react";

import CampaignTypeDropdown from "./dropdown";
import SuspenseComponent from "../../../../../components/suspense";
import Dropdown from "../../../../../components/dropdowns/dropdown";
import updateStatus from "../../../../../actions/sequences/updateStatus";
import LineSkeleton from "../../../../../components/skeletons/common/line";

const CreateStep = ({ auth, sequence, openSlideOut, hasSequenceItem }) => {
  const renderSkeleton = useCallback(() => <LineSkeleton height={42} width={120} />, []);

  const renderCreateButton = useCallback(
    () => (
      <div className="dropdown">
        <Dropdown
          Child={({ closeDropdown }) => (
            <CampaignTypeDropdown
              auth={auth}
              sequence={sequence}
              openSlideOut={openSlideOut}
              closeDropdown={closeDropdown}
              hasSequenceItem={hasSequenceItem}
            />
          )}
          Trigger={({ onClick }) => (
            <button
              type="button"
              onClick={onClick}
              aria-haspopup="true"
              aria-controls="dropdown-menu3"
              className="button is-outlined is-rounded dropdown-trigger dropdown-trigger-simple"
            >
              <span>Add step</span>
              <span className="icon is-small">
                <i className="fas fa-angle-down" aria-hidden="true" />
              </span>
            </button>
          )}
          contentWrapperClassName="dropdown-menu sm-filter-options right is-opened"
        />{" "}
      </div>
    ),
    [auth, sequence, openSlideOut, hasSequenceItem]
  );

  return (
    <SuspenseComponent hasData auth={auth} data={sequence} skeleton={renderSkeleton} component={renderCreateButton} />
  );
};

CreateStep.defaultProps = {
  sequence: undefined
};

CreateStep.propTypes = {
  sequence: PropTypes.instanceOf(Object),
  openSlideOut: PropTypes.func.isRequired,
  hasSequenceItem: PropTypes.bool.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired
};

export default connect(null, { updateStatus })(CreateStep);
