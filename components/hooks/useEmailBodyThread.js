import PropTypes from "prop-types";
import { useDispatch } from "react-redux";
import { useState, useEffect } from "react";

import getBodyThread from "../../actions/emails/getBodyThread";

const useEmailBodyThread = ({ id, type }) => {
  const dispatch = useDispatch();

  const [loading, setLoading] = useState(true);
  const [response, setResponse] = useState({ content: "" });

  useEffect(() => {
    setLoading(true);
    dispatch(getBodyThread({ id, type }))
      .then((data) => {
        setResponse(data);
      })
      .catch()
      .finally(() => {
        setLoading(false);
      });
  }, [dispatch, id, type]);

  return { emailThread: response, loadingEmailThread: loading };
};

useEmailBodyThread.propTypes = {
  id: PropTypes.string.isRequired,
  type: PropTypes.string.isRequired
};

export default useEmailBodyThread;
