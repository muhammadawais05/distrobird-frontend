import PropTypes from "prop-types";
import { useDispatch } from "react-redux";
import { useRef, useMemo, useState, useCallback } from "react";

import getPath from "../../../config/url";
import usePeopleAttrs from "../people/usePeopleAttrs";
import useWithSwrPages from "../../swr/withSwrPages";
import usePersonSlideout from "../people/usePersonSlideout";
import { DISABLE_ALL_REVALIDATION } from "../../../config/swr";
import { checkMemberCan } from "../../../containers/common/can/member";
import { filterBaseHeight, headerHeight, tabsHeight } from "../../../lib/object";
import { EDIT_SEQUENCES, READ_SEQUENCES } from "../../../config/ability/constants";
import getSequenceAudiences from "../../../actions/sequenceAudiences/getSequenceAudiences";

const EDIT_SEQUENCE_ACTIONS = [EDIT_SEQUENCES];
const READ_SEQUENCE_ACTIONS = [READ_SEQUENCES];

const usePeopleList = ({ id, auth, online }) => {
  const dispatch = useDispatch();

  const filterBoxRef = useRef();
  const infiniteLoaderRef = useRef();

  const canAddPeople = checkMemberCan({ auth, actions: EDIT_SEQUENCE_ACTIONS });
  const canReadSequences = checkMemberCan({ auth, actions: READ_SEQUENCE_ACTIONS });

  const baseUrl = useMemo(() => {
    if (id && canReadSequences && auth.organization?.id) {
      return getPath("sequenceAudiencesPath", {
        id,
        organization_id: auth.organization.id
      }).as;
    }
    return "";
  }, [auth.organization?.id, canReadSequences, id]);

  const [selectedPersonId, setSelectedPersonId] = useState();
  const [filters, setFilters] = useState({ sequence_id: id });
  const [openPersonSlideout, setOpenPersonSliseout] = useState(false);
  const [filterHeight, setFilterHeight] = useState(headerHeight + filterBaseHeight + tabsHeight);

  const closeSlideout = useCallback(() => setOpenPersonSliseout(false), []);

  const fetcher = useCallback(
    (...args) => {
      return dispatch(getSequenceAudiences(...args));
    },
    [dispatch]
  );

  const { data, onAdd, onDelete, loadMore, clearSwrPages, isReachingEnd, isLoadingMore } = useWithSwrPages({
    auth,
    online,
    baseUrl,
    fetcher,
    params: filters,
    resource: "sequence_audience",
    config: DISABLE_ALL_REVALIDATION
  });

  const person = useMemo(() => data?.person?.[selectedPersonId], [data?.person, selectedPersonId]);
  const defaultChannels = useMemo(
    () => person?.attributes?.default_channel_ids?.map((channelId) => data.channel[channelId]),
    [data?.channel, person?.attributes?.default_channel_ids]
  );
  const clearbitData = useMemo(() => data?.clearbit_data?.[person?.attributes.clearbit_data_id], [
    data?.clearbit_data,
    person?.attributes?.clearbit_data_id
  ]);

  const { slideoutData: personSlideoutData } = usePersonSlideout({
    auth,
    online,
    clearbitData,
    closeSlideout,
    resource: person,
    updateResource: onAdd,
    open: openPersonSlideout,
    channels: defaultChannels
  });

  const { attrsToDisplay, resourceFilters, renderAttrSelector, generateCustomAttrsData } = usePeopleAttrs({
    auth,
    data,
    online
  });

  const onPersonSelect = useCallback((selectedId) => {
    setSelectedPersonId(selectedId);
    setOpenPersonSliseout(true);
  }, []);

  const updateFilters = useCallback(
    (obj) => {
      if (obj.params && obj.validFilters) {
        clearSwrPages.current(baseUrl, obj.params);
        setFilters({ ...obj.params, sequence_id: id });
      }
      setFilterHeight(headerHeight + filterBoxRef.current.offsetHeight + tabsHeight);
    },
    [id, baseUrl, clearSwrPages, filterBoxRef, setFilterHeight, setFilters]
  );

  return {
    data,
    onAdd,
    filters,
    loadMore,
    onDelete,
    canAddPeople,
    filterHeight,
    filterBoxRef,
    isReachingEnd,
    isLoadingMore,
    updateFilters,
    onPersonSelect,
    attrsToDisplay,
    resourceFilters,
    infiniteLoaderRef,
    openPersonSlideout,
    personSlideoutData,
    generateCustomAttrsData,
    renderAttrSelector: canReadSequences ? renderAttrSelector : null
  };
};

usePeopleList.propTypes = {
  id: PropTypes.string.isRequired,
  online: PropTypes.bool.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired
};

export default usePeopleList;
