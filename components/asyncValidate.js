import PropTypes from "prop-types";
import { useState } from "react";

// Just a thin wrapper for async validations
const AsyncValidate = ({
  render,
  setOnAsyncValidation,
  setAsyncValidatingState
}) => {
  const [asyncState, setAsyncState] = useState({
    asyncValidating: false,
    asyncErrorMessage: "",
    asyncValidatingMessage: "",
    hasDisplayedAsyncMessage: false
  });

  setAsyncValidatingState(asyncState.asyncValidating);

  const onAsyncValidation = ({
    asyncValidating,
    asyncErrorMessage = "",
    asyncWarningMessage = "",
    asyncValidatingMessage = ""
  }) => {
    setAsyncState({
      asyncValidating,
      asyncErrorMessage,
      asyncWarningMessage,
      asyncValidatingMessage,
      hasDisplayedAsyncMessage:
        asyncErrorMessage.length || asyncValidatingMessage.length
    });
  };

  if (setOnAsyncValidation) setOnAsyncValidation(onAsyncValidation);

  return render({ ...asyncState, onAsyncValidation });
};

AsyncValidate.defaultProps = {
  setOnAsyncValidation: undefined
};

AsyncValidate.propTypes = {
  render: PropTypes.func.isRequired,
  setOnAsyncValidation: PropTypes.func,
  setAsyncValidatingState: PropTypes.func.isRequired
};

export default AsyncValidate;
