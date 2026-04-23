import Link from "next/link";
import PropTypes from "prop-types";

import getPath from "../../../config/url";
import { formatTableDateTime } from "../../../lib/dateUtil";

const Component = ({ post, author }) => {
  const _author = author || post.primary_author;
  return (
    <article className="row justify-content-between mb-5 mr-0">
      <div className="col-md-9 ">
        <div className="align-self-center">
          <div className="capsSubtle mb-2">{post.primary_tag.name}</div>
          <h3 className="entry-title mb-3">
            <Link
              href={
                getPath("blogPostPath", {
                  slug: post.slug
                }).as
              }
            >
              <a>{post.title}</a>
            </Link>
          </h3>
          <div className="entry-excerpt">
            <p>{post.excerpt.substr(0, 150)}</p>
          </div>
          <div className="entry-meta align-items-center">
            <Link
              href={
                getPath("blogAuthorPath", {
                  slug: _author.slug
                }).as
              }
            >
              <a>{_author.name}</a>
            </Link>
            {/* in{" "} <a href="archive.html">OneZero</a> */}
            <br />
            <span>{formatTableDateTime(post.created_at, "MMM DD")}</span>
            <span className="middotDivider"></span>
            <span
              className="readingTime"
              title={`${post.reading_time} min read`}
            >
              {post.reading_time} min read
            </span>
          </div>
        </div>
      </div>
      <div
        className="ih-512-lg col-md-3 bgcover"
        style={{
          backgroundImage: `url(${post.feature_image})`
        }}
      ></div>
    </article>
  );
};

Component.propTypes = {
  author: undefined
};

Component.propTypes = {
  author: PropTypes.instanceOf(Object),
  post: PropTypes.instanceOf(Object).isRequired
};

export default Component;
