import PropTypes from "prop-types";

import withUser from "../containers/hocs/withUser";
import { getLastThreeFeaturedPosts } from "./api/ghost";
import useAppName from "../components/hooks/useAppName";
import StaticPagesLayout from "../components/layout/staticPages";
import PricingPage from "../containers/staticPages/pricing/index";

import modalStyles from "../components/css/modal";
import mainStyles from "../components/css/main-static";
import pricingStyles from "../components/css/pricing";
import altoFormsStyles from "../components/css/alto-forms";
import calculatorStyles from "../components/css/calculator";
import pageLayoutsStyles from "../components/css/page-layouts";
import customToggleStyles from "../components/css/custom-toggle";

const Component = ({ posts, auth, online, organizationStat }) => {
  const appName = useAppName();

  return (
    <>
      <StaticPagesLayout title={`Pricing — ${appName}`}>
        <PricingPage posts={posts} auth={auth} online={online} organizationStat={organizationStat} />
      </StaticPagesLayout>
      <style jsx>{mainStyles}</style>
      <style jsx>{pageLayoutsStyles}</style>
      <style jsx>{calculatorStyles}</style>
      <style jsx>{pricingStyles}</style>
      <style jsx>{customToggleStyles}</style>
      <style jsx>{altoFormsStyles}</style>
      <style jsx>{modalStyles}</style>
    </>
  );
};

Component.propTypes = {
  online: PropTypes.bool.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  posts: PropTypes.instanceOf(Array).isRequired,
  organizationStat: PropTypes.instanceOf(Object).isRequired
};

export async function getStaticProps() {
  const posts = await getLastThreeFeaturedPosts();

  return {
    props: { posts }
  };
}

export default withUser(Component);
