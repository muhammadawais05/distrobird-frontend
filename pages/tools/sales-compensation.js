import PropTypes from "prop-types";

import withUser from "../../containers/hocs/withUser";
import { getLastThreeFeaturedPosts } from "../api/ghost";
import useAppName from "../../components/hooks/useAppName";
import StaticPagesLayout from "../../components/layout/staticPages";
import SalesCompensation from "../../containers/staticPages/tools/sales-compensation";

import pricingStyles from "../../components/css/pricing";
import altoformsStyles from "../../components/css/alto-forms";
import calculatorStyles from "../../components/css/calculator";
import pageLayoutsStyles from "../../components/css/page-layouts";
import customToggleStyles from "../../components/css/custom-toggle";

const Component = ({ auth, posts, online, organizationStat }) => {
  const appName = useAppName();

  return (
    <>
      <StaticPagesLayout title={`Sales Compensation — ${appName}`}>
        <SalesCompensation auth={auth} posts={posts} online={online} organizationStat={organizationStat} />
      </StaticPagesLayout>
      <style jsx>{pricingStyles}</style>
      <style jsx>{altoformsStyles}</style>
      <style jsx>{calculatorStyles}</style>
      <style jsx>{pageLayoutsStyles}</style>
      <style jsx>{customToggleStyles}</style>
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
