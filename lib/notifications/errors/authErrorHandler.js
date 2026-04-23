import { updateError } from "../../../reducers/error/errorReducer";
import { openToastr } from "../../../reducers/toastrBox/toastrBoxReducer";

// ToDo what is this for?

const authErrorHandler = (response) => {
  window.DISTROBIRD_REDUX_STORE.dispatch(
    updateError({
      errorMessage: { id: response.id, detail: response.detail }
    })
  );

  window.DISTROBIRD_REDUX_STORE.dispatch(
    openToastr({
      errors: [
        {
          id: response.id,
          autoDismiss: true,
          resource: "errors",
          component: response.component,
          wrapperClassName: response.wrapperClassName
        }
      ]
    })
  );
};

export default authErrorHandler;
