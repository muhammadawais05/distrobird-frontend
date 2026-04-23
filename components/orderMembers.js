import PropTypes from "prop-types";
import { useCallback } from "react";

import Image from "./image";
import Sortable from "./sortable";
import { getImageOrIcon } from "../lib/resourceUtil/people";
import iconsDragImage from "../public/images/icons-drag.svg";
import RegularTableSkeleton from "./skeletons/table/regularTable";

const OrderMembers = ({ submit, members, submitting, disabled, setMembers, closeOrderingModal }) => {
  const renderMember = useCallback((member) => {
    return (
      <div className="table-row">
        <div className="table-cell has-drag-icon">
          <Image alt="drag icon" className="table-drag-icon" src={iconsDragImage} />
        </div>
        <div className="table-cell">
          <div className="table-contact-group">
            {getImageOrIcon({
              initial: member.name[0],
              colorCode: member.color_code,
              imageUrl: member.profile_picture_thumbnail
            })}
            <a className="table-contact-name">{member.name}</a>
          </div>
        </div>
        <div className="table-cell">{member.email}</div>
        <div className="table-cell">{member.role}</div>
      </div>
    );
  }, []);

  return (
    <>
      <header className="relay-modal-header">
        <div className="relay-modal-header-text">Set/Edit Order</div>
        <div className="close-button" onClick={closeOrderingModal}></div>
      </header>
      <div className="relay-modal-body form-body no-scroll">
        <div className="table-wrapper">
          <div className="table no-checkboxes is-fullwidth is-hoverable routing-order">
            <div className="table-header">
              <div className="table-row">
                <div className="table-cell has-drag-icon" />
                <div className="table-cell">Name</div>
                <div className="table-cell">Email Address</div>
                <div className="table-cell">Role</div>
              </div>
            </div>
            {members ? (
              <div className="table-body">
                <Sortable uniqueKey="id" items={members} setItems={setMembers} renderItem={renderMember} />
              </div>
            ) : (
              <RegularTableSkeleton rows={5} columns={3} />
            )}
          </div>
        </div>
      </div>
      <footer className="relay-modal-footer">
        <button type="button" onClick={closeOrderingModal} className="button is-outlined">
          Cancel
        </button>
        <button
          type="button"
          onClick={submit}
          disabled={disabled}
          className={`button is-link${submitting ? " is-loading-custom" : ""}`}
        >
          Save and continue
        </button>
      </footer>
    </>
  );
};

OrderMembers.defaultProps = {
  members: undefined
};

OrderMembers.propTypes = {
  submit: PropTypes.func.isRequired,
  disabled: PropTypes.bool.isRequired,
  members: PropTypes.instanceOf(Array),
  setMembers: PropTypes.func.isRequired,
  submitting: PropTypes.bool.isRequired,
  closeOrderingModal: PropTypes.func.isRequired
};

export default OrderMembers;
