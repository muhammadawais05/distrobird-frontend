import PropTypes from "prop-types";
import { useState } from "react";
import { withRouter } from "next/router";

import Header from "./header";
import PeopleList from "./peopleList";

const HEADER_ACTIONS_NODE_ID = "headerActionsNode";
const ATTR_SELECTOR_NODE_ID = "ATTR_SELECTOR_NODE_ID";

const SegmentShow = ({
  auth,
  online,
  router: {
    query: { id }
  }
}) => {
  const [segment, setSegment] = useState();

  return (
    <section className="dashboard-wrapper">
      <Header
        auth={auth}
        online={online}
        segment={segment}
        actionsNodeId={HEADER_ACTIONS_NODE_ID}
        attrSelectorNodeId={ATTR_SELECTOR_NODE_ID}
      />
      <section className="dashboard-body">
        <PeopleList
          id={id}
          auth={auth}
          online={online}
          setSegment={setSegment}
          attrSelectorNodeId={ATTR_SELECTOR_NODE_ID}
          headerActionsNodeId={HEADER_ACTIONS_NODE_ID}
        />
      </section>
    </section>
  );
};

SegmentShow.propTypes = {
  online: PropTypes.bool.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  router: PropTypes.instanceOf(Object).isRequired
};

export default withRouter(SegmentShow);
