import Link from "next/link";
import PropTypes from "prop-types";

import getPath from "../../../config/url";
import { formatTableDateTime } from "../../../lib/dateUtil";

const Component = ({ post }) => {
  return (
    <article className="post-list-style-2 mb-5 col-md-4">
      <Link
        href={
          getPath("blogPostPath", {
            slug: post.slug
          }).as
        }
      >
        <a>
          <figure
            className="bgcover"
            style={{
              backgroundImage: `url(${post.feature_image})`
            }}
          ></figure>
        </a>
      </Link>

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
              slug: post.primary_author.slug
            }).as
          }
        >
          <a>{post.primary_author.name}</a>
        </Link>
        {/* in <a href="archive.html">OneZero</a> */}
        <br />
        <span>{formatTableDateTime(post.created_at, "MMM DD")}</span>
        <span className="middotDivider"></span>
        <span className="readingTime" title={`${post.reading_time} min read`}>
          {post.reading_time} min read
        </span>
      </div>
    </article>
  );
};

Component.propTypes = {
  post: PropTypes.instanceOf(Object).isRequired
};

export default Component;
