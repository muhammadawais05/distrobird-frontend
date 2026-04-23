import PropTypes from "prop-types";

const stats = ({ data }) => {
  return (
    <>
      <div className="reports-wrapper free-form">
        <div className="report-block has-6">
          <div className="level-item has-text-centered">
            <div>
              <h3 className="data-head">{data.audiences_count}</h3>
              <p className="data-text">Audience</p>
              <p className="data-subtext">&nbsp;</p>
            </div>
          </div>
          <div className="level-item has-text-centered">
            <div>
              <h3 className="data-head">{data.dailed_audiences_count}</h3>
              <p className="data-text">Dialed</p>
              <p className="data-subtext">{data.dailed_audiences_percent}%</p>
            </div>
          </div>
          <div className="level-item has-text-centered">
            <div>
              <h3 className="data-head">{data.pending_audiences_count}</h3>
              <p className="data-text">Pending</p>
              <p className="data-subtext">{data.pending_audiences_percent}%</p>
            </div>
          </div>
          <div className="level-item has-text-centered">
            <div>
              <h3 className="data-head">{data.campaign_exclusions_count}</h3>
              <p className="data-text">Excluded</p>
              <p className="data-subtext">
                {data.campaign_exclusions_percent}%
              </p>
            </div>
          </div>
          <div className="level-item has-text-centered">
            <div>
              <h3 className="data-head">{data.answered_calls_percent}%</h3>
              <p className="data-text">Answered</p>
              <p className="data-subtext">&nbsp;</p>
            </div>
          </div>
          <div className="level-item has-text-centered">
            <div>
              <h3 className="data-head">{data.voicemail_calls_percent}%</h3>
              <p className="data-text">Voicemail</p>
              <p className="data-subtext">&nbsp;</p>
            </div>
          </div>
        </div>
        <div className="report-block has-6">
          <div className="level-item has-text-centered">
            <div>
              <h3 className="data-head">{data.average_talk_time}</h3>
              <p className="data-text">Avg. talk time</p>
              <p className="data-subtext">&nbsp;</p>
            </div>
          </div>

          <div className="level-item has-text-centered">
            <div>
              <h3 className="data-head">{data.average_attempts_per_contact}</h3>
              <p className="data-text">Avg. attempts per contact</p>
              <p className="data-subtext">&nbsp;</p>
            </div>
          </div>
          <div className="level-item has-text-centered">
            <div>
              <h3 className="data-head">{data.average_attempts_per_member}</h3>
              <p className="data-text">Avg. # calls per rep</p>
              <p className="data-subtext">&nbsp;</p>
            </div>
          </div>
          <div className="level-item has-text-centered">
            <div>
              <h3 className="data-head">{data.dnc_count}</h3>
              <p className="data-text">Added to DNC</p>
              <p className="data-subtext">&nbsp;</p>
            </div>
          </div>
          <div className="level-item has-text-centered">
            <div>
              <h3 className="data-head">{data.campaign_callbacks_counts}</h3>
              <p className="data-text">Campaign callbacks</p>
              <p className="data-subtext">&nbsp;</p>
            </div>
          </div>
          <div className="level-item has-text-centered">
            <div>
              <h3 className="data-head">
                {data.campaign_personal_callbacks_counts}
              </h3>
              <p className="data-text">Personal callbacks</p>
              <p className="data-subtext">&nbsp;</p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

stats.propTypes = {
  data: PropTypes.instanceOf(Object).isRequired
};

export default stats;
