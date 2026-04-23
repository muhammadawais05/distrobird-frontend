import PropTypes from "prop-types";
import { useCallback, useMemo } from "react";

import Dropdown from "../../../../../components/dropdowns/dropdown";

const FromTo = ({ form, sources, channels }) => {
  const { source, channel } = form.getState().values;

  const invalid = !source?.[0]?.id || !(channel?.length > 0);

  const renderRow = useCallback(
    (type, id, isChecked, text) => (
      <a onClick={() => form.change(type, [{ id }])} className={`dropdown-item${isChecked ? " is-active" : ""}`}>
        <div className="level">
          <div className="level-left">
            <div className="level-item">{text}</div>
          </div>
          <div className="level-right">
            <div className="level-item">{isChecked && <i className="fas fa-check fa-sm" />}</div>
          </div>
        </div>
      </a>
    ),
    [form]
  );

  // NOTE: it is possible for a preselected channel to not exist if the customer's number has changed
  const channelsAry = useMemo(
    () =>
      Object.values(channels).map((c) =>
        renderRow("channel", c.id, c.id === channel?.[0]?.id, c.attributes.data.national_format || c.attributes.channel)
      ),
    [channel, channels, renderRow]
  );

  const sourcesAry = useMemo(
    () =>
      Object.values(sources).map((n) =>
        renderRow("source", n.id, n.id === source?.[0]?.id, n.attributes.friendly_name || n.attributes.source)
      ),
    [renderRow, source, sources]
  );

  const renderChild = useCallback(
    () => (
      <div className="dropdown-content">
        <div className="dropdown-menu-body">
          <div className="dropdown-item head">
            <div className="level">
              <div className="level-left">
                <div className="level-item filter-type">From</div>
              </div>
            </div>
          </div>
          {sourcesAry}
          <div className="dropdown-item head">
            <div className="level">
              <div className="level-left">
                <div className="level-item filter-type">To</div>
              </div>
            </div>
          </div>
          {channelsAry}
        </div>
      </div>
    ),
    [channelsAry, sourcesAry]
  );

  const renderTrigger = useCallback(
    ({ open, onClick }) => (
      <a
        onClick={onClick}
        aria-haspopup="true"
        aria-controls="dropdown-menu3"
        className={`dropdown-trigger channel-switcher ${invalid ? "has-error" : ""}`}
      >
        <span className="dropdown-text">
          From/To:
          {!open && invalid && <span className="">Click here to select a number</span>}
        </span>
        <span className="icon is-small">
          <i className="fas fa-angle-down" aria-hidden="true" />
        </span>
      </a>
    ),
    [invalid]
  );

  return (
    <div className="level-item">
      <div className="dropdown is-up">
        <Dropdown
          Child={renderChild}
          Trigger={renderTrigger}
          contentWrapperClassName="dropdown-menu channel-switcher-menu is-dark is-opened"
        />
      </div>
    </div>
  );
};

FromTo.propTypes = {
  form: PropTypes.instanceOf(Object).isRequired,
  sources: PropTypes.instanceOf(Object).isRequired,
  channels: PropTypes.instanceOf(Object).isRequired
};

export default FromTo;
