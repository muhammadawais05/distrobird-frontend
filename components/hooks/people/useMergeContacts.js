import PropTypes from "prop-types";
import { useState, useEffect, useCallback } from "react";

import { orgVocab } from "../../../lib/resourceUtil/organization";
import Slideout from "../../../containers/people/mergeContact/slideout";

const useMergeContacts = ({ open, auth, online, onAdd, openSlideout, closeSlideout, onDelete }) => {
  const [slideoutData, setSlideoutData] = useState();

  const getSlideoutData = useCallback(
    () => (
      <Slideout
        auth={auth}
        online={online}
        onPersonAdd={onAdd}
        onPersonDelete={onDelete}
        onCloseSlideOut={closeSlideout}
      />
    ),
    [auth, closeSlideout, onAdd, onDelete, online]
  );

  useEffect(() => {
    if (slideoutData && !open) setSlideoutData(undefined);
  }, [slideoutData, open]);

  useEffect(() => {
    if (open) setSlideoutData(getSlideoutData());
  }, [getSlideoutData, open, setSlideoutData]);

  const renderMergeContacts = useCallback(
    () => (
      <a onClick={openSlideout} className="dropdown-item">
        {`Merge ${orgVocab(auth).contacts.toLowerCase()}`}
      </a>
    ),
    [auth, openSlideout]
  );

  return {
    slideoutData,
    setSlideoutData,
    getSlideoutData,
    renderMergeContacts
  };
};

useMergeContacts.propTypes = {
  open: PropTypes.bool.isRequired,
  onAdd: PropTypes.func.isRequired,
  online: PropTypes.bool.isRequired,
  onDelete: PropTypes.func.isRequired,
  openSlideout: PropTypes.func.isRequired,
  closeSlideout: PropTypes.func.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired
};

export default useMergeContacts;
