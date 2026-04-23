import SendSms from "./sendSms";
import AddToDnc from "./addToDnc";
import SendEmail from "./sendEmail";
import CreateTask from "./createTask";
import SelectCampaign from "./selectCampaign";
import SelectSequence from "./selectSequence";

// NOTE: Keys here are mapped directly to data on the backend
const Components = {
  "Send SMS": SendSms,
  "Add to DNC": AddToDnc,
  "Send Email": SendEmail,
  "Create Task": CreateTask,
  "Add to Campaign": SelectCampaign,
  "Exit from Sequence": SelectSequence
};

const component = (auth, type, blobs, value, online, onChange, ruleData, mutateRule, resourceEvent) => {
  const Comp = Components[type];

  const data = {};
  if (["Send SMS", "Send Email"].includes(type)) {
    data.blobs = blobs;
    data.mutateRule = mutateRule;
  }

  return (
    <Comp
      {...data}
      auth={auth}
      value={value}
      online={online}
      onChange={onChange}
      ruleData={ruleData}
      resourceEvent={resourceEvent}
    />
  );
};

const getActionComponent = (auth, type, online, ruleData, blobs, mutateRule, resourceEvent) => {
  return ({ value, onChange }) =>
    component(auth, type, blobs, value, online, onChange, ruleData, mutateRule, resourceEvent);
};

export default getActionComponent;
