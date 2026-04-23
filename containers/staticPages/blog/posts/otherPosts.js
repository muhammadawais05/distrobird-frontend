import PropTypes from "prop-types";

import TypeA from "../typeA";

const Component = ({ posts }) => {
  return (
    <div className="content-widget">
      <div className="container">
        <div className="row">
          <div className="col-md-12">
            <div className="row justify-content-between">
              {posts[0] && <TypeA post={posts[0]} />}
              {posts[1] && <TypeA post={posts[1]} />}
              {posts[2] && <TypeA post={posts[2]} />}
              {posts[3] && <TypeA post={posts[3]} />}
            </div>
          </div>
        </div>
        <div className="divider-2"></div>
      </div>
    </div>
  );
};

Component.propTypes = {
  posts: PropTypes.instanceOf(Array).isRequired
};

export default Component;
