import pluralize from "pluralize";
import PropTypes from "prop-types";
import { Field } from "react-final-form";
import { useMemo, useCallback } from "react";

import Image from "../../components/image";
import { getModelName } from "../../config/modelMap";
import fragmentablesSearch from "./fragmentablesSearch";
import SuspenseComponent from "../../components/suspense";
import { orgVocab } from "../../lib/resourceUtil/organization";
import tooltipIconImage from "../../public/images/tooltip-icon.svg";
import CheckboxSlider from "../../components/inputs/checkboxSlider";
import FragmentableItems from "../../components/skeletons/fragmentables/fragmentableItems";

const AddFragmentable = ({ auth, online, values, validate, indexData, deleteFragment }) => {
  const contactCounts = (fragment) => {
    if (fragment.type === "segment") {
      return fragment.attributes.people_count;
    }
    if (fragment.type === "group") {
      return fragment.attributes.group_people_count;
    }
    return 0;
  };

  const hasFragmentable = (fragmentables) => indexData?.group || indexData?.segment || fragmentables?.length;

  const renderFragmentableItems = () => {
    const list = Object.values(indexData.sequence_fragmentable || {});

    if (!list.length) return null;

    return list.map((sequenceFragmentable) => {
      const model = getModelName(sequenceFragmentable.attributes.fragmentable_type);

      const fragment = indexData[model][sequenceFragmentable.attributes.fragmentable_id];

      return (
        <div className="channel-type-block" key={sequenceFragmentable.id}>
          <div className="channel-type-details-wrapper">
            <p className="channel-type-details single">
              <b>{fragment.attributes.name}</b>
            </p>
            <p className="assigned-teammember-info">
              <span className="info-text">{pluralize(orgVocab(auth).contacts, contactCounts(fragment), true)}</span>
            </p>
          </div>
          <div className="delete-entry" onClick={() => deleteFragment(fragment, sequenceFragmentable)} />
        </div>
      );
    });
  };

  const buildExclusions = useCallback(() => {
    const data = { groups: [], segments: [] };
    Object.keys(indexData?.group || {}).forEach((key) => data.groups.push(key));
    Object.keys(indexData?.segment || {}).forEach((key) => data.segments.push(key));
    return data;
  }, [indexData]);

  const fragmentablesSearchParams = useMemo(() => ({ exclusions: buildExclusions() }), [buildExclusions]);

  return (
    <div className="input-group">
      <label className="input-label" htmlFor="select-from-group-segment">
        <div className="label-text">Choose your audience</div>
      </label>
      <div className="input-sub-group">
        <Field
          multi
          usePortal
          clearable
          searchable
          auth={auth}
          online={online}
          name="fragmentables"
          className="select-option"
          component={fragmentablesSearch}
          PARAMS={fragmentablesSearchParams}
          placeholder="Add from an existing group/segment"
          validate={(value) => (validate && !hasFragmentable(value) ? " " : undefined)}
        />
      </div>
      {hasFragmentable(values?.fragmentables) && (
        <div className="input-sub-group">
          <label className="input-label">
            <div className="toggle-block is-marginless">
              <Field
                className="check"
                component={CheckboxSlider}
                name="allow_audience_update"
                renderLabel={(onLabelClick) => {
                  return (
                    <>
                      &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
                      <span onClick={onLabelClick} className="label-text">
                        <b>Automatically update the audience</b>
                      </span>
                      &nbsp;
                      <div className="tooltip-group is-down">
                        <Image alt="tooltip icon" className="tooltip-icon" src={tooltipIconImage} />
                        <div className="tooltip-content">
                          When new {orgVocab(auth).contacts.toLowerCase()} are added to this group or segment, they’ll
                          be added to the sequence.
                          <div className="tooltip-content-ext" />
                        </div>
                      </div>
                    </>
                  );
                }}
              />
            </div>
          </label>
        </div>
      )}
      <div className="input-sub-group">
        <SuspenseComponent
          hasData
          auth={auth}
          skeleton={FragmentableItems}
          component={renderFragmentableItems}
          data={Object.keys(indexData).length ? indexData : undefined}
        />
      </div>
    </div>
  );
};

AddFragmentable.defaultProps = {
  validate: false
};

AddFragmentable.propTypes = {
  validate: PropTypes.bool,
  online: PropTypes.bool.isRequired,
  deleteFragment: PropTypes.func.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  values: PropTypes.instanceOf(Object).isRequired,
  indexData: PropTypes.instanceOf(Object).isRequired
};

export default AddFragmentable;
