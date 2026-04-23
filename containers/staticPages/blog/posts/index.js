import PropTypes from "prop-types";

import Top from "../top";
import Header from "../header";
import Footer from "../footer";
import OtherPosts from "./otherPosts";
import MostRecent from "./mostRecent";
import GetStarted from "../getStarted";
import EditorsPick from "./editorsPick";
import InitialSale from "./initialSale";

const Component = ({
  auth,
  online,
  includes,
  pageSize,
  otherPosts,
  editorsPosts,
  popularPosts,
  trendingPosts,
  mostRecentPosts,
  organizationStat
}) => {
  return (
    <>
      <section className="home" style={{ transform: "none" }}>
        <div className="top-scroll-bar" style={{ width: "0%" }}></div>
        <div id="wrapper" style={{ transform: "none" }}>
          {/* <!-- Top Nav Starts --> */}
          <Header auth={auth} organizationStat={organizationStat} />
          {/* <!-- Top Nav Ends --> */}
          <main id="content" style={{ transform: "none" }}>
            <EditorsPick editorsPosts={editorsPosts} trendingPosts={trendingPosts} />
            <InitialSale />
            <OtherPosts posts={otherPosts} />
            <MostRecent
              online={online}
              includes={includes}
              pageSize={pageSize}
              popularPosts={popularPosts}
              mostRecentPosts={mostRecentPosts}
            />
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

Component.propTypes = {
  online: PropTypes.bool.isRequired,
  pageSize: PropTypes.number.isRequired,
  includes: PropTypes.string.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  otherPosts: PropTypes.instanceOf(Array).isRequired,
  popularPosts: PropTypes.instanceOf(Array).isRequired,
  editorsPosts: PropTypes.instanceOf(Array).isRequired,
  trendingPosts: PropTypes.instanceOf(Array).isRequired,
  mostRecentPosts: PropTypes.instanceOf(Array).isRequired,
  organizationStat: PropTypes.instanceOf(Object).isRequired
};

export default Component;
