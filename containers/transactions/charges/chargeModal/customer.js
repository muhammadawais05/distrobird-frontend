import PropTypes from "prop-types";
import { Field } from "react-final-form";
import { useState, useEffect } from "react";

import NewPerson from "../../../people/newPerson";
import PersonCard from "../../../people/personCard";
import PeopleSearch from "../../../people/peopleSearch";
import { getPersonDefaultInfo } from "../../../../lib/resourceUtil/people";

const PEOPLE_SEARCH_PARAMS = { type: "for_person_search_with_cards" };

const Customer = ({ auth, form, online, values, canCreate }) => {
  const [addNewCustomer, setAddNewCustomer] = useState(false);

  const toggleAddNewCustomer = () => setAddNewCustomer(!addNewCustomer);

  useEffect(() => {
    if (addNewCustomer) setAddNewCustomer(canCreate);
  }, [canCreate, addNewCustomer]);

  const afterSave = (response) => {
    const person = Object.values(response.person)[0];
    const defaultChannels = person.attributes.default_channel_ids.map(
      (id) => response.channel[id]
    );
    const channelInfo = getPersonDefaultInfo(person, defaultChannels);
    const data = {
      person_id: person.id,
      name: channelInfo.name
    };
    if (channelInfo.email) {
      data.value = channelInfo.email_id;
      data.channel = channelInfo.email;
    } else if (channelInfo.phone_number) {
      data.value = channelInfo.phone_number_id;
      data.channel = channelInfo.phone_number;
    }
    form.change("card", undefined);
    form.change("channel", data);
    toggleAddNewCustomer();
  };

  return (
    <>
      <div className="input-group">
        <label className="input-label">
          <div className="label-text">Customer Detail</div>
        </label>
        {addNewCustomer ? (
          <Field
            name="channel"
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
              name="channel"
              online={online}
              component={PeopleSearch}
              className="select-option"
              params={PEOPLE_SEARCH_PARAMS}
              validate={(value) => (value ? undefined : " ")}
              placeholder="Search by name, email or phone Number"
              onChange={(option) => {
                form.change("channel", option);
                form.change("card", option.cards ? option.cards[0] : undefined);
              }}
            />
            {canCreate && (
              <a className="form-link addition" onClick={toggleAddNewCustomer}>
                + Add new customer
              </a>
            )}
          </>
        )}
        {values.channel ? (
          <PersonCard
            person={values.channel}
            cancel={() => {
              form.change("card", undefined);
              form.change("channel", undefined);
            }}
          />
        ) : (
          ""
        )}
      </div>
    </>
  );
};

Customer.propTypes = {
  online: PropTypes.bool.isRequired,
  canCreate: PropTypes.bool.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  form: PropTypes.instanceOf(Object).isRequired,
  values: PropTypes.instanceOf(Object).isRequired
};

export default Customer;
