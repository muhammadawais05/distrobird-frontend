import pluralize from "pluralize";
import PropTypes from "prop-types";
import { connect } from "react-redux";
import { useState, useEffect, useCallback, useRef } from "react";

import { TYPERS } from "../../../constants/inbox";
import { omitObjectKey } from "../../../lib/object";
import { useTypersDispatchContext } from "../../../components/contexts/typers";
import usePubnubCallback from "../../../components/hooks/pubnub/usePubnubCallback";

const timeoutTime = 1500;

const TypingIndicator = ({ pubNub, memberId, conversationId }) => {
  const timeoutRef = useRef(null);
  const [typers, setTypers] = useState({});
  const typersDispatch = useTypersDispatchContext(); // NOTE: it's safe to remove or leave the dispatch as a deps since it's stable

  const channelName = `conversation-${conversationId}`;

  const startTimeout = useCallback(() => {
    clearTimeout(timeoutRef.current);
    timeoutRef.current = null;

    let hasData = false;
    const contactEventTypers = []; // to be removed

    setTypers((state) => {
      let noChange = true;
      const time = Date.now();
      const data = Object.entries(state).reduce((obj, [id, memberData]) => {
        if (time - memberData.time < timeoutTime) obj[id] = memberData;
        else {
          noChange = false; // todo do I ned this? cant i use hasData
          if (memberData.contactEventId) contactEventTypers.push(memberData);
        }
        return obj;
      }, {});
      hasData = !!Object.keys(data).length;
      return noChange ? state : data;
    });

    if (Object.keys(contactEventTypers).length) typersDispatch({ payload: contactEventTypers, type: "REMOVE" });

    if (hasData) timeoutRef.current = setTimeout(startTimeout, timeoutTime);
  }, [typersDispatch]);

  const onTypingEvent = useCallback(
    ({ action, payload }) => {
      // if (memberId === data.payload.memberId) return; // todo

      if (action === "on" && payload.firstName) {
        setTypers((state) => ({
          ...state,
          [payload.memberId]: { time: Date.now(), ...payload }
        }));

        if (payload.contactEventId) typersDispatch({ payload, type: "ADD" });

        if (timeoutRef.current === null) timeoutRef.current = setTimeout(startTimeout, timeoutTime);
      } else if (action === "off") {
        setTypers((state) => (Object.keys(state).length ? omitObjectKey(state, payload.memberId) : state));

        if (payload.contactEventId) typersDispatch({ payload: [payload], type: "REMOVE" });
      }
    },
    [startTimeout, typersDispatch]
  );

  // NOTE: this should run once on mount
  useEffect(() => {
    const ref = timeoutRef;
    return () => clearTimeout(ref.current);
  }, []);

  usePubnubCallback({
    callback: onTypingEvent,
    callbackKey: `${channelName}-${TYPERS}`
  });

  // TODO: possibly consider how we subscribe to state here.. should it be contactEvents row or from comments mount?
  useEffect(() => {
    pubNub.subscribe({ channels: [channelName] });
    return () => {
      pubNub.unsubscribe({ channels: [channelName] });
    };
  }, [pubNub, channelName]);

  const list = Object.values(typers).map((val) => val.firstName);

  return list.length > 0 ? (
    <div className="comments-reply-wrapper">
      <div className="conversation-typing-indicator">
        <div className="typing-indicator">
          <span />
          <span />
          <span />
        </div>
        <p>
          {list.join(", ")} {pluralize("is", list.length)} typing
        </p>
      </div>
    </div>
  ) : null;
};

TypingIndicator.propTypes = {
  memberId: PropTypes.string.isRequired,
  conversationId: PropTypes.string.isRequired,
  pubNub: PropTypes.instanceOf(Object).isRequired
};

const mapStateToProps = ({ pubNub: { pubNub } }) => ({ pubNub });

export default connect(mapStateToProps)(TypingIndicator);
