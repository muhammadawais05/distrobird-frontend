import PropTypes from "prop-types";

import Image from "../../../../components/image";
import Dropdown from "../../../../components/dropdowns/dropdown";

const Thumbnail = ({
  enrich,
  resource,
  canEnrich,
  enriching,
  resourceType,
  defaultEmail,
  defaultPhone,
  clearbitData
}) => {
  const renderImage = (imageUrl) => <Image src={`${imageUrl}`} alt="" className="profile-image" />;

  const renderInitial = () => (
    <div className="profile-image avatar-placeholder" style={{ backgroundColor: resource.attributes.color_code }}>
      {resource.attributes.full_name?.[0] || "#"}
    </div>
  );

  const renderThumbnail = () => {
    const imageUrl = clearbitData?.attributes?.email_data?.avatar;
    return imageUrl ? renderImage(imageUrl) : renderInitial();
  };

  const getPhoneNumber = () => defaultPhone.attributes.data.national_format || defaultPhone.attributes.channel;

  return (
    <div className="profile-img-wrapper">
      {renderThumbnail()}

      {defaultPhone && (
        <button
          type="button"
          aria-haspopup="true"
          title={getPhoneNumber()}
          aria-controls="dropdown-menu3"
          className="button is-outlined call-button"
        >
          <svg width="20" height="20" fill="none" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
            <path
              d="M5.37882 2C5.06769 2 4.76121 2.11145 4.5058 2.31577L4.46865 2.33435L4.45008 2.35292L2.5926 4.26613L2.61117 4.2847C2.03768 4.81408 1.86121 5.60583 2.10965 6.29078C2.11197 6.29542 2.10733 6.30471 2.10965 6.30935C2.61349 7.75122 3.90212 10.5351 6.41901 13.052C8.94518 15.5782 11.7662 16.8157 13.1617 17.3614H13.1802C13.9023 17.6028 14.6848 17.431 15.242 16.9527L17.1181 15.0767C17.6103 14.5844 17.6103 13.73 17.1181 13.2378L14.7034 10.823L14.6848 10.7859C14.1926 10.2936 13.3195 10.2936 12.8273 10.7859L11.6385 11.9747C11.209 11.768 10.185 11.2386 9.20523 10.3029C8.23237 9.3742 7.7355 8.30615 7.55207 7.88821L8.74086 6.69942C9.24005 6.20023 9.24934 5.369 8.72228 4.87909L8.74086 4.86052L8.68513 4.8048L6.30756 2.35292L6.28898 2.33435L6.25183 2.31577C5.99643 2.11145 5.68995 2 5.37882 2ZM5.37882 3.18879C5.42293 3.18879 5.46705 3.20968 5.50884 3.24451L7.88642 5.67781L7.94214 5.73354C7.9375 5.72889 7.97697 5.79158 7.90499 5.86356L6.41901 7.34954L6.14038 7.60959L6.27041 7.98109C6.27041 7.98109 6.95303 9.80838 8.38793 11.176L8.51796 11.2874C9.89946 12.5482 11.5271 13.2378 11.5271 13.2378L11.8986 13.4049L13.6632 11.6403C13.7653 11.5382 13.7468 11.5382 13.8489 11.6403L16.2822 14.0736C16.3844 14.1758 16.3844 14.1386 16.2822 14.2408L14.4619 16.0611C14.1879 16.2956 13.8977 16.3444 13.5517 16.2283C12.2051 15.6989 9.58833 14.5496 7.25487 12.2161C4.90284 9.86411 3.67458 7.1963 3.22414 5.90071C3.13359 5.65924 3.1986 5.30167 3.40989 5.12057L3.44704 5.08342L5.24879 3.24451C5.29059 3.20968 5.3347 3.18879 5.37882 3.18879Z"
              fill="#111111"
            />
          </svg>
        </button>
      )}

      {resourceType === "person" && (
        <Dropdown
          Trigger={({ onClick }) => (
            <div className="dropdown-toggle">
              <button
                type="button"
                onClick={onClick}
                aria-haspopup="true"
                className="button is-outlined"
                aria-controls="dropdown-menu3"
              >
                <span>Actions</span>
                <span className="icon is-small">
                  <i className="fas fa-angle-down" aria-hidden="true" />
                </span>
              </button>
            </div>
          )}
          contentWrapperClassName="dropdown-menu profile-actions is-opened"
          Child={({ closeDropdown }) => (
            <div className="dropdown-content">
              {defaultEmail && (
                <a className="dropdown-item" title={defaultEmail.attributes.channel}>
                  Send email
                </a>
              )}
              {defaultPhone && (
                <a className="dropdown-item" title={getPhoneNumber()}>
                  Send a text
                </a>
              )}
              {canEnrich && (
                <a
                  onClick={() => {
                    closeDropdown();
                    enrich();
                  }}
                  className={`dropdown-item${enriching ? " disabled" : ""}`}
                >
                  {enriching ? "Enriching" : "Enrich person"}
                </a>
              )}
              <a className="dropdown-item">Unsubscribe</a>
            </div>
          )}
        />
      )}
    </div>
  );
};

Thumbnail.defaultProps = {
  defaultPhone: undefined,
  defaultEmail: undefined,
  clearbitData: undefined
};

Thumbnail.propTypes = {
  enrich: PropTypes.func.isRequired,
  enriching: PropTypes.bool.isRequired,
  canEnrich: PropTypes.bool.isRequired,
  resourceType: PropTypes.string.isRequired,
  defaultPhone: PropTypes.instanceOf(Object),
  defaultEmail: PropTypes.instanceOf(Object),
  clearbitData: PropTypes.instanceOf(Object),
  resource: PropTypes.instanceOf(Object).isRequired
};

export default Thumbnail;
