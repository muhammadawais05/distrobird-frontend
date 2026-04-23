import PropTypes from "prop-types";
import { useDispatch } from "react-redux";
import { useRef, useMemo, useState, useCallback } from "react";

import getPath from "../../../config/url";
import usePeopleAttrs from "../people/usePeopleAttrs";
import { getAudiences } from "../../../actions/rules";
import useWithSwrPages from "../../swr/withSwrPages";
import usePersonSlideout from "../people/usePersonSlideout";
import { DISABLE_ALL_REVALIDATION } from "../../../config/swr";
import { filterBaseHeight, headerHeight, tabsHeight } from "../../../lib/object";

const usePeopleList = ({ id, auth, online, canReadWorkflows }) => {
  const dispatch = useDispatch();

  const filterBoxRef = useRef();
  const infiniteLoaderRef = useRef();

  const baseUrl = useMemo(() => {
    if (id && canReadWorkflows && auth.organization?.id) {
      return getPath("showWorkflowAudiencesPath", {
        id,
        organization_id: auth.organization.id
      }).as;
    }
    return "";
  }, [auth.organization?.id, canReadWorkflows, id]);

  const [filters, setFilters] = useState({});
  const [selectedPersonId, setSelectedPersonId] = useState();
  const [openPersonSlideout, setOpenPersonSliseout] = useState(false);
  const [filterHeight, setFilterHeight] = useState(headerHeight + tabsHeight + filterBaseHeight);

  const closeSlideout = useCallback(() => setOpenPersonSliseout(false), []);

  const fetcher = useCallback(
    (...args) => {
      return dispatch(getAudiences(...args));
    },
    [dispatch]
  );

  const { data, onAdd, loadMore, clearSwrPages, isReachingEnd, isLoadingMore } = useWithSwrPages({
    auth,
    online,
    baseUrl,
    fetcher,
    params: filters,
    resource: "rule_person",
    config: DISABLE_ALL_REVALIDATION
  });

  const person = useMemo(() => data?.person?.[selectedPersonId], [data?.person, selectedPersonId]);
  const defaultChannels = useMemo(
    () => person?.attributes?.default_channel_ids?.map((channelId) => data.channel[channelId]),
    [data?.channel, person?.attributes?.default_channel_ids]
  );
  const clearbitData = useMemo(
    () => data?.clearbit_data?.[person?.attributes.clearbit_data_id],
    [data?.clearbit_data, person?.attributes?.clearbit_data_id]
  );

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
        setFilters({ ...obj.params });
      }
      setFilterHeight(headerHeight + tabsHeight + filterBoxRef.current.offsetHeight);
    },
    [baseUrl, clearSwrPages, filterBoxRef, setFilterHeight, setFilters]
  );

  return {
    data,
    filters,
    loadMore,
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
    renderAttrSelector: canReadWorkflows ? renderAttrSelector : null
  };
};

usePeopleList.propTypes = {
  id: PropTypes.string.isRequired,
  online: PropTypes.bool.isRequired,
  setGroup: PropTypes.func.isRequired,
  resetCheckboxes: PropTypes.func.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  params: PropTypes.instanceOf(Object).isRequired
};

export default usePeopleList;
