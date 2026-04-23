import PropTypes from "prop-types";
import { useCallback } from "react";

import { formatTableDateTime } from "../../../../../lib/dateUtil";
import SuspenseComponent from "../../../../../components/suspense";
import AttributesSkeleton from "../../../../../components/skeletons/people/attributes";

const ENRICHED_CLEARBIT_DATA = [
  ["email", "Enriched from"],
  ["employer", "Employer"],
  ["title", "Title"],
  ["website", "Website"],
  ["city", "City"],
  ["state", "State"],
  ["country", "Country"],
  ["linkedin", "Linkedin"],
  ["github", "GitHub"],
  ["indexed_at", "Indexed at"]
];

const ENRICHED_EVERYONE_API_DATA = [
  ["phone_number", "Enriched from"],
  ["name", "Name"],
  ["address", "Address"],
  ["carrier", "Carrier"],
  ["location", "Location"],
  ["linetype", "Linetype"],
  ["line_provider", "Line provider"]
];

const Component = ({ auth, clearbitData, enrichingEmail, enrichingPhone, everyoneApiData }) => {
  const getDateFormat = useCallback((value) => (value ? formatTableDateTime(value, "MMM D, YYYY | hh:mma") : ""), []);

  const getRow = useCallback(
    (key, value, className) => (
      <div className={`user-info-block ${className}`} key={key}>
        <div className="user-info-head">{key}</div>
        <div className="user-info">{value}</div>
      </div>
    ),
    []
  );

  const renderClearbitData = useCallback(
    (data) => {
      const emailData = data?.attributes?.email_data || {};
      const keys = Object.keys(emailData);
      if (keys.length) {
        let value = "";
        return ENRICHED_CLEARBIT_DATA.map((item, index) => {
          value = emailData[item[0]];

          if (item[0] === "indexed_at") value = getDateFormat(value);

          return getRow(item[1], value, index + 1 === keys.length ? "is-marginless" : "");
        });
      }
      return "No Enrichment data";
    },
    [getDateFormat, getRow]
  );

  const renderEveryoneApiData = useCallback(
    (data) => {
      if (data.everyone_api_data) {
        const {
          attributes: { phone_number, phone_number_data }
        } = Object.values(data.everyone_api_data)[0];
        const keys = Object.keys(phone_number_data);
        let value = "";
        return ENRICHED_EVERYONE_API_DATA.map((item, index) => {
          value = item[0] === "phone_number" ? phone_number : phone_number_data[item[0]];

          return getRow(item[1], value, index + 1 === keys.length ? "is-marginless" : "");
        });
      }
      return "No Enrichment data";
    },
    [getRow]
  );

  const renderSkeleton = useCallback(() => <AttributesSkeleton />, []);

  return (
    <>
      <div className="user-info-block">
        <b className="user-info-head">Enriched data (Email)</b>
      </div>
      <SuspenseComponent
        hasData
        auth={auth}
        skeleton={renderSkeleton}
        component={renderClearbitData}
        data={enrichingEmail ? undefined : clearbitData || {}}
      />
      <hr className="user-info-divider" />
      <div className="user-info-block">
        <b className="user-info-head">Enriched data (Phone)</b>
      </div>
      <SuspenseComponent
        hasData
        auth={auth}
        skeleton={renderSkeleton}
        component={renderEveryoneApiData}
        data={enrichingPhone ? undefined : everyoneApiData}
      />
    </>
  );
};

Component.defaultProps = {
  clearbitData: undefined,
  everyoneApiData: undefined
};

Component.propTypes = {
  enrichingEmail: PropTypes.bool.isRequired,
  enrichingPhone: PropTypes.bool.isRequired,
  clearbitData: PropTypes.instanceOf(Object),
  everyoneApiData: PropTypes.instanceOf(Object),
  auth: PropTypes.instanceOf(Object).isRequired
};

export default Component;
