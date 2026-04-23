import PropTypes from "prop-types";
import { singular } from "pluralize";
import { useState } from "react";
import { Field } from "react-final-form";

import NewPerson from "../../../../../../people/newPerson";
import PersonCard from "../../../../../../people/personCard";
import PeopleSearch from "../../../../../../people/peopleSearch";
import { getPersonDefaultInfo } from "../../../../../../../lib/resourceUtil/people";
import { orgVocab } from "../../../../../../../lib/resourceUtil/organization";

const PEOPLE_SEARCH_PARAMS = { type: "for_person_search" };

const AddNewPerson = ({ auth, form, online }) => {
  const [people, setPeople] = useState({});
  const [addNewPerson, setAddNewPerson] = useState(false);

  const toggleAddNewPerson = () => setAddNewPerson(!addNewPerson);

  const updatePeopleIds = (data) => form.change("people_ids", Object.keys(data));

  const afterSelect = (response) => {
    const data = {
      [response.person_id]: { id: response.person_id, attributes: response },
      ...people
    };
    updatePeopleIds(data);
    setPeople(data);
  };

  const afterSave = (response) => {
    const person = Object.values(response.person)[0];
    const defaultChannels = person.attributes.default_channel_ids.map((id) => response.channel[id]);
    const channelInfo = getPersonDefaultInfo(person, defaultChannels);
    const attributes = { ...channelInfo, person_id: person.id };
    if (channelInfo.email) {
      attributes.channel = channelInfo.email;
    } else if (channelInfo.phone_number) {
      attributes.channel = channelInfo.phone_number;
    }
    const data = { [person.id]: { id: person.id, attributes }, ...people };
    updatePeopleIds(data);
    setPeople(data);
    toggleAddNewPerson();
  };

  const removePerson = (id) => {
    const data = { ...people };
    delete data[id];
    updatePeopleIds(data);
    setPeople(data);
  };

  const renderPeople = () => {
    return Object.values(people).map((person) => (
      <PersonCard key={person.id} person={person.attributes} cancel={() => removePerson(person.id)} />
    ));
  };

  return (
    <div className="input-group">
      <label className="input-label" htmlFor="add-single-contact">
        <div className="label-text">{`Add single ${singular(orgVocab(auth).contacts.toLowerCase())}`}</div>
      </label>
      {addNewPerson ? (
        <Field
          name="people_ids"
          render={() => <NewPerson auth={auth} online={online} afterSave={afterSave} cancel={toggleAddNewPerson} />}
          validate={(value) => (value ? undefined : " ")}
        />
      ) : (
        <>
          <Field
            searchable
            auth={auth}
            name="person"
            online={online}
            component={PeopleSearch}
            className="select-option"
            params={PEOPLE_SEARCH_PARAMS}
            onChange={(option) => afterSelect(option)}
            placeholder="Search by name, email or phone number"
          />
          <div className="input-sub-group">
            <a className="form-link addition" onClick={toggleAddNewPerson}>
              {`+ Add new ${singular(orgVocab(auth).contacts.toLowerCase())}`}
            </a>
          </div>
        </>
      )}
      <div className="input-sub-group">{renderPeople()}</div>
    </div>
  );
};

AddNewPerson.propTypes = {
  online: PropTypes.bool.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  form: PropTypes.instanceOf(Object).isRequired
};

export default AddNewPerson;
