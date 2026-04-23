import PropTypes from "prop-types";
import { connect } from "react-redux";
import { useRef, useMemo, useState, useCallback } from "react";

import getPath from "../../../config/url";
import Image from "../../../components/image";
import DistroModal from "../../../components/modal";
import BillingContactModal from "./billingContactModal";
import SuspenseComponent from "../../../components/suspense";
import { useWithSWR } from "../../../components/swr/withSWR";
import updatePrompt from "../../../actions/prompt/updatePrompt";
import plusIconImage from "../../../public/images/plus-icon.svg";
import generalNotification from "../../../lib/notifications/general";
import LineSkeleton from "../../../components/skeletons/common/line";
import { openToastr } from "../../../reducers/toastrBox/toastrBoxReducer";
import getBillingContacts from "../../../actions/billingContacts/getBillingContacts";
import destroyBillingContact from "../../../actions/billingContacts/destroyBillingContact";

const BillingContacts = ({
  auth,
  online,
  canView,
  canEdit,
  openToastr,
  updatePrompt,
  getBillingContacts,
  destroyBillingContact
}) => {
  const billingContactId = useRef();

  const [showAddBillingContactModal, setShowAddBillingContactModal] = useState(false);

  const toggleShowAddBillingContactModal = useCallback(() => setShowAddBillingContactModal((show) => !show), []);

  const baseUrl = useMemo(() => {
    if (auth.organization?.id) {
      return getPath("getBillingContactsPath", {
        organization_id: auth.organization.id
      }).as;
    }
    return "";
  }, [auth.organization?.id]);

  const fetchOn = () => canView;

  const { data, mutateData, mutateDataResource } = useWithSWR({
    auth,
    online,
    baseUrl,
    fetchOn,
    fetcher: getBillingContacts
  });

  const billingContacts = Object.values(data?.billing_contact || {});

  const renderBillingContacts = () => {
    return (
      <>
        {billingContacts.map((billingContact) => {
          const { id, attributes } = billingContact;

          return (
            <div key={id} className="billing-flex-item wider">
              <div>
                <div className="billing-main-info">
                  <span>{attributes.name}</span>
                </div>
                <div className="billing-main-info">
                  <b>{attributes.phone_number}</b>
                </div>
              </div>
              <div className="billing-main-footer">
                {canEdit && (
                  <a
                    className="link-blue"
                    onClick={() => {
                      billingContactId.current = id;
                      toggleShowAddBillingContactModal();
                    }}
                  >
                    Update
                  </a>
                )}

                {canEdit && (
                  <a
                    onClick={() => {
                      billingContactId.current = id;
                      triggerBillingContactDelete();
                    }}
                    className="has-text-danger btn-icon-clickable"
                  >
                    <i className="fa fa-trash-alt" />
                  </a>
                )}
              </div>
            </div>
          );
        })}
      </>
    );
  };

  const renderBillingContactSkeleton = () => {
    return (
      <div className="billing-flex-item">
        <div className="billing-main-info">
          <LineSkeleton width={30} height={25} />
          &nbsp;&nbsp;
          <span>
            <LineSkeleton width={100} height={20} />
          </span>
        </div>
        <div className="billing-main-info spaced">
          <LineSkeleton width={100} height={20} />
          &nbsp;&nbsp;
          <span className="has-text-dark">
            <LineSkeleton width={100} height={20} />
          </span>
        </div>
        <div className="billing-main-footer">
          {canEdit && <LineSkeleton width={50} height={15} />}

          {canEdit && <LineSkeleton width={20} height={15} />}
        </div>
      </div>
    );
  };

  const renderAddBillingContact = () => {
    return (
      <div
        onClick={() => {
          billingContactId.current = undefined;
          toggleShowAddBillingContactModal();
        }}
        className="billing-flex-item placeholder"
      >
        <Image src={plusIconImage} alt="" width="32" />
        <span>Add billing contact</span>
      </div>
    );
  };

  const renderAddBillingContactSkeleton = () => (
    <div className="billing-flex-item placeholder">
      <LineSkeleton width={25} height={25} />
      <span>
        <LineSkeleton width={100} height={15} />
      </span>
    </div>
  );

  const renderAddBillingContactModal = () => {
    return (
      <DistroModal
        open={showAddBillingContactModal}
        closeModal={toggleShowAddBillingContactModal}
        modalClassName="add-payment-method-modal relay-modal"
      >
        <BillingContactModal
          auth={auth}
          online={online}
          afterSave={(res) => {
            mutateData(res);
            toggleShowAddBillingContactModal();
          }}
          close={toggleShowAddBillingContactModal}
          billingContact={data?.billing_contact?.[billingContactId.current]}
        />
      </DistroModal>
    );
  };

  const deleteBillingContact = useCallback(() => {
    return destroyBillingContact(billingContactId.current).then(() => {
      mutateDataResource("billing_contact", billingContactId.current);
      updatePrompt({ open: false });
      openToastr(
        generalNotification({
          resource: "billing-contacts",
          notificationText: "Billing contact removed successfully"
        })
      );
    });
  }, [openToastr, destroyBillingContact, updatePrompt, mutateDataResource]);

  const triggerBillingContactDelete = () => {
    const billingContact = data.billing_contact[billingContactId.current];

    updatePrompt({
      open: true,
      callback: deleteBillingContact,
      headerText: "Remove billing contact",
      message: `Remove ${billingContact.attributes.name}?`
    });
  };

  return (
    <>
      {renderAddBillingContactModal()}
      <div>
        <h2 className="team-title">Billing contacts</h2>
        <div className="billing-flex-container">
          <SuspenseComponent
            hasData
            auth={auth}
            data={data}
            component={renderBillingContacts}
            skeleton={() => (
              <>
                {renderBillingContactSkeleton()}
                {renderBillingContactSkeleton()}
              </>
            )}
          />
          <SuspenseComponent
            hasData
            auth={auth}
            data={data}
            component={renderAddBillingContact}
            skeleton={renderAddBillingContactSkeleton}
          />
        </div>
        <hr className="billing-divider" />
      </div>
    </>
  );
};

BillingContacts.propTypes = {
  online: PropTypes.bool.isRequired,
  canEdit: PropTypes.bool.isRequired,
  canView: PropTypes.bool.isRequired,
  openToastr: PropTypes.func.isRequired,
  updatePrompt: PropTypes.func.isRequired,
  getBillingContacts: PropTypes.func.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  destroyBillingContact: PropTypes.func.isRequired
};

export default connect(null, {
  openToastr,
  updatePrompt,
  getBillingContacts,
  destroyBillingContact
})(BillingContacts);
