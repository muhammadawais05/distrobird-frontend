import Link from "next/link";
import PropTypes from "prop-types";

import getPath from "../../../config/url";
import { formatTableDateTime } from "../../../lib/dateUtil";

const Component = ({ post, isLarge, author }) => {
  const _author = author || post.primary_author;
  return (
    <article className={`col-md-${isLarge ? 6 : 4}`}>
      <div className="mb-3 d-flex row">
        <figure className="col-md-5">
          <Link
            href={
              getPath("blogPostPath", {
                slug: post.slug
              }).as
            }
          >
            <a>
              <div
                className="ih-512-md col-12 bgcover"
                style={{
                  backgroundImage: `url(${post.feature_image})`
                }}
              ></div>
            </a>
          </Link>
        </figure>
        <div className="entry-content col-md-7 pl-md-0">
          <h5 className="entry-title mb-3">
            <Link
              href={
                getPath("blogPostPath", {
                  slug: post.slug
                }).as
              }
            >
              <a>{post.title}</a>
            </Link>
          </h5>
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
            {/* in{" "} <a href="archive.html">Programing</a> */}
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
    </article>
  );
};

Component.defaultProps = {
  isLarge: true,
  author: undefined
};

Component.propTypes = {
  isLarge: PropTypes.bool,
  author: PropTypes.instanceOf(Object),
  post: PropTypes.instanceOf(Object).isRequired
};

export default Component;
