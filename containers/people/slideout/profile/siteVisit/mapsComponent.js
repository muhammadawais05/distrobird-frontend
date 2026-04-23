import PropTypes from "prop-types";
import { useMemo } from "react";
import { Map, Marker, GoogleApiWrapper } from "google-maps-react";

import CREDS from "../../../../../config/creds";

const GOOGLE_API_KEY = CREDS[process.env.NEXT_PUBLIC_STAGE].google.credentials.maps_api_key;

const DummyMap = () => (
  <div className="map-wrapper for-empty" style={{ background: "url(/images/map-placeholder.png)" }} />
);

const MapsComponent = ({ latitude, longitude }) => {
  const position = useMemo(() => {
    return { lat: latitude, lng: longitude };
  }, [latitude, longitude]);

  return (
    <>
      {longitude && latitude ? (
        <div className="map-wrapper" style={{ position: "relative" }}>
          <Map zoom={14} google={window.google} initialCenter={position}>
            <Marker position={position} />
          </Map>
        </div>
      ) : (
        <DummyMap />
      )}
    </>
  );
};

MapsComponent.defaultProps = {
  latitude: undefined,
  longitude: undefined
};

MapsComponent.propTypes = {
  latitude: PropTypes.string,
  longitude: PropTypes.string
};

export default GoogleApiWrapper({
  apiKey: GOOGLE_API_KEY,
  LoadingContainer: DummyMap
})(MapsComponent);
