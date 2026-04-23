import Link from "next/link";
import pluralize from "pluralize";
import PropTypes from "prop-types";
import { connect } from "react-redux";
import { useRef, useEffect, useState } from "react";

import getPath from "../../../../../../../config/url";
import DistroModal from "../../../../../../../components/modal";
import { useWithSWR } from "../../../../../../../components/swr/withSWR";
import SuspenseComponent from "../../../../../../../components/suspense";
import { orgVocab } from "../../../../../../../lib/resourceUtil/organization";
import PeopleImportModal from "../../../../../../people/import/csv/importModal";
import getDataUploads from "../../../../../../../actions/dataUploads/getDataUploads";

// TODO make this poll fewer times?
const swrConfig = { refreshInterval: 3000 };
const STATUSES_TO_WAIT = ["queued", "processing"];

const Component = ({ auth, online, sequenceId, setInvalid, getDataUploads }) => {
  const [open, setOpen] = useState(false);

  const dataUploadUrl = useRef("");
  const dataUploadParams = useRef({
    type: "for_sequence",
    sequence_id: sequenceId
  });
  const importHistoryUrl = useRef("");

  if (dataUploadUrl.current === "" && auth.organization?.id) {
    const { route, ...rest } = getPath("dataUploadsPath", {
      organization_id: auth.organization.id
    });
    dataUploadUrl.current = route;
    importHistoryUrl.current = rest;
  }

  const { data } = useWithSWR({
    auth,
    online,
    config: swrConfig,
    fetcher: getDataUploads,
    baseUrl: dataUploadUrl.current,
    params: dataUploadParams.current
  });

  // NOTE: This notifies the parent form that it's invalid. Used to disable the submit button.
  useEffect(() => {
    let shouldWait = false;
    if (data?.data_upload)
      shouldWait = Object.values(data.data_upload).some((item) => STATUSES_TO_WAIT.includes(item.attributes.status));
    setInvalid(shouldWait);
  }, [data?.data_upload, setInvalid]);

  const renderDataUploads = () => {
    if (!data?.data_upload) return null;

    return (
      <>
        {Object.values(data.data_upload).map((item) => {
          const { attributes } = item;
          return (
            <p key={attributes.id} className="input-desc">
              <b>{pluralize(orgVocab(auth).contacts, attributes.import_count, true)}</b> were imported from{" "}
              <b>{attributes.filename}</b>
              {attributes.row_errors_count > 0 && (
                <>
                  {" "}
                  with
                  <b>{` ${pluralize("error", attributes.row_errors_count, true)}. `}</b>
                  <Link {...importHistoryUrl.current}>
                    <a>View errors</a>
                  </Link>
                </>
              )}
              <b> ({attributes.status})</b> {/* // todo style this */}
            </p>
          );
        })}
      </>
    );
  };

  const onOpenModal = () => setOpen(true);

  const onCloseModal = () => setOpen(false);

  const renderImportModal = () => (
    <DistroModal open={open} closeModal={onCloseModal} modalClass="import-csv-modal relay-modal">
      <PeopleImportModal auth={auth} online={online} sequenceId={sequenceId} onCloseModal={onCloseModal} />
    </DistroModal>
  );

  return (
    <>
      {renderImportModal()}
      <div className="input-group">
        <label className="input-label" htmlFor="add-from-csv">
          <div className="label-text">Import from CSV file</div>
        </label>
        <button type="button" onClick={onOpenModal} className="button is-outlined is-fullwidth">
          Import CSV
        </button>
        <div className="input-sub-group">
          <SuspenseComponent
            hasData
            auth={auth}
            data={data}
            component={renderDataUploads}
            skeleton={() => <>TODO SKELETON</>}
          />
        </div>
      </div>
    </>
  );
};

Component.propTypes = {
  online: PropTypes.bool.isRequired,
  setInvalid: PropTypes.func.isRequired,
  sequenceId: PropTypes.string.isRequired,
  getDataUploads: PropTypes.func.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired
};

export default connect(null, { getDataUploads })(Component);
