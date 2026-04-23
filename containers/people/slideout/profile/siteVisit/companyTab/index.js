import PropTypes from "prop-types";

import Info from "../info";

const infoKeys = ["Name", "Description", "Timezone", "Location"];
const infoValues = (data) => [data.name, data.description, data.time_zone, data.location];

const CompanyTab = ({ data }) => {
  const { attributes = {} } = data.clearbit_data ? Object.values(data.clearbit_data)[0] : {};
  const { ip_data = {} } = attributes;

  return (
    <div className="site-visitor-company tab-content-wrapper is-opened">
      <Info
        tabName="company"
        infoKeys={infoKeys}
        latitude={ip_data.latitude}
        longitude={ip_data.longitude}
        infoValues={infoValues(ip_data)}
      />

      {ip_data.name && (
        <>
          <hr className="user-info-divider" />

          <div className="user-info-block">
            <div className="user-info-head">
              <b>Legal name</b>
            </div>
            <p className="user-info">{ip_data.legal_name}</p>
          </div>
          <div className="user-info-block">
            <div className="user-info-head">
              <b>Ticker</b>
            </div>
            <p className="user-info">{ip_data.ticker}</p>
          </div>
          <div className="user-info-block">
            <div className="user-info-head">
              <b>IP address</b>
            </div>
            <p className="user-info">{ip_data.ip_address}</p>
          </div>
          <div className="user-info-block">
            <div className="user-info-head">
              <b>Founded year</b>
            </div>
            <p className="user-info">{ip_data.founded_year}</p>
          </div>
          <div className="user-info-block">
            <div className="user-info-head">
              <b>Type</b>
            </div>
            <p className="user-info">{ip_data.type}</p>
          </div>
          <div className="user-info-block">
            <div className="user-info-head">
              <b>Est. annual revenue</b>
            </div>
            <p className="user-info">{ip_data.estimated_annual_revenue}</p>
          </div>
          <div className="user-info-block">
            <div className="user-info-head">
              <b>Industry</b>
            </div>
            <p className="user-info">{ip_data.industry}</p>
          </div>
          <div className="user-info-block">
            <div className="user-info-head">
              <b>Sector</b>
            </div>
            <p className="user-info">{ip_data.sector}</p>
          </div>
          <div className="user-info-block">
            <div className="user-info-head">
              <b>SIC code</b>
            </div>
            <p className="user-info">{ip_data.sic_code}</p>
          </div>
          <div className="user-info-block is-marginless">
            <div className="user-info-head">
              <b>NAICS code</b>
            </div>
            <p className="user-info">{ip_data.naics_code}</p>
          </div>

          <hr className="user-info-divider" />

          <div className="user-info-block">
            <div className="user-info-head">
              <b>Alexa US rank</b>
            </div>
            <p className="user-info">{ip_data.alexa_us_rank}</p>
          </div>
          <div className="user-info-block">
            <div className="user-info-head">
              <b>Alexa global rank</b>
            </div>
            <p className="user-info">{ip_data.alexa_global_rank}</p>
          </div>
          <div className="user-info-block">
            <div className="user-info-head">
              <b>Type</b>
            </div>
            <p className="user-info">{ip_data.type}</p>
          </div>
          <div className="user-info-block">
            <div className="user-info-head">
              <b>Crunchbase</b>
            </div>
            <p className="user-info">
              <a href="">{ip_data.crunchbase ? `crunchbase.com/org/${ip_data.crunchbase}` : ""}</a>
            </p>
          </div>
          <div className="user-info-block">
            <div className="user-info-head">
              <b>Twitter</b>
            </div>
            <p className="user-info">
              <a href="">{ip_data.twitter ? `twitter.com/${ip_data.twitter}` : ""}</a>
            </p>
          </div>
          <div className="user-info-block">
            <div className="user-info-head">
              <b>Facebook</b>
            </div>
            <p className="user-info">
              <a href="">{ip_data.facebook ? `facebook.com/${ip_data.facebook}` : ""}</a>
            </p>
          </div>
          <div className="user-info-block is-marginless">
            <div className="user-info-head">
              <b>Linkedin</b>
            </div>
            <p className="user-info">
              <a href="">{ip_data.linkedin ? `linkedin.com/company/${ip_data.linkedin}` : ""}</a>
            </p>
          </div>

          <hr className="user-info-divider" />

          <div className="user-info-block is-left is-marginless">
            <div className="user-info-head">
              <b>Tags</b>
            </div>

            <div className="call-purpose-tag-wrapper">
              {(ip_data.tags || []).map((tag) => (
                <div key={tag} className="call-purpose-tag">
                  {tag}
                </div>
              ))}
            </div>
          </div>

          <hr className="user-info-divider" />

          <div className="user-info-block is-left is-marginless">
            <div className="user-info-head">
              <b>Technologies</b>
            </div>

            <div className="call-purpose-tag-wrapper">
              {(ip_data.tech || []).map((technology) => (
                <div key={technology} className="call-purpose-tag">
                  {technology}
                </div>
              ))}
            </div>
          </div>

          <hr className="user-info-divider" />

          <div className="user-info-block is-left ">
            <div className="user-info-head">
              <b>Technology categories</b>
            </div>

            <div className="call-purpose-tag-wrapper">
              {(ip_data.tech_categories || []).map((tech_category) => (
                <div key={tech_category} className="call-purpose-tag">
                  {tech_category}
                </div>
              ))}
            </div>
          </div>
        </>
      )}
    </div>
  );
};

CompanyTab.propTypes = {
  data: PropTypes.instanceOf(Object).isRequired
};

export default CompanyTab;
