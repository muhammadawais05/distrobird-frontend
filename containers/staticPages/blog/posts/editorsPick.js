import Link from "next/link";
import PropTypes from "prop-types";

import TypeB from "../typeB";
import TypeC from "../typeC";
import getPath from "../../../../config/url";
import { formatTableDateTime } from "../../../../lib/dateUtil";

const Component = ({ editorsPosts, trendingPosts }) => {
  return (
    <div className="section-featured featured-style-1">
      <div className="container">
        <div className="row">
          {/* <!--begin featured--> */}
          <div className="col-sm-12 col-md-9 col-xl-9">
            <h2 className="spanborder h4">
              <span>Editor's pick</span>
            </h2>
            <div className="row">
              <div className="col-sm-12 col-md-6">
                {editorsPosts[0] && (
                  <article className="first mb-3">
                    <figure>
                      <Link
                        href={
                          getPath("blogPostPath", {
                            slug: editorsPosts[0].slug
                          }).as
                        }
                      >
                        <a>
                          <div
                            className="ih-700-lg col-12 bgcover"
                            style={{
                              backgroundImage: `url(${editorsPosts[0].feature_image})`
                            }}
                          ></div>
                        </a>
                      </Link>
                    </figure>
                    <h3 className="entry-title mb-3">
                      <Link
                        href={
                          getPath("blogPostPath", {
                            slug: editorsPosts[0].slug
                          }).as
                        }
                      >
                        <a>{editorsPosts[0].title}</a>
                      </Link>
                    </h3>
                    <div className="entry-excerpt">
                      <p>{editorsPosts[0].excerpt.substr(0, 250)}</p>
                    </div>
                    <div className="entry-meta align-items-center">
                      <Link
                        href={
                          getPath("blogAuthorPath", {
                            slug: editorsPosts[0].primary_author.slug
                          }).as
                        }
                      >
                        <a>{editorsPosts[0].primary_author.name}</a>
                      </Link>
                      {/* in <a href="archive.html">OneZero</a> */}
                      <br />
                      <span>
                        {formatTableDateTime(
                          editorsPosts[0].created_at,
                          "MMM DD"
                        )}
                      </span>
                      <span className="middotDivider"></span>
                      <span className="readingTime" title="3 min read">
                        {editorsPosts[0].reading_time} min read
                      </span>
                    </div>
                  </article>
                )}
                <Link
                  href={
                    getPath("blogTagPath", {
                      slug: "editors"
                    }).as
                  }
                >
                  <a className="btn btn-green d-inline-block mb-4 mb-md-0">
                    All Featured
                  </a>
                </Link>
              </div>
              <div className="col-sm-12 col-md-6">
                {editorsPosts[1] && <TypeB post={editorsPosts[1]} />}
                {editorsPosts[2] && <TypeB post={editorsPosts[2]} />}
                {editorsPosts[3] && <TypeB post={editorsPosts[3]} />}
              </div>
            </div>
          </div>
          {/* <!--end featured--> */}

          {/* <!--begin Trending--> */}
          <div className="col-sm-12 col-md-3 col-xl-3">
            <div className="sidebar-widget latest-tpl-4">
              <h4 className="spanborder">
                <span>Trending</span>
              </h4>
              <ol>
                {trendingPosts[0] && (
                  <TypeC post={trendingPosts[0]} count="01" />
                )}
                {trendingPosts[1] && (
                  <TypeC post={trendingPosts[1]} count="02" />
                )}
                {trendingPosts[2] && (
                  <TypeC post={trendingPosts[2]} count="03" />
                )}
                {trendingPosts[3] && (
                  <TypeC post={trendingPosts[3]} count="04" />
                )}
              </ol>
            </div>

            <Link
              href={
                getPath("blogTagPath", {
                  slug: "trending"
                }).as
              }
            >
              <a className="link-green">
                See all trending
                <svg className="svgIcon-use" width="19" height="19">
                  <path
                    fillRule="evenodd"
                    d="M7.6 5.138L12.03 9.5 7.6 13.862l-.554-.554L10.854 9.5 7.046 5.692"
                  ></path>
                </svg>
              </a>
            </Link>
          </div>
          {/* <!--end Trending--> */}
        </div>
        {/* <!--end row--> */}
        <div className="divider"></div>
      </div>
    </div>
  );
};

Component.propTypes = {
  editorsPosts: PropTypes.instanceOf(Array).isRequired,
  trendingPosts: PropTypes.instanceOf(Array).isRequired
};

export default Component;
