import PropTypes from "prop-types";
import { useState } from "react";

import TypeD from "../typeD";
import TypeE from "../typeE";
import TypeC from "../typeC";
import LoadMore from "../loadMore";

const Component = ({ online, includes, pageSize, popularPosts, mostRecentPosts }) => {
  let lastId;
  const [additionalPosts, setAdditionalPosts] = useState([]);

  const getPosts = (start, end, posts) => {
    const ary = [];
    for (let i = start; i < end; i += 1) {
      if (posts[i]) {
        ary.push(<TypeD key={posts[i].id} post={posts[i]} />);
        lastId = posts[i].id;
      }
    }
    return ary;
  };

  const getMiddleFourPosts = () => {
    const ary = [];
    for (let i = 5; i < 9; i += 1) {
      if (mostRecentPosts[i]) ary.push(<TypeE key={mostRecentPosts[i].id} post={mostRecentPosts[i]} />);
    }
    return ary;
  };

  return (
    <div className="content-widget" style={{ transform: "none" }}>
      <div className="container" style={{ transform: "none" }}>
        <div className="row" style={{ transform: "none" }}>
          <div className="col-md-8">
            <h2 className="spanborder h4">
              <span>Most Recent</span>
            </h2>
            {getPosts(0, 5, mostRecentPosts)}
            <div className="row justify-content-between">
              <div className="divider-2" />
              {getMiddleFourPosts()}
            </div>
            {getPosts(9, mostRecentPosts.length, mostRecentPosts)}
            {getPosts(0, additionalPosts.length, additionalPosts)}
            <LoadMore
              online={online}
              lastId={lastId}
              includes={includes}
              pageSize={pageSize}
              posts={additionalPosts}
              setPosts={setAdditionalPosts}
              hasMore={mostRecentPosts.length === pageSize}
            />
          </div>
          {/* <!--col-md-8--> */}
          <div
            className="col-md-4 pl-md-5 sticky-sidebar"
            style={{
              position: "relative",
              overflow: "visible",
              boxSizing: "border-box",
              minHeight: "1px"
            }}
          >
            <div
              className="theiaStickySidebar"
              style={{
                paddingTop: "0px",
                paddingBottom: "1px",
                position: "static",
                transform: "none",
                top: "0px",
                left: "921.5px"
              }}
            >
              <div className="sidebar-widget latest-tpl-4">
                <h4 className="spanborder">
                  <span>Popular</span>
                </h4>
                <ol>
                  {popularPosts[0] && <TypeC post={popularPosts[0]} count="01" />}
                  {popularPosts[1] && <TypeC post={popularPosts[1]} count="02" />}
                  {popularPosts[2] && <TypeC post={popularPosts[2]} count="03" />}
                  {popularPosts[3] && <TypeC post={popularPosts[3]} count="04" />}
                </ol>
              </div>
            </div>
          </div>
          {/* <!--col-md-4--> */}
        </div>
      </div>
      {/* <!--content-widget--> */}
    </div>
  );
};

Component.propTypes = {
  online: PropTypes.bool.isRequired,
  includes: PropTypes.string.isRequired,
  pageSize: PropTypes.number.isRequired,
  popularPosts: PropTypes.instanceOf(Array).isRequired,
  mostRecentPosts: PropTypes.instanceOf(Array).isRequired
};

export default Component;
