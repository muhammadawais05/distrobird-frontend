import PropTypes from "prop-types";

const MergeContactBody = ({
  auth,
  Stage,
  online,
  people,
  channels,
  setPeople,
  setChannels,
  displayValue
}) => (
  <section className="form-body">
    <Stage
      auth={auth}
      online={online}
      people={people}
      channels={channels}
      setPeople={setPeople}
      setChannels={setChannels}
      displayValue={displayValue}
    />
  </section>
);

MergeContactBody.propTypes = {
  online: PropTypes.bool.isRequired,
  setPeople: PropTypes.func.isRequired,
  setChannels: PropTypes.func.isRequired,
  displayValue: PropTypes.func.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  Stage: PropTypes.instanceOf(Object).isRequired,
  people: PropTypes.instanceOf(Object).isRequired,
  channels: PropTypes.instanceOf(Object).isRequired
};

export default MergeContactBody;
