import PropTypes from "prop-types";
import { Field } from "react-final-form";
import { useState, useCallback } from "react";

import PeopleSearch from "../../peopleSearch";
import { humanize } from "../../../../lib/object";
import CheckBoxSliderAccordion from "../../../../components/verticalAccordion/checkBoxSliderAccordion";

const PEOPLE_SEARCH_PARAMS = { type: "for_person_search" };

const IndividualContact = ({ index, channels, personId, displayValue, personAttributes, removePersonEntry }) => {
  const [isOpened, setIsOpened] = useState(true);

  const toggleAccordion = () => setIsOpened(!isOpened);

  const renderBody = () => {
    const count = {};
    return (
      <div className="block-accordion-content">
        {Object.entries(personAttributes).map(([label, value]) => (
          <div key={label} className="block-accordion-info">
            <span>
              <b className="has-caps">{label}: </b>
              <span className="user-info">{displayValue(label, value)}</span>
            </span>
          </div>
        ))}

        <div className="block-accordion-info secondary">
          <span>
            <b>Channels</b>
          </span>
        </div>

        {channels.map((channel) => {
          count[channel.attributes.channel_type] = (count[channel.attributes.channel_type] || 0) + 1;
          return (
            <div key={channel.attributes.id} className="block-accordion-info">
              <span>
                <b className="has-caps">
                  {`${humanize(channel.attributes.channel_type)} ${count[channel.attributes.channel_type]}`}
                  :&nbsp;
                </b>
                <span className="user-info">{channel.attributes.channel}</span>
              </span>
            </div>
          );
        })}
      </div>
    );
  };

  const renderHeader = () => (
    <div className="block-accordion-head" onClick={toggleAccordion}>
      <p>
        <b>Contact {index + 1}</b>
        <i className={isOpened ? "fas fa-chevron-down" : "fas fa-chevron-right"} />
      </p>
      <div className="delete-entry" onClick={() => removePersonEntry(personId)} />
    </div>
  );

  return (
    <div className="block-accordion-wrapper is-opened">
      <CheckBoxSliderAccordion
        isOpened={isOpened}
        renderBody={renderBody}
        renderHeader={renderHeader}
        className="exclusions-block"
      />
    </div>
  );
};

IndividualContact.propTypes = {
  index: PropTypes.number.isRequired,
  personId: PropTypes.string.isRequired,
  displayValue: PropTypes.func.isRequired,
  removePersonEntry: PropTypes.func.isRequired,
  channels: PropTypes.instanceOf(Array).isRequired,
  personAttributes: PropTypes.instanceOf(Object).isRequired
};

const ViewContacts = ({ auth, online, people, channels, setPeople, setChannels, displayValue }) => {
  const [allChannels, setAllChannels] = useState({});

  const personToPlainHash = (person) => {
    const { first_name, last_name } = person;
    return { ...person.custom_data, last_name, first_name };
  };

  const handleOptionSelect = ({ person }) => {
    setPeople({ [person.id]: personToPlainHash(person.attributes), ...people });
    const newChannels = Object.values(allChannels).filter((channel) => channel.attributes.person_id === person.id);
    setChannels({ [person.id]: newChannels, ...channels });
  };

  const parseResults = useCallback((response) => {
    if (response?.channel) {
      setAllChannels({ ...allChannels, ...response.channel });

      return Object.values(response.channel || {}).map((channel) => {
        const { person_id, id: channelId, channel: channelName } = channel.attributes;
        const person = response.person[person_id];
        const { full_name } = person.attributes;
        const label = full_name ? `${full_name} (${channelName})` : channelName;

        return { label, person, value: channelId };
      });
    }
  }, []);

  const removePersonEntry = (id) => {
    const peopleObj = { ...people };
    delete peopleObj[id];
    setPeople(peopleObj);
  };

  return (
    <>
      <div className="input-group">
        <label className="input-label" htmlFor="search-contact">
          <div className="label-text">Search contacts</div>
        </label>
        <Field
          searchable
          noDefaults
          auth={auth}
          cacheOptions
          online={online}
          name="view-contacts"
          component={PeopleSearch}
          className="select-option"
          parseResults={parseResults}
          params={PEOPLE_SEARCH_PARAMS}
          onChange={handleOptionSelect}
          placeholder="Search contacts"
        />
      </div>

      {Object.entries(people).map(([personId, personAttributes], index) => (
        <IndividualContact
          index={index}
          key={personId}
          personId={personId}
          displayValue={displayValue}
          channels={channels[personId]}
          personAttributes={personAttributes}
          removePersonEntry={removePersonEntry}
        />
      ))}
    </>
  );
};

ViewContacts.propTypes = {
  online: PropTypes.bool.isRequired,
  setPeople: PropTypes.func.isRequired,
  setChannels: PropTypes.func.isRequired,
  displayValue: PropTypes.func.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  people: PropTypes.instanceOf(Object).isRequired,
  channels: PropTypes.instanceOf(Object).isRequired
};

export default ViewContacts;
