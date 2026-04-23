import PropTypes from "prop-types";
import { useState, useMemo } from "react";

import useAppName from "../../hooks/useAppName";
import TabContentWrapper from "../../../containers/common/animations/tabContentWrapper";

const Tab1 = () => (
  <>
    <div className="features-tab-item">
      <h6 className="features-tab-heading">AI Agent</h6>
      <p>
        Automatically engage inbound callers via SMS to help them accomplish tasks like appointment booking, online
        orders, etc.
      </p>
    </div>
    <div className="features-tab-item">
      <h6 className="features-tab-heading">Local &amp; Toll-free numbers</h6>
      <p>
        Instantly provision toll-free or local numbers in the preferred country or area code where you have customers
      </p>
    </div>
    <div className="features-tab-item">
      <h6 className="features-tab-heading">International numbers</h6>
      <p>
        Provision international numbers and make it easy for your customers abroad to call your team at standard local
        rates
      </p>
    </div>
    <div className="features-tab-item">
      <h6 className="features-tab-heading">Conferencing</h6>
      <p>
        Collaborate on live calls with customers by bringing in up to 5 additional teammates to help resolve issues
        faster
      </p>
    </div>
    <div className="features-tab-item">
      <h6 className="features-tab-heading">Office hours</h6>
      <p>
        Create custom office hours for teams or individual teammates. This allows you to set exactly how incoming calls
        should be handled during and outside set hours
      </p>
    </div>
    <div className="features-tab-item">
      <h6 className="features-tab-heading">Voicemail</h6>
      <p>
        Create custom greetings for when a team or specific teammates are unavailable to receive calls. Inbound
        voicemails are automatically transcribed for your team
      </p>
    </div>
    <div className="features-tab-item">
      <h6 className="features-tab-heading">Routing Rules</h6>
      <p>
        Triage calls to the right teammate using round-robin distribution, workload-based routing, or simply ring the
        entire team simultaneously
      </p>
    </div>
    <div className="features-tab-item">
      <h6 className="features-tab-heading">Interactive Voice Response (IVR)</h6>
      <p>
        Configure an IVR menu to help direct inbound callers to the right team, teammate, or pre-recorded information
        they need
      </p>
    </div>
  </>
);
const Tab2 = () => (
  <>
    <div className="features-tab-item">
      <h6 className="features-tab-heading">Shared Inbox</h6>
      <p>
        Collaborate on call notes and transcripts in a shared inbox. Get a complete picture of the caller’s interaction
        with your team across email, SMS and voice
      </p>
    </div>
    <div className="features-tab-item">
      <h6 className="features-tab-heading">Comments &amp; Mentions</h6>
      <p>Add comments to calls and mention relevant teammates to help the caller resolve issues faster</p>
    </div>
    <div className="features-tab-item">
      <h6 className="features-tab-heading">Cold &amp; Warm Transfers</h6>
      <p>
        Give context to teammates before transferring a call, or simply reroute calls using our cold transfer feature
      </p>
    </div>
    <div className="features-tab-item">
      <h6 className="features-tab-heading">Automated Call Distribution (ACD)</h6>
      <p>
        Assign inbound calls to agents using routing rules like round-robin, fixed order, longest idle time, etc. You
        can also send incoming calls to other teams or teammates, pre-recorded messages or to external numbers
      </p>
    </div>
  </>
);
const Tab3 = () => (
  <>
    <div className="features-tab-item">
      <h6 className="features-tab-heading">Unlimited Concurrent Calls</h6>
      <p>Make or receive unlimited simultaneous calls using a single caller ID or phone number</p>
    </div>
    <div className="features-tab-item">
      <h6 className="features-tab-heading">Playbooks &amp; Scripts</h6>
      <p>
        Use playbooks to guide the conversations your reps are having with customers or leads. Create custom scripts and
        forms that each rep must complete before logging a call
      </p>
    </div>
    <div className="features-tab-item">
      <h6 className="features-tab-heading">Teams</h6>
      <p>
        Create and assign phone numbers as many teams as necessary based on function or attributes like language,
        location, work hours, skillset, etc.
      </p>
    </div>
    <div className="features-tab-item">
      <h6 className="features-tab-heading">Conferencing</h6>
      <p>
        Collaborate on live calls with customers by bringing in up to 5 additional teammates to help resolve issues
        faster
      </p>
    </div>
    <div className="features-tab-item">
      <h6 className="features-tab-heading">Office Hours</h6>
      <p>
        Set office hours for your entire organization or at a team level. Manage how inbound calls should be handled
        during and outside office hours for each team or rep
      </p>
    </div>
    <div className="features-tab-item">
      <h6 className="features-tab-heading">Call Queues</h6>
      <p>
        Allow inbound callers to stay in a queue until a teammate is available to take their call. Set a maximum queue
        size and route other inbound calls to a fallback configuration
      </p>
    </div>
    <div className="features-tab-item">
      <h6 className="features-tab-heading">Queue Callbacks</h6>
      <p>Give inbound callers the flexibility to request callbacks while retaining their position in the queue</p>
    </div>
    <div className="features-tab-item">
      <h6 className="features-tab-heading">Call Recording</h6>
      <p>
        Use call recordings to provide feedback and training to reps and teammates. You can automate call recording
        announcement to inbound callers to comply with local regulations
      </p>
    </div>
    <div className="features-tab-item">
      <h6 className="features-tab-heading">Call &amp; Voicemail Transcription</h6>
      <p>
        Enable transcription for all inbound and outbound calls to your team, including voicemail messages so you don’t
        have to spend time listening to them
      </p>
    </div>
    <div className="features-tab-item">
      <h6 className="features-tab-heading">Dynamic Caller IDs</h6>
      <p>
        Automatically match the country and area code being dialed to give your team local presence across the globe
      </p>
    </div>
    <div className="features-tab-item">
      <h6 className="features-tab-heading">SLA</h6>
      <p>
        Track the health of your call center by setting service level thresholds for your team. Admins on your team will
        get alerted when your reps fall below the service level thresholds
      </p>
    </div>
    <div className="features-tab-item">
      <h6 className="features-tab-heading">Real-time Modifications</h6>
      <p>
        Modify your call configuration in real-time to help your team stay nimble. Quickly add more reps to a team with
        a large queue or update the routing options without missing a beat
      </p>
    </div>
    <div className="features-tab-item">
      <h6 className="features-tab-heading">Call Deflection</h6>
      <p>
        Want to reduce your inbound call volume by 20%? Deflect low-priority calls by giving customers the option to get
        help via other channels like SMS, chat or email
      </p>
    </div>
    <div className="features-tab-item">
      <h6 className="features-tab-heading">CSAT Surveys</h6>
      <p>
        Instantly collect feedback at the end of every call using automated SMS surveys. Help your reps improve based on
        direct feedback from customers
      </p>
    </div>
    <div className="features-tab-item">
      <h6 className="features-tab-heading">Team Status</h6>
      <p>
        Use status indicators to know when teammates are ready to take calls, on an on-going call, or away from their
        desks. Create custom offline statuses to match your internal processes
      </p>
    </div>
    <div className="features-tab-item">
      <h6 className="features-tab-heading">Call Purpose &amp; Disposition Codes</h6>
      <p>
        Use custom or pre-built call purposes and disposition codes to categorize your team’s conversations with
        customers and prospects
      </p>
    </div>
  </>
);
const Tab4 = () => (
  <>
    <div className="features-tab-item">
      <h6 className="features-tab-heading">Rules</h6>
      <p>
        Use custom rules to automate actions based on call disposition codes. For example, send a text message when an
        inbound call is missed by your team, or when your outbound calls go unanswered
      </p>
    </div>
    <div className="features-tab-item">
      <h6 className="features-tab-heading">After Call Work (ACW)</h6>
      <p>Give your teammates ample time to log a completed call before queueing up the next one</p>
    </div>
    <div className="features-tab-item">
      <h6 className="features-tab-heading">Call Campaigns</h6>
      <p>
        Create call campaigns from an uploaded list, or automatically funnel leads from your web forms and integrations
        into call campaigns. Use the Power Dialer to get through your call list in rapid succession
      </p>
    </div>
    <div className="features-tab-item">
      <h6 className="features-tab-heading">Automated Tagging</h6>
      <p>Calls are automatically tagged to help your team filter through issues and follow-up with confidence</p>
    </div>
  </>
);
const Tab5 = (appName) => {
  return (
    <>
      <div className="features-tab-item">
        <h6 className="features-tab-heading">Live dashboard</h6>
        <p>
          View your call center metrics in real-time. Manage queues and team availability to make sure customers are not
          kept waiting
        </p>
      </div>
      <div className="features-tab-item">
        <h6 className="features-tab-heading">Team &amp; Agent Level Reports</h6>
        <p>
          See how each team or teammate is performing. Our built-in leaderboard shows each rep how they stack up against
          their peers to help them level-up
        </p>
      </div>
      <div className="features-tab-item">
        <h6 className="features-tab-heading">Data-driven Decision Making</h6>
        <p>
          Get reports on the best time of the day to make outbound calls, or the busiest days of the week for inbound
          callers, all without lifting a finger
        </p>
      </div>
      <div className="features-tab-item">
        <h6 className="features-tab-heading">Data Security &amp; Backup</h6>
        <p>
          Keeping your customer data secure is top priority for everyone at
          {`${appName}`}. We’ve implemented bank-level encryption to ensure your calls, messaging, and every personal
          information collected from customers is kept safe
        </p>
      </div>
    </>
  );
};

const CallFeatures = ({ bgColor }) => {
  const appName = useAppName();

  const tabs = useMemo(
    () => [
      {
        title: "Voice Features",
        content: Tab1()
      },
      {
        title: "Collaboration",
        content: Tab2()
      },
      {
        title: "Contact Center Features",
        content: Tab3()
      },
      {
        title: "Productivity",
        content: Tab4()
      },
      {
        title: "Security & Analytics",
        content: Tab5(appName)
      }
    ],
    [appName]
  );

  const [currentTab, setCurrentTab] = useState(2);
  const setTab = (index) => setCurrentTab(index);

  return (
    <section className={`section-wrapper features-section ${bgColor}`}>
      <div className="features-section-tab">
        <div className="tabs is-centered">
          <ul>
            {tabs.map((tab, index) => (
              <li key={tab.title} onClick={() => setTab(index)} className={index === currentTab ? "is-active" : ""}>
                <a>{tab.title}</a>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <section className="content-wrapper">
        {tabs.map((tab, index) => (
          <TabContentWrapper key={tab.title} active={currentTab === index} wrapperClassName="features-tab-content">
            {tab.content}
          </TabContentWrapper>
        ))}
      </section>
    </section>
  );
};

CallFeatures.defaultProps = { bgColor: "lite-blue-bg" };

CallFeatures.propTypes = {
  bgColor: PropTypes.string
};

export default CallFeatures;
