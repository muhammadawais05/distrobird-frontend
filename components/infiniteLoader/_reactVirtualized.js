/*****************************************
 *
 *
 * NOTE THIS IS LEFT HERE FOR REFERENCE
 *
 *
 **************************************/

// import PropTypes from "prop-types";
// import React, { createContext } from "react";
// import AutoSizer from "react-virtualized-auto-sizer";
// import { FixedSizeList as List } from "react-window";
// import InfiniteLoader from "react-window-infinite-loader";

// import EmptyState from "../empty";

// const HEADER_HEIGHT = 46;
// const OVERSCAN_ROW_COUNT = 7;
// const headerConfig = {
//   key: "header",
//   style: { top: 0, left: 0, width: "100%", height: HEADER_HEIGHT }
// };

// const isServer = typeof window === "undefined";

// const StickyListContext = createContext();
// StickyListContext.displayName = "StickyListContext";

// const StickyList = ({
//   type,
//   children,
//   setListRef,
//   headerRenderer,
//   noRowsRenderer,
//   infiniteLoaderRef,
//   ...rest
// }) => (
//   <StickyListContext.Provider value={{ headerRenderer, noRowsRenderer, type }}>
//     <List
//       {...rest}
//       ref={ref => {
//         infiniteLoaderRef(ref);
//         if (setListRef) setListRef(ref);
//       }}
//       className={`${type}-container`}
//     >
//       {children}
//     </List>
//   </StickyListContext.Provider>
// );

// StickyList.defaultProps = {
//   setListRef: undefined,
//   headerRenderer: undefined
// };

// StickyList.propTypes = {
//   setListRef: PropTypes.func,
//   headerRenderer: PropTypes.func,
//   type: PropTypes.string.isRequired,
//   children: PropTypes.func.isRequired,
//   noRowsRenderer: PropTypes.func.isRequired,
//   infiniteLoaderRef: PropTypes.func.isRequired
// };

// const InnerElement = ({ children, style, ...rest }) => (
//   <StickyListContext.Consumer>
//     {({ type, headerRenderer, noRowsRenderer }) => {
//       const newStyle = {
//         ...style,
//         height: style.height + (headerRenderer ? HEADER_HEIGHT : 0)
//       };

//       return (
//         <div
//           {...rest}
//           className={`${type}-inner ${children.length ? "" : "is-empty"}`}
//           style={newStyle}
//         >
//           {!!children.length && headerRenderer && headerRenderer(headerConfig)}
//           {!children.length && noRowsRenderer()}
//           {children}
//         </div>
//       );
//     }}
//   </StickyListContext.Consumer>
// );

// InnerElement.displayName = "InnerElement";
// InnerElement.propTypes = {
//   style: PropTypes.instanceOf(Object).isRequired,
//   children: PropTypes.instanceOf(Array).isRequired
// };

// // https://codesandbox.io/s/0mk3qwpl4l
// // https://bvaughn.github.io/forward-js-2017/#/34/0
// // https://github.com/bvaughn/react-window/issues/55
// const InfiniteScroller = ({
//   type,
//   loadMore,
//   itemSize,
//   onScroll,
//   skeleton,
//   setListRef,
//   resourceIds,
//   isReachingEnd,
//   isLoadingMore,
//   noRowsRenderer,
//   headerRenderer,
//   renderResourceRow
// }) => {
//   // Find the item at the specified index.
//   // In this case "data" is an Array that was passed to List as "itemData".
//   const itemKey = (index, data) =>
//     data[index] === undefined ? "loader" : data[index];

//   const rowCount = () =>
//     isReachingEnd ? resourceIds.length : resourceIds.length + 1;

//   const getMoreRows = () =>
//     Promise.resolve().then(() => (isLoadingMore ? undefined : loadMore()));

//   const isRowLoaded = index => isReachingEnd || index < resourceIds.length;

//   // Can optimize this with React.memo
//   const rowRenderer = ({ data, index, style }) => {
//     const newStyle = { ...style };

//     if (type === "table") newStyle.top = style.top + HEADER_HEIGHT;
//     else if (type === "item") {
//       newStyle.left = `calc(${style.left}px + 3rem)`;
//       newStyle.width = "calc(100% - 6rem)";
//       newStyle.top = `calc(${style.top}px + ${3 * (index + 1)}rem)`;
//     }

//     return data[index] !== undefined
//       ? renderResourceRow(index, data[index], newStyle)
//       : skeleton(1, newStyle); // TODO add loader key???
//   };

//   // This is a skeleton rendered on the server and client on initial data fetch
//   const waitingForData = () => (
//     <>
//       {headerRenderer && headerRenderer(headerConfig)}
//       {skeleton()}
//     </>
//   );

//   return (
//     <>
//       {isServer || (!resourceIds.length && !isReachingEnd) ? (
//         waitingForData()
//       ) : (
//         <InfiniteLoader
//           itemCount={rowCount()}
//           isItemLoaded={isRowLoaded}
//           loadMoreItems={getMoreRows}
//         >
//           {({ onItemsRendered, ref }) => (
//             <AutoSizer disableWidth>
//               {({ height }) => (
//                 <StickyList
//                   type={type}
//                   width="100%"
//                   height={height}
//                   itemKey={itemKey}
//                   itemSize={itemSize}
//                   onScroll={onScroll}
//                   itemCount={rowCount()}
//                   itemData={resourceIds}
//                   infiniteLoaderRef={ref}
//                   setListRef={setListRef}
//                   innerElementType={InnerElement}
//                   noRowsRenderer={noRowsRenderer}
//                   headerRenderer={headerRenderer}
//                   onItemsRendered={onItemsRendered}
//                   overscanCount={OVERSCAN_ROW_COUNT}
//                 >
//                   {rowRenderer}
//                 </StickyList>
//               )}
//             </AutoSizer>
//           )}
//         </InfiniteLoader>
//       )}
//     </>
//   );
// };

// InfiniteScroller.displayName = "InfiniteScroller";

// InfiniteScroller.defaultProps = {
//   itemSize: 57, // default for table type
//   type: "table", // or item, task
//   onScroll: undefined,
//   setListRef: undefined,
//   headerRenderer: undefined,
//   noRowsRenderer: () => <EmptyState type="default" />
// };

// InfiniteScroller.propTypes = {
//   type: PropTypes.string,
//   onScroll: PropTypes.func,
//   setListRef: PropTypes.func,
//   itemSize: PropTypes.number,
//   headerRenderer: PropTypes.func,
//   noRowsRenderer: PropTypes.func,
//   loadMore: PropTypes.func.isRequired,
//   skeleton: PropTypes.func.isRequired,
//   isReachingEnd: PropTypes.bool.isRequired,
//   isLoadingMore: PropTypes.bool.isRequired,
//   renderResourceRow: PropTypes.func.isRequired,
//   resourceIds: PropTypes.instanceOf(Array).isRequired
// };

// export default InfiniteScroller;

// // import React from "react";
// // import PropTypes from "prop-types";
// // import { List, AutoSizer, InfiniteLoader } from "react-virtualized";

// // // todo remove this in package.json
// // // import AutoSizer from "react-virtualized-auto-sizer";
// // // import { List } from "react-virtualized";
// // // import InfiniteLoader from "react-window-infinite-loader";

// // const OVERSCAN_ROW_COUNT = 7;

// // // https://codesandbox.io/s/0mk3qwpl4l
// // // https://bvaughn.github.io/forward-js-2017/#/34/0
// // // https://github.com/bvaughn/react-window/issues/55
// // const InfiniteScroller = ({
// //   cursor, // todo add to prop
// //   loadMore,
// //   onScroll,
// //   skeleton,
// //   setListRef,
// //   resourceIds,
// //   noRowsRenderer,
// //   isLoadingMore,
// //   renderResourceRow
// // }) => {
// //   console.log(resourceIds);
// //   console.log("12312312");
// //   const isReachingEnd = cursor === null;
// //   console.log(isReachingEnd);

// //   const rowCount = () => {
// //     console.log("3333333333");
// //     return !isReachingEnd ? resourceIds.length : resourceIds.length + 1;
// //   };

// //   const getMoreRows = () => {
// //     console.log("222222222222");
// //     Promise.resolve().then(() => (isLoadingMore ? undefined : loadMore()));
// //   };

// //   // const loadMoreRows = () => {
// //   //   // while data is loading, resolve any new request until the loading data returns
// //   //   if (this.loading) return Promise.resolve();
// //   //   this.loading = true;

// //   //   const { resourceLoader, resourceLoaderParams } = this.props;
// //   //   resourceLoaderParams.cursor = this.cursor;
// //   //   return resourceLoader(resourceLoaderParams).then(res => {
// //   //     // When errors occur on backend, res.meta is undefined. So reset cursor to the last known value.
// //   //     this.cursor = res.meta ? res.meta.cursor : this.cursor;
// //   //     this.loading = false;

// //   //     const { addToResource } = this.props;
// //   //     addToResource(res, false);
// //   //   });
// //   // };

// //   const isRowLoaded = ({ index }) => {
// //     console.log("55655555");
// //     return isReachingEnd || index < resourceIds.length;
// //   };

// //   // Can optimize this with React.memo
// //   const rowRenderer = ({ index, style }) => {
// //     console.log("aaaaa");
// //     const resourceId = resourceIds[index];
// //     return resourceId ? (
// //       renderResourceRow(index, resourceId, style)
// //     ) : (
// //       <div style={style} key="loader">
// //         Loading
// //       </div>
// //     );
// //   };

// //   // This is a skeleton rendered on the server and client on initial data fetch
// //   const waitingForData = () => (
// //     <>
// //       {headerRenderer && headerRenderer(headerConfig)}
// //       {skeleton()}
// //     </>
// //   );

// //   return (
// //     <>
// //       {/* {isServer || (!resourceIds.length && !isReachingEnd) ? (
// //         waitingForData()
// //       ) : ( */}
// //       555555
// //       <InfiniteLoader
// //         //ref={setLoaderRef}	 // todo add this back
// //         rowCount={resourceIds.length} //rowCount()}
// //         isRowLoaded={isRowLoaded}
// //         loadMoreRows={getMoreRows}
// //       >
// //         {({ onRowsRendered, registerChild }) => (
// //           <AutoSizer disableWidth>
// //             {({ height }) => (
// //               <List
// //                 width="100%"
// //                 height={height}
// //                 //itemKey={itemKey} // todo maybe remove
// //                 rowHeight={20} // make it 59
// //                 //onScroll={onScroll}
// //                 rowCount={resourceIds.length} // rowCount()}
// //                 ref={ref => {
// //                   //setListRef(ref);
// //                   registerChild(ref);
// //                 }}
// //                 rowRenderer={rowRenderer}
// //                 //noRowsRenderer={noRowsRenderer}
// //                 onRowsRendered={onRowsRendered}
// //                 overscanRowCount={OVERSCAN_ROW_COUNT}
// //               />
// //             )}
// //           </AutoSizer>
// //         )}
// //       </InfiniteLoader>
// //       {/* )} */}
// //     </>
// //   );
// // };

// // InfiniteScroller.displayName = "InfiniteScroller";

// // InfiniteScroller.defaultProps = {
// //   onScroll: undefined,
// //   setListRef: undefined,
// //   noRowsRenderer: () => <div>Empty State</div>
// // };

// // InfiniteScroller.propTypes = {
// //   onScroll: PropTypes.func,
// //   setListRef: PropTypes.func,
// //   noRowsRenderer: PropTypes.func,
// //   loadMore: PropTypes.func.isRequired,
// //   skeleton: PropTypes.func.isRequired,
// //   isLoadingMore: PropTypes.bool.isRequired,
// //   renderResourceRow: PropTypes.func.isRequired,
// //   resourceIds: PropTypes.instanceOf(Array).isRequired
// // };

// // export default InfiniteScroller;

// import autoBind from "auto-bind";
// import PropTypes from "prop-types";
// import React, { Component } from "react";
// import {
//   List,
//   AutoSizer,
//   InfiniteLoader,
//   CellMeasurer,
//   CellMeasurerCache
// } from "react-virtualized";

// // const THRESHOLD = 2;
// // const MINIMUM_BATCH_SIZE = 2;
// // const OVERSCAN_ROW_COUNT = 7;

// const isServer = typeof window === "undefined";

// const cache = new CellMeasurerCache({
//   defaultHeight: 30,
//   fixedWidth: true
//   //keyMapper // todo should i add this?
// });

// // Handles infinite scrolling via cursor pagination for index or show pages that have a list of items
// // Can be used for show pages that load a list of items Ex. Group and Segment Show
// // id in resourceLoaderParams is reserved for show pages (pages with a base object id)
// class VirtualizedInfiniteLoader extends Component {
//   constructor(props) {
//     super(props);
//     autoBind(this);
//     this.cursor = "";
//     this.loading = false;
//     this.counter = props.resourceIds.length; // todo remove
//     this.direction = "down";
//     this.indicesSum = 0;
//   }

//   componentDidMount() {
//     const { setCalculateRowHeight } = this.props;
//     setCalculateRowHeight?.(cache); // todo do I still need this???
//   }

//   onScroll() {
//     const { onScroll } = this.props;
//     if (onScroll) onScroll();
//   }

//   sleep(ms) {
//     return new Promise(resolve => setTimeout(resolve, ms));
//   }

//   // async loadMoreRows() {
//   //   // todo if loading in either direction prevent user from proceeding

//   //   console.log(
//   //     "load more 0 -------------------------------------",
//   //     this.direction
//   //   );

//   //   await this.sleep(1500);
//   //   const { addToResource, resourceIds } = this.props;

//   //   const obj = {};
//   //   Array(1)
//   //     .fill("yes")
//   //     .map((_, index) => {
//   //       obj[this.counter++] = Math.random()
//   //         .toString(36)
//   //         .slice(2);
//   //     });

//   //   console.log("load more");

//   //   return addToResource(obj, this.direction);
//   //   // while data is loading, resolve any new request until the loading data returns
//   //   // if (this.loading) return Promise.resolve();
//   //   // this.loading = true;

//   //   // const { resourceLoader, resourceLoaderParams } = this.props;
//   //   // resourceLoaderParams.cursor = this.cursor;
//   //   // return resourceLoader(resourceLoaderParams).then(res => {
//   //   //   // When errors occur on backend, res.meta is undefined. So reset cursor to the last known value.
//   //   //   this.cursor = res.meta ? res.meta.cursor : this.cursor;
//   //   //   this.loading = false;

//   //   //   const { addToResource } = this.props;
//   //   //   addToResource(res, false);
//   //   // });
//   // }

//   loadMoreRows() {
//     const { isLoadingMore, loadMore } = this.props;
//     // console.log(isLoadingMore, "loadMoreRows loadMoreRows loadMoreRows");
//     // console.log(isLoadingMore);
//     return Promise.resolve().then(() =>
//       isLoadingMore ? undefined : loadMore(this.direction)
//     );

//     // todo if loading in either direction prevent user from proceeding .. do i still need this?
//     // return addToResource(obj, this.direction); //todo
//     // todo -- while data is loading, resolve any new request until the loading data returns
//     // if (this.loading) return Promise.resolve();
//     // this.loading = true;

//     // const { resourceLoader, resourceLoaderParams } = this.props;
//     // resourceLoaderParams.cursor = this.cursor;
//     // return resourceLoader(resourceLoaderParams).then(res => {
//     //   // When errors occur on backend, res.meta is undefined. So reset cursor to the last known value.
//     //   this.cursor = res.meta ? res.meta.cursor : this.cursor;
//     //   this.loading = false;

//     //   const { addToResource } = this.props;
//     //   addToResource(res, false); //    return addToResource(obj, this.direction);
//     // });
//   }

//   isRowLoaded({ index }) {
//     const { resourceIds, isReachingEnd, direction } = this.props;
//     // console.log(
//     //   index,
//     //   "99999999999999999999999999",
//     //   isReachingEnd,
//     //   "isRowLoaded"
//     // );
//     // console.log(
//     //   index,
//     //   isReachingEnd,
//     //   "----------------------------------------------------------------------___PPPPP"
//     // );
//     //console.log(index, resourceIds.length);
//     //this.direction = "down";
//     //console.log("1321312312", resourceIds.length, index);
//     // this returns false if at end of item but we need somehow to get it to load more data
//     // if index is 0 and cursorForward said there is more data??
//     // && resourceIds.length < 39
//     /// need cursorForward and backward logic here........
//     let x = false;

//     // if (
//     //   (direction !== undefined &&
//     //     direction === this.direction &&
//     //     isReachingEnd) ||
//     //   (direction === undefined && isReachingEnd)
//     // ) {
//     //   x = true;
//     // } else if (index === 0 || index === resourceIds.length - 1) {
//     //   x = false;
//     // }

//     // todo add comment here
//     if (direction) {
//       if (
//         (direction === this.direction && isReachingEnd) ||
//         (index > 0 && index < resourceIds.length - 1)
//       ) {
//         x = true;
//       }
//       // } else if (isReachingEnd || index < resourceIds.length - 1) {
//     } else if (isReachingEnd || index < resourceIds.length) {
//       x = true;
//     }

//     //return this.isReachingEnd() || index < resourceIds.length;
//     // todo i need to implement a isReachingEnd here so it can stop
//     //return true; //  index < resourceIds.length;
//     // console.log(
//     //   index,
//     //   x,
//     //   isReachingEnd,
//     //   resourceIds.length,
//     //   direction,
//     //   meta,
//     //   this.direction,
//     //   "isRowLoaded ==++++++++++++++++++++++++++++++++++++++++"
//     // );
//     return x;
//   }

//   //  const isRowLoaded = index => isReachingEnd || index < resourceIds.length;

//   isReachingEnd() {
//     // todo if this.cursorForward === null or this.cursorBackward === null --- not sure about this

//     // i think is reachingEnd alone can be tested here but should be reset once we scroll up and have tossed some data out
//     // so scrolling down will have fetch new data

//     // but then how will scrolling up force a fetch...... maybe we handle this in isRowLoaded basically??

//     //this.cursor == null
//     // const { resourceIds } = this.props;
//     // return resourceIds.length > 39 ? true : false;
//     return this.props.isReachingEnd;
//   }

//   // To reset loader and fetched data. EX. When filters change
//   // "" means start from the top. if set to null, no new request will be made
//   resetCursor() {
//     this.cursor = "";
//   }

//   // this is called after data is loaded... so I could probably store references to cursorForward
//   // and cursorBackward to use in here
//   // todo i think it might be helpful to know the direction the user is scrolling??
//   // frankly speaking I don't think this will ever get to stop loading data so maybe
//   // just do length + 1?? unless maybe there really isnt that much data
//   // it appears I can leave this one as is and just handle scrolling up somewhere else

//   // per the stackoverflow example... i can do normal resourceIds.length and have index = 0 and last index fetch data
//   // use isRowloaded with cursor to force it to fetch data... then in row rendered, do same thing for last index as first index
//   // this lets me have a consistent code structure with fetching top or fetching bottom
//   rowCount() {
//     const { resourceIds, isReachingEnd } = this.props;
//     // return resourceIds.length + 1;
//     // console.log("12312321", isReachingEnd);
//     //return resourceIds.length;
//     return isReachingEnd ? resourceIds.length : resourceIds.length + 1;
//   }

//   rowRenderer({ index, style }) {
//     const { resourceIds, renderResourceRow } = this.props;
//     const resourceId = resourceIds[index];
//     if (index === 0) {
//       // todo this should be a conditional insert i think??? only if there is cursorForward
//       // todo this has height issues but should be resolved by dynamic height??
//       return (
//         <div key="top" style={style}>
//           <div key="loader">Loading</div>
//           {renderResourceRow(index, resourceId, {})}
//         </div>
//       );
//     } else if (resourceId) {
//       return renderResourceRow(index, resourceId, style);
//     } else {
//       return (
//         <div style={style} key="loader">
//           Loading
//         </div>
//       );
//     }
//   }

//   rowRenderer1({ index, isScrolling, key, parent, style }) {
//     // console.log(index, isScrolling, "indexz");
//     // const source // This comes from your list data
//     const { resourceIds, renderResourceRow, skeleton } = this.props;
//     // console.log(index, "index", resourceIds.length);
//     const resourceId = resourceIds[index];
//     // console.log(this.direction, resourceId, "resourceId");

//     return (
//       <CellMeasurer
//         key={key}
//         cache={cache}
//         columnIndex={0}
//         parent={parent}
//         rowIndex={index}
//       >
//         {({ measure, registerChild }) => {
//           // todo make measure _measure
//           // todo what is measure for?
//           // 'style' attribute required to position cell (within parent List)
//           {
//             /* <div ref={registerChild} style={style}>
//             <img
//               onLoad={measure}
//               src={source}
//             />
//           </div> */
//           }
//           let str = "";

//           {
//             /* if (
//             (index === 0 && resourceIds.length < 39) ||
//             index === resourceIds.length - 1
//           ) {
//             // todo this should be a conditional insert i think??? only if there is cursorForward
//             // todo need to remeasure upon loading previous data
//             str = (
//               <div key="top">
//                 <div key="loader">Loading</div>
//                 {renderResourceRow(index, resourceId, style, registerChild)}
//               </div>
//             );
//             str = renderResourceRow(index, resourceId, style, registerChild);
//           } else if (resourceId) {
//             str = renderResourceRow(index, resourceId, style, registerChild);
//           } else {
//             str = <div key="loader">Loading</div>;
//           } */
//           }

//           if (resourceId === undefined) {
//             // todo this should be a conditional insert i think??? only if there is cursorForward
//             // todo need to remeasure upon loading previous data

//             str = (
//               <div key="top">
//                 <div key="loader">Loading</div>
//                 {
//                   //renderResourceRow(index, resourceId, style, registerChild)
//                 }
//               </div>
//             );
//             str = (
//               <div
//                 key="loader"
//                 style={style}
//                 className="conversation-block unread"
//               >
//                 LOADINGGGGGGGG
//               </div>
//             );
//             str = skeleton(1, style);
//           } else if (resourceId) {
//             str = renderResourceRow(index, resourceId, style, registerChild);
//           }

//           return str;
//         }}
//       </CellMeasurer>
//     );
//   }

//   render() {
//     const {
//       setListRef,
//       setLoaderRef,
//       resourceIds,
//       isReachingEnd,
//       skeleton,
//       noRowsRenderer
//     } = this.props;

//     return isServer || (!resourceIds.length && !isReachingEnd) ? (
//       skeleton()
//     ) : (
//       <InfiniteLoader
//         ref={setLoaderRef}
//         //threshold={THRESHOLD}
//         rowCount={this.rowCount()}
//         isRowLoaded={this.isRowLoaded}
//         loadMoreRows={this.loadMoreRows}
//         //minimumBatchSize={MINIMUM_BATCH_SIZE}
//       >
//         {({ onRowsRendered, registerChild }) => (
//           <AutoSizer disableWidth>
//             {({ height }) => (
//               <List
//                 width={1}
//                 height={height}
//                 style={{
//                   width: "100%"
//                 }}
//                 containerStyle={{
//                   width: "100%",
//                   maxWidth: "100%"
//                 }}
//                 ref={ref => {
//                   setListRef(ref);
//                   registerChild(ref);
//                 }}
//                 overscanRowCount={2} // todo increase later
//                 onScroll={this.onScroll}
//                 rowCount={this.rowCount()}
//                 rowHeight={cache.rowHeight}
//                 rowRenderer={this.rowRenderer1}
//                 onRowsRendered={a => {
//                   // TODO I could ignore this if loading is true...?
//                   // todo  do I need isScrolling here? appears not? seems this is only called if you scroll or on inital load??
//                   // todo maybe i should let the parent determing the direction?? cos the default direction could be up or down actually
//                   //let direction = "newest"; // todo i could also send index

//                   // TODO WHAT ABOUT WHEN start and stop indexes are the same?????????????????

//                   // todo I could also call redux from here to update direction but I think that's not necessary and not good encapsulation

//                   const newIndicesSum = Object.values(a).reduce(
//                     (acc, val) => acc + val
//                   );

//                   if (newIndicesSum > this.indicesSum) {
//                     this.direction = "down";
//                   } else if (newIndicesSum < this.indicesSum) {
//                     this.direction = "up";
//                   }

//                   this.indicesSum = newIndicesSum;
//                   // console.log(
//                   //   a,
//                   //   this.direction,
//                   //   "l;ald;askdlsakdaslkdlaksldasll <<<<<<<<<<<<<<<<<<<<<<<<<<<<<"
//                   // );
//                   onRowsRendered(a);
//                 }}
//                 noRowsRenderer={noRowsRenderer}
//                 deferredMeasurementCache={cache}
//               />
//             )}
//           </AutoSizer>
//         )}
//       </InfiniteLoader>
//     );
//   }
// }

// VirtualizedInfiniteLoader.defaultProps = {
//   onScroll: undefined,
//   direction: undefined,
//   setLoaderRef: undefined
// };

// VirtualizedInfiniteLoader.propTypes = {
//   onScroll: PropTypes.func,
//   direction: PropTypes.string,
//   setLoaderRef: PropTypes.func,
//   loadMore: PropTypes.func.isRequired,
//   skeleton: PropTypes.func.isRequired,
//   setListRef: PropTypes.func.isRequired,
//   isReachingEnd: PropTypes.bool.isRequired,
//   isLoadingMore: PropTypes.bool.isRequired,
//   noRowsRenderer: PropTypes.func.isRequired,
//   renderResourceRow: PropTypes.func.isRequired,
//   resourceIds: PropTypes.instanceOf(Array).isRequired
// };

// export default VirtualizedInfiniteLoader;

// USED IN INBOX

// // import React from "react";
// // import PropTypes from "prop-types";
// // import { List, AutoSizer, InfiniteLoader } from "react-virtualized";

// // // todo remove this in package.json
// // // import AutoSizer from "react-virtualized-auto-sizer";
// // // import { List } from "react-virtualized";
// // // import InfiniteLoader from "react-window-infinite-loader";

// // const OVERSCAN_ROW_COUNT = 7;

// // // https://codesandbox.io/s/0mk3qwpl4l
// // // https://bvaughn.github.io/forward-js-2017/#/34/0
// // // https://github.com/bvaughn/react-window/issues/55
// // const InfiniteScroller = ({
// //   cursor, // todo add to prop
// //   loadMore,
// //   onScroll,
// //   skeleton,
// //   setListRef,
// //   resourceIds,
// //   noRowsRenderer,
// //   isLoadingMore,
// //   renderResourceRow
// // }) => {
// //   console.log(resourceIds);
// //   console.log("12312312");
// //   const isReachingEnd = cursor === null;
// //   console.log(isReachingEnd);

// //   const rowCount = () => {
// //     console.log("3333333333");
// //     return !isReachingEnd ? resourceIds.length : resourceIds.length + 1;
// //   };

// //   const getMoreRows = () => {
// //     console.log("222222222222");
// //     Promise.resolve().then(() => (isLoadingMore ? undefined : loadMore()));
// //   };

// //   // const loadMoreRows = () => {
// //   //   // while data is loading, resolve any new request until the loading data returns
// //   //   if (this.loading) return Promise.resolve();
// //   //   this.loading = true;

// //   //   const { resourceLoader, resourceLoaderParams } = this.props;
// //   //   resourceLoaderParams.cursor = this.cursor;
// //   //   return resourceLoader(resourceLoaderParams).then(res => {
// //   //     // When errors occur on backend, res.meta is undefined. So reset cursor to the last known value.
// //   //     this.cursor = res.meta ? res.meta.cursor : this.cursor;
// //   //     this.loading = false;

// //   //     const { addToResource } = this.props;
// //   //     addToResource(res, false);
// //   //   });
// //   // };

// //   const isRowLoaded = ({ index }) => {
// //     console.log("55655555");
// //     return isReachingEnd || index < resourceIds.length;
// //   };

// //   // Can optimize this with React.memo
// //   const rowRenderer = ({ index, style }) => {
// //     console.log("aaaaa");
// //     const resourceId = resourceIds[index];
// //     return resourceId ? (
// //       renderResourceRow(index, resourceId, style)
// //     ) : (
// //       <div style={style} key="loader">
// //         Loading
// //       </div>
// //     );
// //   };

// //   // This is a skeleton rendered on the server and client on initial data fetch
// //   const waitingForData = () => (
// //     <>
// //       {headerRenderer && headerRenderer(headerConfig)}
// //       {skeleton()}
// //     </>
// //   );

// //   return (
// //     <>
// //       {/* {isServer || (!resourceIds.length && !isReachingEnd) ? (
// //         waitingForData()
// //       ) : ( */}
// //       555555
// //       <InfiniteLoader
// //         //ref={setLoaderRef}	 // todo add this back
// //         rowCount={resourceIds.length} //rowCount()}
// //         isRowLoaded={isRowLoaded}
// //         loadMoreRows={getMoreRows}
// //       >
// //         {({ onRowsRendered, registerChild }) => (
// //           <AutoSizer disableWidth>
// //             {({ height }) => (
// //               <List
// //                 width="100%"
// //                 height={height}
// //                 //itemKey={itemKey} // todo maybe remove
// //                 rowHeight={20} // make it 59
// //                 //onScroll={onScroll}
// //                 rowCount={resourceIds.length} // rowCount()}
// //                 ref={ref => {
// //                   //setListRef(ref);
// //                   registerChild(ref);
// //                 }}
// //                 rowRenderer={rowRenderer}
// //                 //noRowsRenderer={noRowsRenderer}
// //                 onRowsRendered={onRowsRendered}
// //                 overscanRowCount={OVERSCAN_ROW_COUNT}
// //               />
// //             )}
// //           </AutoSizer>
// //         )}
// //       </InfiniteLoader>
// //       {/* )} */}
// //     </>
// //   );
// // };

// // InfiniteScroller.displayName = "InfiniteScroller";

// // InfiniteScroller.defaultProps = {
// //   onScroll: undefined,
// //   setListRef: undefined,
// //   noRowsRenderer: () => <div>Empty State</div>
// // };

// // InfiniteScroller.propTypes = {
// //   onScroll: PropTypes.func,
// //   setListRef: PropTypes.func,
// //   noRowsRenderer: PropTypes.func,
// //   loadMore: PropTypes.func.isRequired,
// //   skeleton: PropTypes.func.isRequired,
// //   isLoadingMore: PropTypes.bool.isRequired,
// //   renderResourceRow: PropTypes.func.isRequired,
// //   resourceIds: PropTypes.instanceOf(Array).isRequired
// // };

// // export default InfiniteScroller;

// import autoBind from "auto-bind";
// import PropTypes from "prop-types";
// import React, { Component } from "react";
// import {
//   List,
//   AutoSizer,
//   InfiniteLoader,
//   CellMeasurer,
//   CellMeasurerCache
// } from "react-virtualized";

// // const THRESHOLD = 2;
// // const MINIMUM_BATCH_SIZE = 2;
// // const OVERSCAN_ROW_COUNT = 7;

// const isServer = typeof window === "undefined";

// const cache = new CellMeasurerCache({
//   defaultHeight: 30,
//   fixedWidth: true
//   //keyMapper // todo should i add this?
// });

// // Handles infinite scrolling via cursor pagination for index or show pages that have a list of items
// // Can be used for show pages that load a list of items Ex. Group and Segment Show
// // id in resourceLoaderParams is reserved for show pages (pages with a base object id)
// class VirtualizedInfiniteLoader extends Component {
//   constructor(props) {
//     super(props);
//     autoBind(this);
//     this.cursor = "";
//     this.loading = false;
//     this.counter = props.resourceIds.length; // todo remove
//     this.direction = "down";
//     this.indicesSum = 0;
//   }

//   componentDidMount() {
//     const { setCalculateRowHeight } = this.props;
//     setCalculateRowHeight?.(cache); // todo do I still need this???
//   }

//   onScroll() {
//     const { onScroll } = this.props;
//     if (onScroll) onScroll();
//   }

//   sleep(ms) {
//     return new Promise(resolve => setTimeout(resolve, ms));
//   }

//   // async loadMoreRows() {
//   //   // todo if loading in either direction prevent user from proceeding

//   //   console.log(
//   //     "load more 0 -------------------------------------",
//   //     this.direction
//   //   );

//   //   await this.sleep(1500);
//   //   const { addToResource, resourceIds } = this.props;

//   //   const obj = {};
//   //   Array(1)
//   //     .fill("yes")
//   //     .map((_, index) => {
//   //       obj[this.counter++] = Math.random()
//   //         .toString(36)
//   //         .slice(2);
//   //     });

//   //   console.log("load more");

//   //   return addToResource(obj, this.direction);
//   //   // while data is loading, resolve any new request until the loading data returns
//   //   // if (this.loading) return Promise.resolve();
//   //   // this.loading = true;

//   //   // const { resourceLoader, resourceLoaderParams } = this.props;
//   //   // resourceLoaderParams.cursor = this.cursor;
//   //   // return resourceLoader(resourceLoaderParams).then(res => {
//   //   //   // When errors occur on backend, res.meta is undefined. So reset cursor to the last known value.
//   //   //   this.cursor = res.meta ? res.meta.cursor : this.cursor;
//   //   //   this.loading = false;

//   //   //   const { addToResource } = this.props;
//   //   //   addToResource(res, false);
//   //   // });
//   // }

//   loadMoreRows() {
//     const { isLoadingMore, loadMore } = this.props;
//     // console.log(isLoadingMore, "loadMoreRows loadMoreRows loadMoreRows");
//     // console.log(isLoadingMore);
//     return Promise.resolve().then(() =>
//       isLoadingMore ? undefined : loadMore(this.direction)
//     );

//     // todo if loading in either direction prevent user from proceeding .. do i still need this?
//     // return addToResource(obj, this.direction); //todo
//     // todo -- while data is loading, resolve any new request until the loading data returns
//     // if (this.loading) return Promise.resolve();
//     // this.loading = true;

//     // const { resourceLoader, resourceLoaderParams } = this.props;
//     // resourceLoaderParams.cursor = this.cursor;
//     // return resourceLoader(resourceLoaderParams).then(res => {
//     //   // When errors occur on backend, res.meta is undefined. So reset cursor to the last known value.
//     //   this.cursor = res.meta ? res.meta.cursor : this.cursor;
//     //   this.loading = false;

//     //   const { addToResource } = this.props;
//     //   addToResource(res, false); //    return addToResource(obj, this.direction);
//     // });
//   }

//   isRowLoaded({ index }) {
//     const { resourceIds, isReachingEnd, direction } = this.props;
//     // console.log(
//     //   index,
//     //   "99999999999999999999999999",
//     //   isReachingEnd,
//     //   "isRowLoaded"
//     // );
//     // console.log(
//     //   index,
//     //   isReachingEnd,
//     //   "----------------------------------------------------------------------___PPPPP"
//     // );
//     //console.log(index, resourceIds.length);
//     //this.direction = "down";
//     //console.log("1321312312", resourceIds.length, index);
//     // this returns false if at end of item but we need somehow to get it to load more data
//     // if index is 0 and cursorForward said there is more data??
//     // && resourceIds.length < 39
//     /// need cursorForward and backward logic here........
//     let x = false;

//     // if (
//     //   (direction !== undefined &&
//     //     direction === this.direction &&
//     //     isReachingEnd) ||
//     //   (direction === undefined && isReachingEnd)
//     // ) {
//     //   x = true;
//     // } else if (index === 0 || index === resourceIds.length - 1) {
//     //   x = false;
//     // }

//     // todo add comment here
//     if (direction) {
//       if (
//         (direction === this.direction && isReachingEnd) ||
//         (index > 0 && index < resourceIds.length - 1)
//       ) {
//         x = true;
//       }
//       // } else if (isReachingEnd || index < resourceIds.length - 1) {
//     } else if (isReachingEnd || index < resourceIds.length) {
//       x = true;
//     }

//     //return this.isReachingEnd() || index < resourceIds.length;
//     // todo i need to implement a isReachingEnd here so it can stop
//     //return true; //  index < resourceIds.length;
//     // console.log(
//     //   index,
//     //   x,
//     //   isReachingEnd,
//     //   resourceIds.length,
//     //   direction,
//     //   meta,
//     //   this.direction,
//     //   "isRowLoaded ==++++++++++++++++++++++++++++++++++++++++"
//     // );
//     return x;
//   }

//   //  const isRowLoaded = index => isReachingEnd || index < resourceIds.length;

//   isReachingEnd() {
//     // todo if this.cursorForward === null or this.cursorBackward === null --- not sure about this

//     // i think is reachingEnd alone can be tested here but should be reset once we scroll up and have tossed some data out
//     // so scrolling down will have fetch new data

//     // but then how will scrolling up force a fetch...... maybe we handle this in isRowLoaded basically??

//     //this.cursor == null
//     // const { resourceIds } = this.props;
//     // return resourceIds.length > 39 ? true : false;
//     return this.props.isReachingEnd;
//   }

//   // To reset loader and fetched data. EX. When filters change
//   // "" means start from the top. if set to null, no new request will be made
//   resetCursor() {
//     this.cursor = "";
//   }

//   // this is called after data is loaded... so I could probably store references to cursorForward
//   // and cursorBackward to use in here
//   // todo i think it might be helpful to know the direction the user is scrolling??
//   // frankly speaking I don't think this will ever get to stop loading data so maybe
//   // just do length + 1?? unless maybe there really isnt that much data
//   // it appears I can leave this one as is and just handle scrolling up somewhere else

//   // per the stackoverflow example... i can do normal resourceIds.length and have index = 0 and last index fetch data
//   // use isRowloaded with cursor to force it to fetch data... then in row rendered, do same thing for last index as first index
//   // this lets me have a consistent code structure with fetching top or fetching bottom
//   rowCount() {
//     const { resourceIds, isReachingEnd } = this.props;
//     // return resourceIds.length + 1;
//     // console.log("12312321", isReachingEnd);
//     //return resourceIds.length;
//     return isReachingEnd ? resourceIds.length : resourceIds.length + 1;
//   }

//   rowRenderer({ index, style }) {
//     const { resourceIds, renderResourceRow } = this.props;
//     const resourceId = resourceIds[index];
//     if (index === 0) {
//       // todo this should be a conditional insert i think??? only if there is cursorForward
//       // todo this has height issues but should be resolved by dynamic height??
//       return (
//         <div key="top" style={style}>
//           <div key="loader">Loading</div>
//           {renderResourceRow(index, resourceId, {})}
//         </div>
//       );
//     } else if (resourceId) {
//       return renderResourceRow(index, resourceId, style);
//     } else {
//       return (
//         <div style={style} key="loader">
//           Loading
//         </div>
//       );
//     }
//   }

//   rowRenderer1({ index, isScrolling, key, parent, style }) {
//     // console.log(index, isScrolling, "indexz");
//     // const source // This comes from your list data
//     const { resourceIds, renderResourceRow, skeleton } = this.props;
//     // console.log(index, "index", resourceIds.length);
//     const resourceId = resourceIds[index];
//     // console.log(this.direction, resourceId, "resourceId");

//     return (
//       <CellMeasurer
//         key={key}
//         cache={cache}
//         columnIndex={0}
//         parent={parent}
//         rowIndex={index}
//       >
//         {({ measure, registerChild }) => {
//           // todo make measure _measure
//           // todo what is measure for?
//           // 'style' attribute required to position cell (within parent List)
//           {
//             /* <div ref={registerChild} style={style}>
//             <img
//               onLoad={measure}
//               src={source}
//             />
//           </div> */
//           }
//           let str = "";

//           {
//             /* if (
//             (index === 0 && resourceIds.length < 39) ||
//             index === resourceIds.length - 1
//           ) {
//             // todo this should be a conditional insert i think??? only if there is cursorForward
//             // todo need to remeasure upon loading previous data
//             str = (
//               <div key="top">
//                 <div key="loader">Loading</div>
//                 {renderResourceRow(index, resourceId, style, registerChild)}
//               </div>
//             );
//             str = renderResourceRow(index, resourceId, style, registerChild);
//           } else if (resourceId) {
//             str = renderResourceRow(index, resourceId, style, registerChild);
//           } else {
//             str = <div key="loader">Loading</div>;
//           } */
//           }

//           if (resourceId === undefined) {
//             // todo this should be a conditional insert i think??? only if there is cursorForward
//             // todo need to remeasure upon loading previous data

//             str = (
//               <div key="top">
//                 <div key="loader">Loading</div>
//                 {
//                   //renderResourceRow(index, resourceId, style, registerChild)
//                 }
//               </div>
//             );
//             str = (
//               <div
//                 key="loader"
//                 style={style}
//                 className="conversation-block unread"
//               >
//                 LOADINGGGGGGGG
//               </div>
//             );
//             str = skeleton(1, style);
//           } else if (resourceId) {
//             str = renderResourceRow(index, resourceId, style, registerChild);
//           }

//           return str;
//         }}
//       </CellMeasurer>
//     );
//   }

//   render() {
//     const {
//       setListRef,
//       setLoaderRef,
//       resourceIds,
//       isReachingEnd,
//       skeleton,
//       noRowsRenderer
//     } = this.props;

//     return isServer || (!resourceIds.length && !isReachingEnd) ? (
//       skeleton()
//     ) : (
//       <InfiniteLoader
//         ref={setLoaderRef}
//         //threshold={THRESHOLD}
//         rowCount={this.rowCount()}
//         isRowLoaded={this.isRowLoaded}
//         loadMoreRows={this.loadMoreRows}
//         //minimumBatchSize={MINIMUM_BATCH_SIZE}
//       >
//         {({ onRowsRendered, registerChild }) => (
//           <AutoSizer disableWidth>
//             {({ height }) => (
//               <List
//                 width={1}
//                 height={height}
//                 style={{
//                   width: "100%"
//                 }}
//                 containerStyle={{
//                   width: "100%",
//                   maxWidth: "100%"
//                 }}
//                 ref={ref => {
//                   setListRef(ref);
//                   registerChild(ref);
//                 }}
//                 overscanRowCount={2} // todo increase later
//                 onScroll={this.onScroll}
//                 rowCount={this.rowCount()}
//                 rowHeight={cache.rowHeight}
//                 rowRenderer={this.rowRenderer1}
//                 onRowsRendered={a => {
//                   // TODO I could ignore this if loading is true...?
//                   // todo  do I need isScrolling here? appears not? seems this is only called if you scroll or on inital load??
//                   // todo maybe i should let the parent determing the direction?? cos the default direction could be up or down actually
//                   //let direction = "newest"; // todo i could also send index

//                   // TODO WHAT ABOUT WHEN start and stop indexes are the same?????????????????

//                   // todo I could also call redux from here to update direction but I think that's not necessary and not good encapsulation

//                   const newIndicesSum = Object.values(a).reduce(
//                     (acc, val) => acc + val
//                   );

//                   if (newIndicesSum > this.indicesSum) {
//                     this.direction = "down";
//                   } else if (newIndicesSum < this.indicesSum) {
//                     this.direction = "up";
//                   }

//                   this.indicesSum = newIndicesSum;
//                   // console.log(
//                   //   a,
//                   //   this.direction,
//                   //   "l;ald;askdlsakdaslkdlaksldasll <<<<<<<<<<<<<<<<<<<<<<<<<<<<<"
//                   // );
//                   onRowsRendered(a);
//                 }}
//                 noRowsRenderer={noRowsRenderer}
//                 deferredMeasurementCache={cache}
//               />
//             )}
//           </AutoSizer>
//         )}
//       </InfiniteLoader>
//     );
//   }
// }

// VirtualizedInfiniteLoader.defaultProps = {
//   onScroll: undefined,
//   direction: undefined,
//   setLoaderRef: undefined
// };

// VirtualizedInfiniteLoader.propTypes = {
//   onScroll: PropTypes.func,
//   direction: PropTypes.string,
//   setLoaderRef: PropTypes.func,
//   loadMore: PropTypes.func.isRequired,
//   skeleton: PropTypes.func.isRequired,
//   setListRef: PropTypes.func.isRequired,
//   isReachingEnd: PropTypes.bool.isRequired,
//   isLoadingMore: PropTypes.bool.isRequired,
//   noRowsRenderer: PropTypes.func.isRequired,
//   renderResourceRow: PropTypes.func.isRequired,
//   resourceIds: PropTypes.instanceOf(Array).isRequired
// };

// export default VirtualizedInfiniteLoader;
