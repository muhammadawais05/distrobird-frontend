import PropTypes from "prop-types";

import Top from "../top";
import Body from "./body";
import Title from "./title";
import Empty from "../empty";
import Header from "../header";
import Footer from "../footer";
import GetStarted from "../getStarted";
import RelatedPosts from "./relatedPosts";

const Component = ({ auth, post, online, relatedPosts, organizationStat }) => {
  return (
    <>
      {post === null ? (
        <Empty auth={auth} />
      ) : (
        <>
          <section className="single">
            <div className="top-scroll-bar" style={{ width: "0%" }}></div>
            <div id="wrapper">
              {/* <!-- Top Nav Starts --> */}
              <Header auth={auth} organizationStat={organizationStat} />
              {/* <!-- Top Nav Ends --> */}

              <main id="content">
                <div className="container">
                  <Title post={post} />
                  <figure className="image zoom mb-5">
                    <div
                      className="ih-700-xl col-12 bgcover"
                      style={{
                        backgroundImage: `url(${post.feature_image})`
                      }}
                    ></div>
                  </figure>
                  <Body post={post} auth={auth} online={online} />
                  <RelatedPosts posts={relatedPosts} />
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
      )}
    </>
  );
};

Component.defaultProps = {
  post: null
};

Component.propTypes = {
  post: PropTypes.instanceOf(Object),
  online: PropTypes.bool.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  relatedPosts: PropTypes.instanceOf(Array).isRequired,
  organizationStat: PropTypes.instanceOf(Object).isRequired
};

export default Component;
