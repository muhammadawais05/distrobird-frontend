import Link from "next/link";
import PropTypes from "prop-types";
import { useState } from "react";

import Top from "../top";
import TypeF from "../typeF";
import Header from "../header";
import Footer from "../footer";
import LoadMore from "../loadMore";
import GetStarted from "../getStarted";
import getPath from "../../../../config/url";
import { formatTableDateTime } from "../../../../lib/dateUtil";

const Component = ({ tag, auth, online, includes, pageSize, latestPosts, organizationStat }) => {
  let lastId;
  const [additionalPosts, setAdditionalPosts] = useState([]);

  const getPosts = (start, end, posts) => {
    const ary = [];
    for (let i = start; i < end; i += 1) {
      if (tag && posts[i]) {
        ary.push(<TypeF key={posts[i].id} tag={tag} post={posts[i]} />);
        lastId = posts[i].id;
      }
    }
    return ary;
  };

  return (
    <section className="archive">
      <div className="top-scroll-bar" style={{ width: "0%" }} />
      <div id="wrapper">
        {/* <!-- Top Nav Starts --> */}
        <Header auth={auth} organizationStat={organizationStat} />
        {/* <!-- Top Nav Ends --> */}
        <main id="content">
          <div className="content-widget">
            <div className="container">
              <div className="row">
                <div className="col-12 archive-header text-center pt-3 pb-3">
                  <h1 className="mb-3">{tag.name}</h1>
                  <p className="archive-intro">{tag.description}</p>
                </div>
              </div>
              <div className="divider" />
              {latestPosts[0] && (
                <div className="row justify-content-between post-has-bg ml-0 mr-0">
                  <div
                    className="col-lg-6 col-md-4 bgcover d-none d-md-block pl-md-0 ml-0"
                    style={{
                      backgroundImage: `url(${latestPosts[0].feature_image})`
                    }}
                  />
                  <div className="col-lg-6 col-md-8">
                    <div className="pt-5 pb-5 pl-md-5 pr-5 align-self-center">
                      <div className="capsSubtle mb-2">featured</div>
                      <h2 className="entry-title mb-3">
                        <Link
                          href={
                            getPath("blogPostPath", {
                              slug: latestPosts[0].slug
                            }).as
                          }
                        >
                          <a>{latestPosts[0].title}</a>
                        </Link>
                      </h2>
                      <div className="entry-excerpt">
                        <p>{latestPosts[0].excerpt.substr(0, 250)}</p>
                      </div>
                      <div className="entry-meta align-items-center">
                        <Link
                          href={
                            getPath("blogAuthorPath", {
                              slug: latestPosts[0].primary_author.slug
                            }).as
                          }
                        >
                          <a>{latestPosts[0].primary_author.name}</a>
                        </Link>
                        {/* in{" "} <a href="archive.html">OneZero</a> */}
                        <br />
                        <span>{formatTableDateTime(latestPosts[0].created_at, "MMM DD")}</span>
                        <span className="middotDivider" />
                        <span className="readingTime" title={`${latestPosts[0].reading_time} min read`}>
                          {latestPosts[0].reading_time} min read
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              )}{" "}
              <div className="divider" />
              <div className="row">
                {getPosts(1, latestPosts.length, latestPosts)}
                {getPosts(0, additionalPosts.length, additionalPosts)}
                <LoadMore
                  online={online}
                  lastId={lastId}
                  pageSize={pageSize}
                  includes={includes}
                  posts={additionalPosts}
                  setPosts={setAdditionalPosts}
                  hasMore={latestPosts.length === pageSize + 1}
                />
              </div>
            </div>
          </div>
        </main>
        <GetStarted />
        <Footer />
      </div>
      {/* <!--#wrapper--> */}
      <Top />
    </section>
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
