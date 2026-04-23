import { formatFloat } from "../object";
import { countriesObject } from "../../config/countries";

export const partnerTypeOptionsObject = {
  agency: { value: "agency", label: "Agency" },
  reseller: { value: "reseller", label: "Reseller" },
  consultant: { value: "consultant", label: "Consultant" },
  white_label: { value: "white_label", label: "White label" }
};

export const partnerTypeOptions = Object.values(partnerTypeOptionsObject);

export const subscriptionIntervalsObject = {
  monthly: { value: "monthly", label: "Monthly" },
  quarterly: { value: "quarterly", label: "Quarterly" },
  yearly: { value: "yearly", label: "Yearly" }
};

export const subscriptionIntervals = Object.values(subscriptionIntervalsObject);

export const teamSizeObject = {
  solo: { value: "solo", label: "Solo" },
  "2-10": { value: "2-10", label: "2-10" },
  "11-50": { value: "11-50", label: "11-50" },
  "51-200": { value: "51-200", label: "51-200" },
  "201-500": { value: "201-500", label: "201-500" },
  500: { value: "500", label: "500+" }
};

export const teamSizeOptions = Object.values(teamSizeObject);

export const clientSizeObject = {
  none: { value: "none", label: "None" },
  "2-10": { value: "2-10", label: "2-10" },
  "11-50": { value: "11-50", label: "11-50" },
  "51-200": { value: "51-200", label: "51-200" },
  "201-500": { value: "201-500", label: "201-500" },
  500: { value: "500", label: "500+" }
};

export const clientSizeOptions = Object.values(clientSizeObject);

export const partnerIntegrationOptions = [
  { value: "yes", label: "Yes" },
  { value: "no", label: "No" }
];

export const partnerExpertise = [
  { value: "saaS", label: "SaaS" },
  { value: "retail", label: "Retail" },
  { value: "banking", label: "Banking" },
  { value: "finance", label: "Finance" },
  { value: "telecom", label: "Telecom" },
  { value: "e_commerce", label: "E-commerce" },
  { value: "other", label: "Other" }
];

const defaultValues = {
  approved: false,
  team_size: teamSizeObject.solo,
  has_integration_interest: false,
  number_of_clients: clientSizeObject.none,
  subscription_interval: subscriptionIntervals[0]
};

export const partnerInitialValues = (partner) => {
  if (!partner) return defaultValues;

  const { attributes } = partner;
  const initialValues = {
    name: attributes.name,
    city: attributes.city,
    state: attributes.state,
    title: attributes.title,
    email: attributes.email,
    domain: attributes.domain,
    website: attributes.website,
    app_url: attributes.app_url,
    api_url: attributes.api_url,
    approved: attributes.approved,
    industry: attributes.industry,
    full_name: attributes.full_name,
    phone_number: attributes.phone_number,
    metered_products_discount: formatFloat(
      attributes.metered_products_discount
    ),
    primary_color: attributes.primary_color,
    btn_text_color: attributes.btn_text_color,
    hover_bg_color: attributes.hover_bg_color,
    country: countriesObject[attributes.country],
    subscription_products_discount: formatFloat(
      attributes.subscription_products_discount
    ),
    hover_text_color: attributes.hover_text_color,
    team_size: teamSizeObject[attributes.team_size],
    markup_commission: formatFloat(attributes.markup_commission),
    has_integration_interest: attributes.has_integration_interest,
    number_of_clients: clientSizeObject[attributes.number_of_clients],
    partner_type: partnerTypeOptionsObject[attributes.partner_type],
    subscription_amount: formatFloat(attributes.subscription_amount / 100) || ""
  };

  return initialValues;
};

export const whiteLabelSubscriptionInitialValues = (data = {}) => {
  const platformSubscription = Object.values(
    data.platform_subscription || {}
  )[0];
  if (platformSubscription) {
    const card = data.card[platformSubscription.attributes.card_id];
    const plan =
      data.platform_plan[
        platformSubscription.attributes.active_platform_plan_id
      ];
    return {
      card: {
        value: card.id,
        label: `xxxx xxxx xxxx ${card.attributes.last_four}`
      },
      amount: plan.attributes.amount / 100,
      interval:
        plan.attributes.interval_count !== 1
          ? subscriptionIntervalsObject.quarterly
          : subscriptionIntervalsObject[`${plan.attributes.interval}ly`]
    };
  } else {
    return {
      interval: subscriptionIntervals[0]
    };
  }
};
