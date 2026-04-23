import PropTypes from "prop-types";
import { Field, FormSpy } from "react-final-form";
import { useState, useEffect } from "react";

import NewPerson from "../../people/newPerson";
import PersonCard from "../../people/personCard";
import PeopleSearch from "../../people/peopleSearch";
import SuspenseComponent from "../../../components/suspense";
import { getPersonDefaultInfo } from "../../../lib/resourceUtil/people";
import RecipientSkeleton from "../../../components/skeletons/billings/invoice/recipients";

const PEOPLE_SEARCH_PARAMS = { type: "for_person_search" };

const Customer = ({ auth, form, online, fetchingData, canCreatePerson }) => {
  const [addNewCustomer, setAddNewCustomer] = useState(false);

  const toggleAddNewCustomer = () => setAddNewCustomer(!addNewCustomer);

  useEffect(() => {
    if (addNewCustomer) setAddNewCustomer(canCreatePerson);
  }, [canCreatePerson, addNewCustomer]);

  const afterSave = (response) => {
    const person = Object.values(response.person)[0];
    const defaultChannels = person.attributes.default_channel_ids.map(
      (id) => response.channel[id]
    );
    const channelInfo = getPersonDefaultInfo(person, defaultChannels);
    const data = {
      person_id: person.id,
      name: channelInfo.name,
      initial: channelInfo.initial,
      imageUrl: channelInfo.imageUrl,
      colorCode: channelInfo.colorCode
    };
    if (channelInfo.email) {
      data.channel = channelInfo.email;
      data.value = channelInfo.email_id;
    } else if (channelInfo.phone_number) {
      data.channel = channelInfo.phone_number;
      data.value = channelInfo.phone_number_id;
    }
    form.change("person", data);
    toggleAddNewCustomer();
  };

  const renderPersonCard = (person) =>
    person ? (
      <PersonCard
        person={person}
        cancel={() => form.change("channel", undefined)}
      />
    ) : (
      ""
    );

  return (
    <>
      <div className="input-group">
        <label className="input-label">
          <div className="label-text">Customer</div>
        </label>
        <div className="input-sub-group slide-down">
          {addNewCustomer ? (
            <Field
              name="person"
              online={online}
              validate={(value) => (value ? undefined : " ")}
              render={() => (
                <NewPerson
                  auth={auth}
                  online={online}
                  afterSave={afterSave}
                  cancel={toggleAddNewCustomer}
                />
              )}
            />
          ) : (
            <>
              <Field
                searchable
                auth={auth}
                cacheOptions
                name="person"
                online={online}
                component={PeopleSearch}
                className="select-option"
                params={PEOPLE_SEARCH_PARAMS}
                onChange={(option) => {
                  form.change("person", {
                    name: option.name,
                    value: option.value,
                    channel: option.channel,
                    initial: option.initial,
                    imageUrl: option.imageUrl,
                    person_id: option.person_id,
                    colorCode: option.colorCode
                  });
                }}
                validate={(value) => (value ? undefined : " ")}
                placeholder="Search by name, email or phone Number"
              />
              {canCreatePerson && (
                <a
                  className="form-link addition"
                  onClick={toggleAddNewCustomer}
                >
                  + Add new customer
                </a>
              )}
            </>
          )}
        </div>
        <FormSpy subscription={{ values: true }}>
          {({ values: { person } }) => (
            <SuspenseComponent
              auth={auth}
              data={person}
              hasData={fetchingData}
              component={renderPersonCard}
              skeleton={() => <RecipientSkeleton />}
            />
          )}
        </FormSpy>
      </div>
    </>
  );
};

Customer.defaultProps = {
  fetchingData: false
};

Customer.propTypes = {
  fetchingData: PropTypes.bool,
  online: PropTypes.bool.isRequired,
  canCreatePerson: PropTypes.bool.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  form: PropTypes.instanceOf(Object).isRequired
};

export default Customer;
