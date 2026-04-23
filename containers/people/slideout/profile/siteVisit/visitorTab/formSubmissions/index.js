import PropTypes from "prop-types";
import { connect } from "react-redux";
import { useCallback, useMemo } from "react";

import FormSubmission from "./formSubmission";
import getPath from "../../../../../../../config/url";
import LoadMore from "../../../../../../../components/loadMore";
import LineSkeleton from "../../../../../../../components/skeletons/common/line";
import getFormSubmissions from "../../../../../../../actions/formSubmissions/getFormSubmissions";

const FormSubmissions = ({ auth, online, params, getFormSubmissions }) => {
  const baseUrl = useMemo(() => {
    if (!auth.organization.id) return "";

    return getPath("formSubmissionsPath", {
      organization_id: auth.organization.id
    }).as;
  }, [auth.organization.id]);

  const emptyState = useCallback(
    () => (
      <div className="user-info-block">
        <div className="user-info-head">
          {" "}
          <b>No form submission data available</b>{" "}
        </div>
      </div>
    ),
    []
  );

  const renderSkeleton = useCallback(() => <LineSkeleton rows={4} width={400} height={40} />, []);

  const renderLoadMore = useCallback(
    (_, loading) => (
      <div className="user-info-block is-marginless">
        <a className="user-info-head is-black is-marginless for-load-more">
          <b>{loading ? "Loading..." : "Load more"}</b>
        </a>
      </div>
    ),
    []
  );

  const renderRow = useCallback((id, data) => <FormSubmission id={id} key={id} data={data} />, []);

  return (
    <>
      <hr className="user-info-divider" />

      <div className="user-info-block">
        <div className="user-info-head">
          <b>Form submissions</b>
        </div>
      </div>

      <LoadMore
        auth={auth}
        online={online}
        params={params}
        baseUrl={baseUrl}
        renderRow={renderRow}
        renderEmptyState={emptyState}
        resourceName="form_submission"
        renderSkeleton={renderSkeleton}
        renderLoadMore={renderLoadMore}
        resourceLoader={getFormSubmissions}
      />
    </>
  );
};

FormSubmissions.propTypes = {
  online: PropTypes.bool.isRequired,
  getFormSubmissions: PropTypes.func.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  params: PropTypes.instanceOf(Object).isRequired
};

export default connect(null, { getFormSubmissions })(FormSubmissions);
