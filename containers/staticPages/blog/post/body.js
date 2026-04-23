import Link from "next/link";
import PropTypes from "prop-types";

import Author from "../author";
import Subcribe from "./subscribe";
import getPath from "../../../../config/url";
import useAppName from "../../../../components/hooks/useAppName";

const signUpPath = getPath("signUpPath").href;

const Component = ({ post, auth, online }) => {
  const appName = useAppName();

  return (
    <article className="entry-wraper mb-5">
      <div className="entry-left-col">
        <div className="social-sticky">
          <a>
            <i className="icon-facebook" />
          </a>
          <a>
            <i className="icon-twitter" />
          </a>
          <a>
            <i className="icon-paper-plane" />
          </a>
        </div>
      </div>
      <div className="excerpt mb-4">
        <p>{post.excerpt}</p>
      </div>

      <div
        className="entry-main-content dropcap"
        dangerouslySetInnerHTML={{
          __html: post.html
        }}
      ></div>
      <Subcribe auth={auth} online={online} />
      <div className="">
        <p>
          {appName} is an end-to-end sales automation and customer support platform for B2B teams.{" "}
          <Link href={signUpPath}>Sign up for free.</Link> No credit or demos required.
        </p>
      </div>
      <div className="entry-bottom">
        <div className="tags-wrap heading">
          <span className="tags">
            {post.tags.map((tag) => (
              <Link
                key={tag}
                href={
                  getPath("blogTagPath", {
                    slug: tag.slug
                  }).as
                }
              >
                <a rel="tag">{tag.name}</a>
              </Link>
            ))}
          </span>
        </div>
      </div>
      <Author author={post.primary_author} />
    </article>
  );
};

Component.propTypes = {
  online: PropTypes.bool.isRequired,
  post: PropTypes.instanceOf(Object).isRequired,
  auth: PropTypes.instanceOf(Object).isRequired
};

export default Component;
