import Link from "next/link";
import PropTypes from "prop-types";
import { useMemo, useState, useCallback } from "react";

import Stats from "./stats";
import getPath from "../../../config/url";
import DistroModal from "../../../components/modal";
import VideoModal from "../../welcomeModal/VideoModal";

const TodaysStats = ({ auth, online }) => {
  const [openModal, setOpenModal] = useState(false);

  const toggleModal = useCallback(() => setOpenModal((state) => !state), []);

  const inboxPath = useMemo(() => {
    if (auth.organization) {
      return getPath("inboxPath", { organization_id: auth.organization.attributes.slug }).as;
    }
    return "";
  }, [auth.organization]);

  const renderModal = useCallback(() => {
    return (
      <DistroModal open={openModal} closeModal={toggleModal} modalClass="relay-modal has-video">
        <VideoModal auth={auth} online={online} setModal={toggleModal} />
      </DistroModal>
    );
  }, [openModal, toggleModal, auth, online]);

  return (
    <>
      {renderModal()}
      <div className="set-container-item-side">
        <div className="set-container-item-side-content">
          <Link href={inboxPath}>
            <button type="button" className="button is-dark is-rounded is-fullwidth">
              <span>Go to Inbox</span>
            </button>
          </Link>
          <button onClick={toggleModal} type="button" className="button is-outlined is-rounded is-fullwidth">
            <span>Watch product demo</span>
          </button>
          <br />
          <br />
          <div className="set-container-item-side-stat">
            <h1>
              <b>Today</b>
            </h1>
            <Stats auth={auth} online={online} />
          </div>
        </div>
      </div>
    </>
  );
};

TodaysStats.propTypes = {
  online: PropTypes.bool.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired
};

export default TodaysStats;
