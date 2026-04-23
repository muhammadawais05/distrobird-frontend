import { toUnix } from "./dateUtil";

export const sortByLastContactEventAtAsc = (a, b) => {
  const previous = toUnix(a.attributes.last_contact_event_at);
  const next = toUnix(b.attributes.last_contact_event_at);
  return previous === next ? parseInt(a.id, 10) - parseInt(b.id, 10) : previous - next;
};

export const sortByLastContactEventAtDesc = (a, b) => {
  const previous = toUnix(a.attributes.last_contact_event_at);
  const next = toUnix(b.attributes.last_contact_event_at);
  return previous === next ? parseInt(a.id, 10) - parseInt(b.id, 10) : next - previous;
};

export const sortByEventAtAsc = (a, b) => {
  const previous = toUnix(a.attributes.event_at);
  const next = toUnix(b.attributes.event_at);
  return previous === next ? parseInt(a.id, 10) - parseInt(b.id, 10) : previous - next;
};

export const sortByEventAtDesc = (a, b) => {
  const previous = toUnix(a.attributes.event_at);
  const next = toUnix(b.attributes.event_at);
  return previous === next ? parseInt(a.id, 10) - parseInt(b.id, 10) : next - previous;
};

export const sortByEmailPreviousEmailsCountAsc = (a, b) =>
  a.attributes.previous_emails_count - b.attributes.previous_emails_count;

export const sortByCampaignOrder = (a, b) => a.attributes.campaign_order - b.attributes.campaign_order;

export const sortByTaskDueDateTime = (a, b) => toUnix(a.attributes.due_date_time) - toUnix(b.attributes.due_date_time);
