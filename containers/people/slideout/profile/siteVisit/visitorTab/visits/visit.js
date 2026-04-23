import PropTypes from "prop-types";
import pluralize from "pluralize";
import { useMemo } from "react";

import VerticalAccordion from "../../../../../../../components/verticalAccordion";
import { formatMilliSecondTime, formatTableDateTime } from "../../../../../../../lib/dateUtil";

const SiteVisit = ({ id, data, siteVisitCount }) => {
  const { attributes } = data.site_visit[id];

  const title = useMemo(() => {
    const index = Object.keys(data.site_visit).indexOf(id);
    if (index === siteVisitCount - 1) return "Last Visit";
    if (index === 0) return "First Visit";

    return formatTableDateTime(attributes.created_at, "ddd, D MMMM YYYY");
  }, [attributes.created_at, data.site_visit, id, siteVisitCount]);

  return (
    <VerticalAccordion title={title}>
      <div className="block-accordion-content">
        <p className="block-accordion-info">
          Date: <span className="user-info">{formatTableDateTime(attributes.created_at, "ddd MMM D, h a")}</span>
        </p>
        <p className="block-accordion-info">
          Session: &nbsp;
          <span className="user-info">
            {formatMilliSecondTime(attributes.duration)},{" "}
            {pluralize("action", attributes.ordered_site_visit_action_ids.length, true)}
          </span>
        </p>
        <div className="block-accordion-timeline">
          {attributes.ordered_site_visit_action_ids.map((id) => {
            const action = data.site_visit_action[id].attributes;

            return (
              <div className="timeline-block" key={id}>
                <div className="timeline-block-head">
                  <div className="timeline-label" />
                  <div className="timeline-details">{formatTableDateTime(action.created_at, "hh:mm:ss a")}</div>
                </div>
                <div className="timeline-block-content">
                  <a href="" className="timeline-visit-link">
                    {action.page_title}
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </VerticalAccordion>
  );
};

SiteVisit.propTypes = {
  id: PropTypes.string.isRequired,
  siteVisitCount: PropTypes.number.isRequired,
  data: PropTypes.instanceOf(Object).isRequired
};

export default SiteVisit;
