import PropTypes from "prop-types";

import TypeE from "../typeE";

const Component = ({ posts }) => {
  return (
    <>
      {posts.length > 0 && (
        <div className="related-posts mb-5">
          <h4 className="spanborder text-center">
            <span>Related Posts</span>
          </h4>
          <div className="row justify-content-between">
            <div className="divider-2"></div>

            {posts[0] && <TypeE post={posts[0]} isLarge={false} />}
            {posts[1] && <TypeE post={posts[1]} isLarge={false} />}
            {posts[2] && <TypeE post={posts[2]} isLarge={false} />}
          </div>
        </div>
      )}
    </>
  );
};

Component.propTypes = {
  posts: PropTypes.instanceOf(Array).isRequired
};

export default Component;
