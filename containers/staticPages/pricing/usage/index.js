import PropTypes from "prop-types";
import { useState, useCallback } from "react";

import Voice from "./voice";
import Numbers from "./numbers";
import Messaging from "./messaging";
import SelectInput from "../../../../components/inputs/selectInput/selectInput";
import { telnyxCallCountries, telnyxCallCountriesObj } from "../../../../config/countries";

const TABS = {
  numbers: { label: "Phone numbers", component: Numbers },
  messaging: { label: "Messaging", component: Messaging },
  voice: { label: "Voice", component: Voice }
};

const Usage = ({ auth, online }) => {
  const [currentTab, setCurrentTab] = useState("numbers");
  const [country, setCountry] = useState(telnyxCallCountriesObj.US.value);

  const onCountryChange = useCallback(({ value }) => {
    setCountry(value);
  }, []);

  const Component = TABS[currentTab].component;

  return (
    <section className="usage-fee-section section-wrapper">
      <section className="content-wrapper">
        <h5 className="section-header">Usage fees</h5>
        <section className="usage-fee-wrapper darkmode">
          <div className="usage-fee-wrapper-inner">
            <header className="usage-fee-header">
              <section className="usage-fee-options input-group">
                <SelectInput
                  darkMode
                  searchable
                  onChange={onCountryChange}
                  options={telnyxCallCountries}
                  className="select-option for-country"
                  value={telnyxCallCountriesObj[country]}
                />
              </section>
              <div className="tabs">
                <ul>
                  {Object.keys(TABS).map((tab) => (
                    <li key={tab} className={tab === currentTab ? "is-active" : ""} onClick={() => setCurrentTab(tab)}>
                      <a>{TABS[tab].label}</a>
                    </li>
                  ))}
                </ul>
              </div>
            </header>
            <Component auth={auth} online={online} country={country} />
          </div>
        </section>
      </section>
    </section>
  );
};

Usage.propTypes = {
  online: PropTypes.bool.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired
};

export default Usage;
