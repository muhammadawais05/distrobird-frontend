import { useDispatch } from "react-redux";
import { useRef, useMemo, useState, useCallback } from "react";

import getPath from "../../../config/url";
import { useWithSWR } from "../../swr/withSWR";
import { orgVocab } from "../../../lib/resourceUtil/organization";
import Exclusion from "../../../containers/automations/list/sequence/exclusion";
import getSequenceExclusions from "../../../actions/sequenceExclusions/getSequenceExclusions";

const useSequenceExclusions = ({ auth, online, sequenceId, exclusionsAllowed }) => {
  const dispatch = useDispatch();

  const vocab = useMemo(() => {
    if (auth.organization) return orgVocab(auth).contacts.toLowerCase();
    return "...";
  }, [auth]);

  const [busyObjects, setBusyObjects] = useState({});

  const [sequenceAudiences, setSequenceAudiences] = useState({});

  const sequenceExclusionsParams = useRef({ sequence_id: sequenceId });

  const fetcher = useCallback(
    (...args) => {
      return dispatch(getSequenceExclusions(...args));
    },
    [dispatch]
  );

  const baseUrl = useMemo(() => {
    if (auth.organization && sequenceId) {
      return getPath("sequenceExclusionsPath", {
        organization_id: auth.organization.id
      }).route;
    }
    return "";
  }, [sequenceId, auth.organization]);

  const { data, mutateData } = useWithSWR({
    auth,
    online,
    baseUrl,
    fetcher,
    params: sequenceExclusionsParams.current
  });

  const renderExclusions = () => {
    const { exclusion, sequence_exclusion: sequenceExclusion } = data;
    return Object.values(sequenceExclusion).map((item) => {
      return (
        <Exclusion
          auth={auth}
          vocab={vocab}
          key={item.id}
          online={online}
          sequenceExclusion={item}
          busyObjects={busyObjects}
          setBusyObjects={setBusyObjects}
          mutateSequenceExclusion={mutateData}
          exclusionsAllowed={exclusionsAllowed}
          sequenceAudiences={sequenceAudiences}
          setSequenceAudiences={setSequenceAudiences}
          exclusion={exclusion[item.attributes.exclusion_id]}
        />
      );
    });
  };

  return { data, vocab, busyObjects, renderExclusions };
};

export default useSequenceExclusions;
