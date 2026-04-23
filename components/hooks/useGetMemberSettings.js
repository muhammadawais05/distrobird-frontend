import PropTypes from "prop-types";
import { useDispatch } from "react-redux";
import { useState, useEffect, useMemo, useCallback } from "react";

import getPath from "../../config/url";
import { useWithSWR } from "../swr/withSWR";
import { showMember } from "../../actions/members";
import { DISABLE_ALL_REVALIDATION } from "../../config/swr";

const MEMBER_PARAMS = { type: "for_people_settings" };

const useGetMemberSettings = ({ auth, online }) => {
  const dispatch = useDispatch();
  const [loading, setLoading] = useState(true);
  const [settings, setSettings] = useState({});

  const fetchData = useCallback(
    (...args) => {
      return dispatch(showMember(...args));
    },
    [dispatch]
  );

  const memberBaseUrl = useMemo(() => {
    return getPath("showMemberPath", {
      id: auth.member.id,
      organization_id: auth.organization.id
    }).as;
  }, [auth.member.id, auth.organization.id]);

  const { data } = useWithSWR({
    auth,
    online,
    fetcher: fetchData,
    params: MEMBER_PARAMS,
    baseUrl: memberBaseUrl,
    config: DISABLE_ALL_REVALIDATION
  });

  useEffect(() => {
    if (data?.member?.[auth.member.id]?.attributes?.settings?.csv_attributes) {
      setSettings(data.member[auth.member.id].attributes.settings.csv_attributes.mappings);
    }
    if (data?.member) setLoading(false);
  }, [auth.member.id, data?.member]);

  return { settings, loading };
};

useGetMemberSettings.propTypes = {
  callback: PropTypes.func.isRequired,
  trigger: PropTypes.instanceOf(Array).isRequired
};

export default useGetMemberSettings;
