import PropTypes from "prop-types";
import { useState } from "react";

import Top from "../top";
import TypeD from "../typeD";
import TypeE from "../typeE";
import TypeC from "../typeC";
import Author from "../author";
import Header from "../header";
import Footer from "../footer";
import LoadMore from "../loadMore";
import GetStarted from "../getStarted";

const Component = ({ auth, author, online, includes, pageSize, latestPosts, popularPosts, organizationStat }) => {
  let lastId;
  const [additionalPosts, setAdditionalPosts] = useState([]);

  const getPosts = (start, end, posts) => {
    const ary = [];
    for (let i = start; i < end; i += 1) {
      if (author && posts[i]) {
        ary.push(<TypeD key={posts[i].id} post={posts[i]} author={author} />);
        lastId = posts[i].id;
      }
    }
    return ary;
  };

  const getMiddleFourPosts = () => {
    const ary = [];
    for (let i = 5; i < 9; i += 1) {
      if (author && latestPosts[i]) ary.push(<TypeE author={author} post={latestPosts[i]} key={latestPosts[i].id} />);
    }
    return ary;
  };

  return (
    <>
      <section className="archive" style={{ transform: "none" }}>
        <div className="top-scroll-bar" style={{ width: "0%" }} />
        <div id="wrapper" style={{ transform: "none" }}>
          {/* <!-- Top Nav Starts --> */}
          <Header auth={auth} organizationStat={organizationStat} />
          {/* <!-- Top Nav Ends --> */}
          <main id="content" style={{ transform: "none" }}>
            <div className="content-widget" style={{ transform: "none" }}>
              <div className="container" style={{ transform: "none" }}>
                <div className="row" style={{ transform: "none" }}>
                  <div className="col-md-8">
                    <Author author={author} />
                    <h4 className="spanborder">
                      <span>Latest Posts</span>
                    </h4>

                    {getPosts(0, 5, latestPosts)}

                    <div className="row justify-content-between">
                      <div className="divider-2" />
                      {getMiddleFourPosts()}
                    </div>

                    {getPosts(9, latestPosts.length, latestPosts)}
                    {getPosts(0, additionalPosts.length, additionalPosts)}

                    <LoadMore
                      online={online}
                      lastId={lastId}
                      includes={includes}
                      pageSize={pageSize}
                      posts={additionalPosts}
                      setPosts={setAdditionalPosts}
                      hasMore={latestPosts.length === pageSize}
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
                        paddingTop: "1px",
                        paddingBottom: "1px",
                        position: "static",
                        transform: "none",
                        top: "0px",
                        left: "1190.5px"
                      }}
                    >
                      <div className="sidebar-widget latest-tpl-4">
                        <h5 className="spanborder widget-title">
                          <span>Hightlight posts</span>
                        </h5>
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
          </main>
          <GetStarted />
          <Footer />
        </div>
        {/* <!--#wrapper--> */}
        <Top />
      </section>
      {/* <!--Scripts--> */}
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
