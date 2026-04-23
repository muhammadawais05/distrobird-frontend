import Skeleton from "react-loading-skeleton";

import useAppName from "../../../components/hooks/useAppName";
import ComingSoon from "../../../containers/common/messagingChannel/emailInbox/slideout/comingSoon";

const Slideout = () => {
  const appName = useAppName();

  return (
    <section className="form-body">
      <div className="input-group">
        <label className="input-label" htmlFor="campaign-timezone">
          <span className="label-text">Name</span>
        </label>
        <Skeleton width={400} height={28} className="input-text" />
        <p className="input-info">All outgoing emails from this mailbox will have this name appended to it</p>
      </div>
      <hr className="settings-divider" />
      <div className="input-group">
        <label className="input-label" htmlFor="campaign-timezone">
          <span className="label-text">CRM email to bcc</span>
        </label>
        <Skeleton width={400} height={28} className="input-text" />
        <p className="input-info">All outgoing emails from this mailbox will also bcc this CRM email address</p>
      </div>
      <div className="input-group">
        <label className="input-label" htmlFor="campaign-timezone">
          <span className="label-text">CC all emails from this inbox to</span>
        </label>
        <Skeleton width={400} height={28} className="input-text" />
      </div>
      <hr className="settings-divider" />
      <div className="input-group">
        <label className="input-label has-sub" htmlFor="max-calls-number">
          <div className="label-text">Daily send limit</div>
        </label>
        <p className="input-info-text">
          The maximum number of emails that {`${appName}`} will send from this inbox per day
        </p>
        <div className="radio-button-group y-axis">
          <div className="radio-button-wrapper">
            <Skeleton width={20} height={20} circle className="radio-button" />
            <Skeleton width={90} height={20} />
          </div>
        </div>

        <div className="radio-button-group y-axis">
          <div className="radio-button-wrapper">
            <Skeleton width={20} height={20} circle className="radio-button" />
            <Skeleton width={90} height={20} />
          </div>
        </div>
      </div>
      <hr className="settings-divider" />

      <div className="input-group">
        <label className="input-label" htmlFor="last-phone-number-toggle">
          <div className="toggle-block is-marginless">
            <div className="toggle" />
            <label htmlFor="last-phone-number-toggle" className="toggle-text">
              &nbsp;
              <span className="">
                <b>Track email opens</b>
              </span>
            </label>
          </div>
        </label>
        <div className="input-desc-text offset">
          <p className="slideout-nested-text">&nbsp;Get notified when a recipient opens or reads your email</p>
        </div>
      </div>
      <div className="input-group">
        <label className="input-label" htmlFor="last-phone-number-toggle">
          <div className="toggle-block is-marginless">
            <div className="toggle" />
            <label htmlFor="last-phone-number-toggle" className="toggle-text">
              &nbsp;
              <span className="">
                <b>Track when links in your email has been clicked</b>
              </span>
            </label>
          </div>
        </label>
        <div className="input-desc-text offset">
          <div className="slideout-nested-text">Get notified when a recipient clicks a link in your email</div>
        </div>
        <p className="filters-section has-text">
          Link tracking increases the likelihood that your emails will end up in spam. We don’t recommend enabling this
          feature
        </p>
      </div>
      <hr className="settings-divider" />

      <div className="input-group">
        <label className="input-label" htmlFor="">
          <div className="label-text">Routing options</div>
        </label>
        <div className="input-group">
          <div className="radio-button-group y-axis">
            <div className="radio-button-wrapper">
              <Skeleton width={20} height={20} circle className="radio-button" />
              <Skeleton width={90} height={20} />
            </div>

            <div className="radio-button-wrapper">
              <Skeleton width={20} height={20} circle className="radio-button" />
              <Skeleton width={90} height={20} />
            </div>

            <div className="radio-button-wrapper">
              <Skeleton width={20} height={20} circle className="radio-button" />
              <Skeleton width={90} height={20} />
            </div>

            <div className="radio-button-wrapper">
              <Skeleton width={20} height={20} circle className="radio-button" />
              <Skeleton width={90} height={20} />
            </div>
          </div>
        </div>
      </div>

      <hr className="settings-divider" />

      <ComingSoon />
      <hr className="settings-divider" />

      <div className="input-group">
        <label className="input-label" htmlFor="DNC-toggle">
          <span className="">
            <b>Do not contact domains</b>
          </span>
        </label>
        <div className="">
          <Skeleton width={140} height={35} className="button is-rounded" />
        </div>
      </div>
    </section>
  );
};

export default Slideout;
