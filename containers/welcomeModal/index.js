import PropTypes from "prop-types";
import { useCallback, useState } from "react";

// import VideoModal from "./VideoModal";
// import ActionsModal from "./actionsModal";
import DistroModal from "../../components/modal";
import SuspenseComponent from "../../components/suspense";
import TemporaryWelcomeModal from "./temporaryWelcomeModal";

const modalOptions = {
  closeOnEsc: false,
  closeOnOverlayClick: false
};

const Component = ({ auth, online }) => {
  // const [modal, setModal] = useState("videoModal");
  const [openModal, setOpenModal] = useState(true);

  const memberIsAdmin = auth.member.attributes.is_admin;
  const completedOnboarding = auth.member.attributes.completed_onboarding;

  const toggleModal = useCallback(() => setOpenModal((state) => !state), []);

  // const renderModal = useCallback(() => {
  //   return (
  //     <DistroModal
  //       open={openModal}
  //       options={modalOptions}
  //       closeModal={toggleModal}
  //       modalClass={`relay-modal ${modal === "videoModal" ? "has-video" : "new extended dark"}`}
  //     >
  //       {modal === "videoModal" ? (
  //         <VideoModal auth={auth} online={online} setModal={setModal} />
  //       ) : (
  //         <ActionsModal auth={auth} online={online} onCloseModal={toggleModal} />
  //       )}
  //     </DistroModal>
  //   );
  // }, [openModal, toggleModal, modal, auth, online]);

  const renderModal = useCallback(() => {
    return (
      <DistroModal
        open={openModal}
        options={modalOptions}
        closeModal={toggleModal}
        modalClass="relay-modal welcome-modal"
      >
        <TemporaryWelcomeModal auth={auth} closeModal={toggleModal} />
      </DistroModal>
    );
  }, [openModal, toggleModal, auth]);

  return !completedOnboarding && memberIsAdmin ? <>{renderModal()}</> : null;
};

Component.propTypes = {
  online: PropTypes.bool.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired
};

const WelcomeModal = ({ auth, online }) => {
  const renderWelcomeModal = useCallback(() => <Component auth={auth} online={online} />, [auth, online]);

  return (
    <SuspenseComponent hasData auth={auth} data={auth.member} skeleton={() => <></>} component={renderWelcomeModal} />
  );
};

WelcomeModal.propTypes = {
  online: PropTypes.bool.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired
};

export default WelcomeModal;
