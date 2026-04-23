import PropTypes from "prop-types";

import Posts from "./posts";
import Empty from "../empty";

const Component = ({ tag, auth, online, includes, pageSize, latestPosts, organizationStat }) => {
  return (
    <>
      {tag === null ? (
        <Empty auth={auth} />
      ) : (
        <Posts
          tag={tag}
          auth={auth}
          online={online}
          includes={includes}
          pageSize={pageSize}
          latestPosts={latestPosts}
          organizationStat={organizationStat}
        />
      )}
    </>
  );
};

Component.defaultProps = {
  tag: null
};

Component.propTypes = {
  tag: PropTypes.instanceOf(Object),
  online: PropTypes.bool.isRequired,
  includes: PropTypes.string.isRequired,
  pageSize: PropTypes.number.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  latestPosts: PropTypes.instanceOf(Array).isRequired,
  organizationStat: PropTypes.instanceOf(Object).isRequired
};

export default Component;
