import { createSelector } from "reselect";

const EMPTY_ARRAY = [];

// data is object with resource id as key
const getData = (data) => data;

const makeGetReversedIds = () => createSelector(getData, (data) => (data ? Object.keys(data).reverse() : EMPTY_ARRAY));

export default makeGetReversedIds;
