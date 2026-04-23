import PropTypes from "prop-types";

import Posts from "./posts";
import Empty from "../empty";

const Component = ({ auth, author, online, includes, pageSize, latestPosts, popularPosts, organizationStat }) => {
  return (
    <>
      {author === null ? (
        <Empty auth={auth} />
      ) : (
        <Posts
          auth={auth}
          author={author}
          online={online}
          includes={includes}
          pageSize={pageSize}
          latestPosts={latestPosts}
          popularPosts={popularPosts}
          organizationStat={organizationStat}
        />
      )}
    </>
  );
};

Component.defaultProps = {
  author: null
};

Component.propTypes = {
  online: PropTypes.bool.isRequired,
  author: PropTypes.instanceOf(Object),
  pageSize: PropTypes.number.isRequired,
  includes: PropTypes.string.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  latestPosts: PropTypes.instanceOf(Array).isRequired,
  popularPosts: PropTypes.instanceOf(Array).isRequired,
  organizationStat: PropTypes.instanceOf(Object).isRequired
};

export default Component;
