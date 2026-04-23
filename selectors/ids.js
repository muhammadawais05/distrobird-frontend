import { createSelector } from "reselect";

const EMPTY_ARRAY = [];

// data is object with resource id as key
const getData = data => data;

const makeGetIds = () =>
  createSelector(
    getData,
    data => (data ? Object.keys(data) : EMPTY_ARRAY)
  );

export default makeGetIds;
