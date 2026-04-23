import PropTypes from "prop-types";
import { connect } from "react-redux";
import { useCallback, useState, useEffect } from "react";

import { updateRule } from "../../../actions/rules";
import { dispatchOtherReplay } from "../../../lib/object";
import RuleFilter from "../../../components/queryBuilder/ruleFilter";

const Builder = ({ auth, online, canEdit, ruleData, loading, updateRule, mutateRule }) => {
  const rule = ruleData?.rule ? Object.values(ruleData.rule)[0] : undefined;

  const [rules, setRules] = useState();
  const [blobs, setBlobs] = useState();

  const [busy, setBusy] = useState(false);
  const [isValid, setIsValid] = useState(false);

  const onUpdateRule = useCallback(() => {
    if (!online) return;

    setBusy(true);
    dispatchOtherReplay(onUpdateRule);
    updateRule({ id: rule.id, rules })
      .then((response) => {
        mutateRule(response);
      })
      .catch()
      .finally(() => setBusy(false));
  }, [mutateRule, online, rule?.id, rules, updateRule]);

  useEffect(() => {
    if (rule?.attributes?.files_data) {
      const ruleBlobs = {};
      rule.attributes.files_data.forEach((file) => {
        ruleBlobs[file.blob_id] = file;
      });
      setBlobs(ruleBlobs);
    }
  }, [rule?.attributes?.files_data]);

  const renderSaveButton = useCallback(
    () =>
      canEdit &&
      !rule?.attributes?.is_completed && (
        <section className="actions-bar">
          <div className="actions-bar-bg">
            <div className="level">
              <div className="level-left">
                <div className="level-item">
                  <div className="upgrade-dropdown">
                    <button
                      type="button"
                      onClick={onUpdateRule}
                      disabled={busy || !isValid}
                      className="button is-rounded is-dark"
                    >
                      Save changes
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      ),
    [busy, canEdit, isValid, onUpdateRule, rule?.attributes?.is_completed]
  );

  return (
    <>
      <section className="table-options-wrapper">
        <div className="table-options-group level has-text">
          <div className="level-left filters-section has-text">
            <p className="filter-text">
              Set up rules to automate repetitive tasks and workflows. E.g. auto tagging, team assignments, or other
              actions based on contact response and behavior
            </p>
          </div>
        </div>
      </section>
      <RuleFilter
        busy={busy}
        auth={auth}
        blobs={blobs}
        online={online}
        canEdit={canEdit}
        loading={loading}
        setRules={setRules}
        ruleData={ruleData}
        mutateRule={mutateRule}
        setIsValid={setIsValid}
        initialRules={rule?.attributes?.rules}
      />
      {renderSaveButton()}
    </>
  );
};

Builder.defaultProps = {
  ruleData: undefined
};

Builder.propTypes = {
  online: PropTypes.bool.isRequired,
  loading: PropTypes.bool.isRequired,
  canEdit: PropTypes.bool.isRequired,
  mutateRule: PropTypes.func.isRequired,
  updateRule: PropTypes.func.isRequired,
  ruleData: PropTypes.instanceOf(Object),
  auth: PropTypes.instanceOf(Object).isRequired
};

export default connect(null, { updateRule })(Builder);
