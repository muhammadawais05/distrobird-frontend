import * as authConstants from "../../constants/auth";

const updateAuth = (state, payload, options = {}) => {
  const auth = { ...state, ...options };
  ["user", "member", "organization"].forEach((resource) => {
    if (payload[resource]) {
      auth[resource] = { ...state[resource] };
      auth[resource].attributes = {
        ...auth[resource].attributes,
        ...payload[resource].attributes
      };
    }
  });
  return auth;
};

const authReducer = (state = authConstants.INITIAL_STATE, action) => {
  switch (action.type) {
    case authConstants.CREATING_USER:
      return { ...state, creatingUser: true };
    case authConstants.SIGNING_IN_USER:
      return { ...state, signingIn: true };
    case authConstants.SIGNING_OUT_USER:
      return { ...state, signingOut: true };
    case authConstants.ERROR_GENERATED:
      return { ...state, ...action.payload };

    case authConstants.CREATED_USER:
    case authConstants.SIGNED_IN_USER:
    case authConstants.ORGANIZATION_CREATED:
      return { ...action.payload };

    case authConstants.CREATING_ORGANIZATION:
      return { ...state, creatingOrg: true };
    case authConstants.UPDATING_ORGANIZATION:
      return { ...state, updatingOrg: true };
    case authConstants.ORGANIZATION_UPDATED:
      return updateAuth(state, action.payload, { updatingOrg: false });

    case authConstants.UPDATING_MEMBER:
      return { ...state, updatingMember: true };
    case authConstants.MEMBER_UPDATED:
      return updateAuth(state, action.payload, { updatingMember: false });

    case authConstants.UPDATE_AUTH:
      return updateAuth(state, action.payload);

    case authConstants.SIGN_IN_MODAL:
      return state.openModal ? state : { ...state, openModal: true }; // because several 401 requests could call this

    default:
      return state;
  }
};

export default authReducer;
