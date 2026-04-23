import { serialize as objectToFormData } from "object-to-formdata";

import Image from "../../components/image";
import { addNbspToTip, squish } from "../object";
import { countriesObject } from "../../config/countries";

export const parseResponse = (data) => {
  if (!data) return undefined;

  const draft = {
    organization: null,
    support_email: null,
    support_phone_number: null
  };

  if (data.organization) {
    const organization = Object.values(data.organization)[0];
    const {
      attributes: { support_phone_number_id, support_email_id }
    } = organization;
    if (data.number) {
      draft.support_phone_number = data.number[support_phone_number_id];
    }
    if (data.email_inbox) {
      draft.support_email = data.email_inbox[support_email_id];
    }
    draft.organization = organization;
  }

  if (data.support_phone_number) {
    draft.support_phone_number = Object.values(data.support_phone_number)[0];
  }

  if (data.status) {
    draft.organizationStatuses = data.status;
  }

  return draft;
};

export const teamMemberObject = {
  Reps: { label: "Reps", value: "Reps" },
  Agents: { label: "Agents", value: "Agents" },
  "Team Members": { label: "Team Members", value: "Team Members" },
  Volunteers: { label: "Volunteers", value: "Volunteers" },
  Custom: { label: "Custom", value: "Custom" }
};

export const teamMemberOptions = Object.values(teamMemberObject);

export const contactObject = {
  People: { label: "People", value: "People" },
  Contacts: { label: "Contacts", value: "Contacts" },
  Customers: { label: "Customers", value: "Customers" },
  Custom: { label: "Custom", value: "Custom" }
};
export const contactOptions = Object.values(contactObject);

export const validateVocabulary = (value) => {
  const re = /^[a-zA-Z0-9 ]*$/;
  return value.match(re);
};

export const orgVocab = (auth) => auth.organization?.attributes?.vocabulary || {};

export const getVocabPathName = (auth, type) => {
  let pathName = orgVocab(auth)[type];

  if (pathName) {
    // The evaluation order matters
    pathName = squish(pathName)
      .toLowerCase()
      .replace(/[^0-9a-z ]/g, "")
      .replace(/\s/g, "-");
  } else if (type === "contacts") {
    pathName = "people";
  }
  return pathName;
};

export const getOrganizationAvatar = (auth) => {
  const picture = auth.organization.attributes.org_logo_thumbnail;
  return (
    <a className="org-switcher qtip tip-right" data-tip={addNbspToTip(auth.organization.attributes.name)}>
      {picture ? (
        <Image src={picture} alt="user avatar" className="user-avatar" />
      ) : (
        <span className="org-initial" style={{ backgroundColor: auth.organization.attributes.color_code }}>
          {auth.organization.attributes.name.charAt(0).toUpperCase()}
        </span>
      )}
    </a>
  );
};

export const getFinalValues = (values) =>
  objectToFormData({
    organization: {
      name: values.name || "",
      city: values.city || "",
      state: values.state || "",
      address: values.address || "",
      website: values.website || "",
      country: values.country.value,
      support_email_id: values.support_email_id?.value || null,
      org_logo: values.logo[0] ? values.logo[0].file : undefined,
      support_phone_number_id: values.support_phone_number_id?.value || null
    }
  });

export const getInitialValues = (organization, supportEmail, supportPhoneNumber) => {
  const { attributes } = organization;

  return {
    logo: [],
    name: attributes.name,
    city: attributes.city,
    state: attributes.state,
    website: attributes.website,
    address: attributes.address,
    country: countriesObject[attributes.country],
    support_email_id: supportEmail
      ? {
          value: supportEmail.attributes.id,
          label: supportEmail.attributes.source
        }
      : undefined,
    support_phone_number_id: supportPhoneNumber
      ? {
          label: supportPhoneNumber.attributes.friendly_name || supportPhoneNumber.attributes.source,
          value: supportPhoneNumber.attributes.id
        }
      : undefined
  };
};
