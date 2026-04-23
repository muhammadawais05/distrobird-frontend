import pluralize from "pluralize";
import PropTypes from "prop-types";
import { useMemo } from "react";

import SuspenseComponent from "../../../components/suspense";
import ExclusionsSkeleton from "../../../components/skeletons/sequences/exclusions";
import useSequenceExclusions from "../../../components/hooks/sequences/useSequenceExclusions";

const Exclusions = ({ auth, online, sequenceId, exclusionsAllowed }) => {
  const { data, vocab, renderExclusions } = useSequenceExclusions({
    auth,
    online,
    sequenceId,
    exclusionsAllowed
  });

  const pluralizedVocab = useMemo(() => {
    return pluralize(vocab, 2);
  }, [vocab]);

  return (
    <>
      <section className="table-options-wrapper">
        <div className="table-options-group level has-text">
          <div className="level-left filters-section has-text">
            <div className="level-item">
              <p className="filter-text">
                {`Use exclusions to stay organized and avoid multiple outreaches to ${pluralizedVocab} already in a different
                campaign, ${pluralizedVocab} who have already received this campaign, or ${pluralizedVocab} on the "do not contact" list.
                You have the option to override exclusions and keep the contacts in this campaign.`}
              </p>
            </div>
          </div>
        </div>
      </section>
      <section className="team-settings-wrapper">
        <SuspenseComponent hasData auth={auth} data={data} skeleton={ExclusionsSkeleton} component={renderExclusions} />
      </section>
    </>
  );
};

Exclusions.defaultProps = {
  sequenceId: undefined
};

Exclusions.propTypes = {
  sequenceId: PropTypes.string,
  online: PropTypes.bool.isRequired,
  exclusionsAllowed: PropTypes.bool.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired
};

export default Exclusions;
