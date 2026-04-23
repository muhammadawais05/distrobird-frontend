import PropTypes from "prop-types";
import { useCallback } from "react";
import { CopyToClipboard } from "react-copy-to-clipboard";

import { url } from "../../lib/object";
import Dropdown from "../../components/dropdowns/dropdown";
import DropdownTrigger from "../../components/dropdowns/trigger";

const TableDropdown = ({
  id,
  canEdit,
  canDelete,
  attributes,
  editInvoice,
  setInvoiceId,
  showRemoveInvoicePrompt,
  showToggleInvoiceCancelPrompt
}) => {
  const trigger = useCallback(
    ({ onClick }) => (
      <DropdownTrigger
        onClick={() => {
          setInvoiceId(id);
          onClick();
        }}
      />
    ),
    [id, setInvoiceId]
  );

  const child = useCallback(
    () => (
      <div className="dropdown-content">
        <CopyToClipboard text={`${url}/pay/${attributes.uid}`}>
          <a className="dropdown-item">Copy URL</a>
        </CopyToClipboard>
        <hr className="dropdown-divider" />
        <a
          target="_blank"
          className="dropdown-item"
          rel="noopener noreferrer"
          href={`/pay/${attributes.uid}?preview=true`}
        >
          Preview
        </a>
        {canEdit && (
          <>
            {attributes.paid || attributes.sent ? (
              ""
            ) : (
              <a className="dropdown-item" onClick={editInvoice}>
                Edit
              </a>
            )}
            {attributes.paid ? (
              ""
            ) : (
              <a className="dropdown-item" onClick={showToggleInvoiceCancelPrompt}>
                {attributes.cancelled ? "Activate" : "Cancel"}
              </a>
            )}
          </>
        )}
        {canDelete && (
          <a className="dropdown-item" onClick={showRemoveInvoicePrompt}>
            Delete
          </a>
        )}
      </div>
    ),
    [
      canEdit,
      canDelete,
      editInvoice,
      attributes.uid,
      attributes.paid,
      attributes.sent,
      attributes.cancelled,
      showRemoveInvoicePrompt,
      showToggleInvoiceCancelPrompt
    ]
  );

  return (
    <div className="dropdown">
      <Dropdown Trigger={trigger} Child={child} contentWrapperClassName="table-options dropdown-menu is-opened" />
    </div>
  );
};

TableDropdown.propTypes = {
  id: PropTypes.string.isRequired,
  canEdit: PropTypes.bool.isRequired,
  canDelete: PropTypes.bool.isRequired,
  editInvoice: PropTypes.func.isRequired,
  setInvoiceId: PropTypes.func.isRequired,
  showRemoveInvoicePrompt: PropTypes.func.isRequired,
  attributes: PropTypes.instanceOf(Object).isRequired,
  showToggleInvoiceCancelPrompt: PropTypes.func.isRequired
};

export default TableDropdown;
