import pluralize from "pluralize";
import PropTypes from "prop-types";

import { orgVocab } from "../../../../../lib/resourceUtil/organization";

const Actions = ({ auth, contactable, setOpenSmsBox, loadingSmsBox, loadingEmailBox, setOpenEmailBox }) => {
  const name =
    contactable.attributes.first_name?.trim() ||
    contactable.attributes.name?.trim() ||
    pluralize.singular(orgVocab(auth).contacts || "contact").toLowerCase();

  const onOpenSmsBox = () => setOpenSmsBox(true);

  const onOpenEmailBox = () => setOpenEmailBox(true);

  return (
    <section className="actions-bar is-fixed">
      <div className="actions-bar-bg">
        <div className="level">
          <div className="level-left">
            <div className="level-item">
              <button
                type="button"
                onClick={onOpenSmsBox}
                disabled={loadingSmsBox}
                className={`button is-rounded is-dark${loadingSmsBox ? " is-loading" : ""}`}
              >
                Text {name}
              </button>
            </div>
            <div className="level-item">
              <button
                type="button"
                onClick={onOpenEmailBox}
                disabled={loadingEmailBox}
                className={`button is-rounded${loadingEmailBox ? " is-loading" : ""}`}
              >
                Email {name}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

Actions.propTypes = {
  setOpenSmsBox: PropTypes.func.isRequired,
  loadingSmsBox: PropTypes.bool.isRequired,
  setOpenEmailBox: PropTypes.func.isRequired,
  loadingEmailBox: PropTypes.bool.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  contactable: PropTypes.instanceOf(Object).isRequired
};

export default Actions;
