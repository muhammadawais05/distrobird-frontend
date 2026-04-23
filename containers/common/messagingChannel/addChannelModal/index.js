import PropTypes from "prop-types";
import { useCallback, useState } from "react";

import Office365 from "./office365";
import WidgetModal from "./widgetModal";
import Image from "../../../../components/image";
import DistroModal from "../../../../components/modal";
import smsImage from "../../../../public/images/sms.svg";
import { isEnterKeyEvent } from "../../../../lib/object";
import mailImage from "../../../../public/images/mail.svg";
import twitterImage from "../../../../public/images/twitter.svg";
import useAppName from "../../../../components/hooks/useAppName";
import intercomImage from "../../../../public/images/intercom.svg";
import whatsappImage from "../../../../public/images/whatsapp.svg";
import exchangeImage from "../../../../public/images/exchange.svg";
import logoOnlyImage from "../../../../public/images/logo-only.svg";
import office365Image from "../../../../public/images/office-365.svg";
import twitterDmImage from "../../../../public/images/twitter-dm.svg";
import googleIconImage from "../../../../public/images/google-icon.svg";
import facebookIconImage from "../../../../public/images/facebook-icon.svg";
import { redirectToNylas } from "../../../../lib/resourceUtil/emailInboxes";
import instagramIconImage from "../../../../public/images/instagram-icon.svg";

const AddChannelModal = ({
  auth,
  online,
  assignableId,
  assignableType,
  canCreateEmailInbox,
  canCreateSiteWidget,
  toggleAddChannelModal
}) => {
  const appName = useAppName();

  const [openAddWidget, setOpenAddWidget] = useState(false);
  const [connectingEmail, setConnectingEmail] = useState(false);
  const [openOffice365Modal, setOpenOffice365Modal] = useState(false);

  const toggleAddWidgetModal = useCallback(() => {
    if (!connectingEmail) setOpenAddWidget((state) => !state);
  }, [connectingEmail]);

  const toggleOffice365Modal = useCallback(() => {
    if (!connectingEmail) setOpenOffice365Modal((state) => !state);
  }, [connectingEmail]);

  const onConnectEmail = useCallback(
    (provider = undefined, loginHint = undefined) => {
      if (connectingEmail) return;

      setConnectingEmail(true);
      redirectToNylas(`${assignableType}--${assignableId}--${auth.organization.id}`, loginHint, provider);
    },
    [assignableId, assignableType, auth.organization.id, connectingEmail]
  );

  return (
    <>
      <DistroModal modalClass="relay-modal" open={openOffice365Modal} closeModal={toggleOffice365Modal}>
        <Office365 online={online} onConnectEmail={onConnectEmail} closeModal={toggleOffice365Modal} />
      </DistroModal>
      <WidgetModal
        auth={auth}
        online={online}
        openModal={openAddWidget}
        assignableId={assignableId}
        canCreate={canCreateSiteWidget}
        assignableType={assignableType}
        toggleOpenModal={toggleAddWidgetModal}
      />
      <header className="relay-modal-header">
        <div className="relay-modal-header-text">Add a channel</div>
        <div
          tabIndex="0"
          role="button"
          className="close-button"
          onClick={toggleAddChannelModal}
          onKeyUp={(e) => isEnterKeyEvent(e) && toggleAddChannelModal()}
        />
      </header>
      <div className="relay-modal-body form-body">
        {canCreateEmailInbox && (
          <div className="relay-modal-body-list-wrapper">
            <h2 className="relay-modal-body-list-title">Email</h2>
            <div className="relay-modal-body-list-flex">
              <a onClick={() => onConnectEmail("gmail")} className="relay-modal-body-list-flex-item">
                <div className="logo-icon">
                  <Image src={googleIconImage} alt="" />
                </div>
                <h3>Google</h3>
                <p>Add a gmail account</p>
              </a>
              <a onClick={toggleOffice365Modal} className="relay-modal-body-list-flex-item">
                <div className="logo-icon">
                  <Image src={office365Image} alt="" />
                </div>
                <h3>Office 365</h3>
                <p>Add an office-365 account</p>
              </a>
              <a onClick={() => onConnectEmail("exchange")} className="relay-modal-body-list-flex-item">
                <div className="logo-icon">
                  <Image src={exchangeImage} alt="" />
                </div>
                <h3>Exchange</h3>
                <p>Add an exchange account</p>
              </a>
              <a onClick={() => onConnectEmail()} className="relay-modal-body-list-flex-item">
                <div className="logo-icon">
                  <Image src={mailImage} alt="" />
                </div>
                <h3>Other email client</h3>
                <p>Forward your emails to {`${appName}`}</p>
              </a>
            </div>
          </div>
        )}
        <div className="relay-modal-body-list-wrapper">
          <h2 className="relay-modal-body-list-title">Messaging</h2>
          <div className="relay-modal-body-list-flex">
            <a className="relay-modal-body-list-flex-item">
              <div className="logo-icon">
                <Image src={smsImage} alt="" />
              </div>
              <h3>SMS</h3>
              <p>Manage your SMS phone number</p>
            </a>
            {canCreateSiteWidget && (
              <a onClick={toggleAddWidgetModal} className="relay-modal-body-list-flex-item">
                <div className="logo-icon">
                  <Image src={logoOnlyImage} alt="" />
                </div>
                <h3>{`${appName}`} chat</h3>
                <p>Add a {`${appName}`} webchat widget</p>
              </a>
            )}
            <a className="relay-modal-body-list-flex-item not-ready">
              <div className="logo-icon">
                <Image src={whatsappImage} alt="" />
              </div>
              <h3>Whatsapp</h3>
              <p>Manage a whatsapp phone number</p>
              <span className="c-tag">Coming soon</span>
            </a>
            <a className="relay-modal-body-list-flex-item not-ready">
              <div className="logo-icon">
                <Image src={twitterImage} alt="" />
              </div>
              <h3>Twitter</h3>
              <p>Connect a twitter account</p>
              <span className="c-tag">Coming soon</span>
            </a>
            <a className="relay-modal-body-list-flex-item not-ready">
              <div className="logo-icon">
                <Image src={twitterDmImage} alt="" />
              </div>
              <h3>Twitter DM</h3>
              <p>Connect a twitter account</p>
              <span className="c-tag">Coming soon</span>
            </a>
            <a className="relay-modal-body-list-flex-item not-ready">
              <div className="logo-icon">
                <Image src={instagramIconImage} alt="" />
              </div>
              <h3>Instagram</h3>
              <p>Connect an instagram account</p>
              <span className="c-tag">Coming soon</span>
            </a>
            <a className="relay-modal-body-list-flex-item not-ready">
              <div className="logo-icon scl">
                <Image src={facebookIconImage} alt="" />
              </div>
              <h3>Facebook</h3>
              <p>Connect an facebook account</p>
              <span className="c-tag">Coming soon</span>
            </a>
            <a className="relay-modal-body-list-flex-item not-ready">
              <div className="logo-icon scl">
                <Image src={intercomImage} alt="" />
              </div>
              <h3>Intercom</h3>
              <p>Receive intercom messages in {`${appName}`}</p>
              <span className="c-tag">Coming soon</span>
            </a>
          </div>
        </div>
      </div>
      <footer className="relay-modal-footer">
        <button type="button" className="button is-outlined" onClick={toggleAddChannelModal}>
          Cancel
        </button>
      </footer>
    </>
  );
};

AddChannelModal.propTypes = {
  online: PropTypes.bool.isRequired,
  assignableId: PropTypes.string.isRequired,
  assignableType: PropTypes.string.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  canCreateSiteWidget: PropTypes.bool.isRequired,
  canCreateEmailInbox: PropTypes.bool.isRequired,
  toggleAddChannelModal: PropTypes.func.isRequired
};

export default AddChannelModal;
