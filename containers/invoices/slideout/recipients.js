import PropTypes from "prop-types";
import { FormSpy, Field } from "react-final-form";
import { useState, useEffect } from "react";
import { FieldArray } from "react-final-form-arrays";

import NewPerson from "../../people/newPerson";
import PersonCard from "../../people/personCard";
import PeopleSearch from "../../people/peopleSearch";
import SuspenseComponent from "../../../components/suspense";
import { getPersonDefaultInfo } from "../../../lib/resourceUtil/people";
import RecipientSkeleton from "../../../components/skeletons/billings/invoice/recipients";

const PEOPLE_SEARCH_PARAMS = { type: "for_person_search" };

const Recipients = ({ auth, online, fetchingData, canCreatePerson }) => {
  const [addNewRecipient, setAddNewRecipient] = useState(false);

  const toggleAddNewRecipient = () => setAddNewRecipient(!addNewRecipient);

  useEffect(() => {
    if (addNewRecipient) setAddNewRecipient(canCreatePerson);
  }, [canCreatePerson, addNewRecipient]);

  const renderRecipients = (fields) => {
    return fields.map((field, idx) => {
      const value = fields.value[idx];
      return (
        <PersonCard
          key={field}
          person={value}
          cancel={() => fields.remove(idx)}
        />
      );
    });
  };

  return (
    <FormSpy subscription={{ values: true }}>
      {({ values: { recipients } }) => (
        <div className="input-group">
          <label className="input-label">
            <div className="label-text">Add more recipients</div>
          </label>
          <FieldArray name="recipients">
            {({ fields }) => (
              <>
                {addNewRecipient ? (
                  <NewPerson
                    online={online}
                    cancel={toggleAddNewRecipient}
                    afterSave={(response) => {
                      const person = Object.values(response.person)[0];
                      const defaultChannels = person.attributes.default_channel_ids.map(
                        (id) => response.channel[id]
                      );
                      const channelInfo = getPersonDefaultInfo(
                        person,
                        defaultChannels
                      );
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
                      fields.push(data);
                      toggleAddNewRecipient();
                    }}
                  />
                ) : (
                  <>
                    <Field
                      searchable
                      auth={auth}
                      cacheOptions
                      online={online}
                      name="recipients"
                      component={PeopleSearch}
                      className="select-option"
                      params={PEOPLE_SEARCH_PARAMS}
                      onChange={(option) => {
                        const added = (recipients || []).some(
                          (recipient) => recipient.value === option.value
                        );
                        if (added) return;
                        fields.push({
                          name: option.name,
                          value: option.value,
                          channel: option.channel,
                          initial: option.initial,
                          imageUrl: option.imageUrl,
                          person_id: option.person_id,
                          colorCode: option.colorCode
                        });
                      }}
                      placeholder="Search by name, email or phone Number"
                    />
                    {canCreatePerson && (
                      <a
                        className="form-link addition"
                        onClick={toggleAddNewRecipient}
                      >
                        + Add new recipient
                      </a>
                    )}
                  </>
                )}
                <SuspenseComponent
                  auth={auth}
                  hasData={fetchingData}
                  component={renderRecipients}
                  skeleton={() => <RecipientSkeleton />}
                  data={fetchingData ? undefined : fields}
                />
              </>
            )}
          </FieldArray>
        </div>
      )}
    </FormSpy>
  );
};

Recipients.defaultProps = {
  fetchingData: false
};

Recipients.propTypes = {
  fetchingData: PropTypes.bool,
  online: PropTypes.bool.isRequired,
  canCreatePerson: PropTypes.bool.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired
};

export default Recipients;
