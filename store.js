import { configureStore } from "@reduxjs/toolkit";

import reducers from "./reducers";

export default function initializeStore(axiosInstance = null) {
  const store = configureStore({
    reducer: reducers,
    middleware: (getDefaultMiddleware) =>
      getDefaultMiddleware({
        thunk: {
          extraArgument: axiosInstance ? { api: axiosInstance } : undefined
        },
        // NOTE: https://redux-toolkit.js.org/usage/usage-guide#working-with-non-serializable-data
        // TODO: consider fixing this later
        immutableCheck: false,
        serializableCheck: false
      })
  });

  return store;
}
