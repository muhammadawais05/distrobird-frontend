import PropTypes from "prop-types";
import { useState } from "react";
import { withRouter } from "next/router";

import Header from "./header";
import PeopleList from "./peopleList";

const HEADER_ACTIONS_NODE_ID = "headerActionsNode";
const ATTR_SELECTOR_NODE_ID = "ATTR_SELECTOR_NODE_ID";

const GroupShow = ({
  auth,
  online,
  router: {
    query: { id }
  }
}) => {
  const [group, setGroup] = useState();

  return (
    <section className="dashboard-wrapper">
      <Header
        auth={auth}
        group={group}
        online={online}
        actionsNodeId={HEADER_ACTIONS_NODE_ID}
        attrSelectorNodeId={ATTR_SELECTOR_NODE_ID}
      />
      <section className="dashboard-body">
        <PeopleList
          id={id}
          auth={auth}
          online={online}
          setGroup={setGroup}
          attrSelectorNodeId={ATTR_SELECTOR_NODE_ID}
          headerActionsNodeId={HEADER_ACTIONS_NODE_ID}
        />
      </section>
    </section>
  );
};

GroupShow.propTypes = {
  online: PropTypes.bool.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  router: PropTypes.instanceOf(Object).isRequired
};

export default withRouter(GroupShow);
