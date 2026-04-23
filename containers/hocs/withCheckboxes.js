import range from "lodash/range";
import rangeright from "lodash/rangeRight";
import { useState, useRef, useCallback } from "react";

import { isPresent } from "../../lib/object";

const INITIAL_STATE = {
  selectAll: false,
  checkedItems: new Map(),
  selectAllDbItems: false
};

const withCheckboxes = (WrappedComponent) => {
  const WithCheckboxes = (props) => {
    const lastClickedItemIndex = useRef(null);

    const [state, setState] = useState(INITIAL_STATE);

    const handleCheckBoxChange = useCallback((e, itemIds) => {
      const node = e.target;
      const { nativeEvent } = e;
      setState((currentState) => {
        const newCheckedItems = new Map(currentState.checkedItems);
        const currentIndex = parseInt(node.getAttribute("_index"), 10);
        let indexes = [currentIndex];
        if (nativeEvent.shiftKey && isPresent(lastClickedItemIndex.current)) {
          indexes =
            lastClickedItemIndex.current > currentIndex
              ? range(currentIndex, lastClickedItemIndex.current)
              : rangeright(lastClickedItemIndex.current, currentIndex + 1);
        }
        lastClickedItemIndex.current = currentIndex;

        const newState = { ...currentState };

        if (node.checked) {
          indexes.forEach((index) => {
            newCheckedItems.set(itemIds[index], true);
          });
          if (newCheckedItems.size === itemIds.length) {
            newState.selectAll = true;
          }
        } else {
          indexes.forEach((index) => {
            newCheckedItems.delete(itemIds[index]);
          });
          newState.selectAll = false;
        }

        newState.checkedItems = newCheckedItems;
        newState.selectAllDbItems = false;

        return newState;
      });
    }, []);

    const handleSelectAll = useCallback((e, itemIds) => {
      const node = e.target;
      setState((currentState) => {
        const newState = { ...currentState };
        const newCheckedItems = new Map();
        if (node.checked) {
          itemIds.forEach((id) => {
            newCheckedItems.set(id, true);
          });
        }
        newState.checkedItems = newCheckedItems;
        newState.selectAll = node.checked;
        newState.selectAllDbItems = false;

        return newState;
      });
    }, []);

    const handleSelectAllDbItems = useCallback((itemIds) => {
      setState((currentState) => {
        const newState = { ...currentState };
        const newCheckedItems = new Map();
        if (!currentState.selectAllDbItems) {
          itemIds.forEach((id) => {
            newCheckedItems.set(id, true);
          });
        }
        newState.checkedItems = newCheckedItems;
        newState.selectAll = !currentState.selectAllDbItems;
        newState.selectAllDbItems = !currentState.selectAllDbItems;

        return newState;
      });
    }, []);

    const getCheckedIds = useCallback(() => {
      const ids = [];
      state.checkedItems.forEach((_, key) => {
        ids.push(key);
      });
      return ids;
    }, [state.checkedItems]);

    const removeCheckedIds = useCallback((itemIds) => {
      setState((currentState) => {
        const newCheckedItems = new Map(currentState.checkedItems);
        itemIds.forEach((id) => {
          newCheckedItems.delete(id);
        });
        const newState = { ...currentState };
        newState.checkedItems = newCheckedItems;
        if (!newCheckedItems.size) newState.selectAll = false;

        return newState;
      });
    }, []);

    const resetCheckboxes = useCallback(() => {
      lastClickedItemIndex.current = null;
      setState(INITIAL_STATE);
    }, []);

    return (
      <WrappedComponent
        {...props}
        selectAll={state.selectAll}
        getCheckedIds={getCheckedIds}
        checkedItems={state.checkedItems}
        resetCheckboxes={resetCheckboxes}
        handleSelectAll={handleSelectAll}
        removeCheckedIds={removeCheckedIds}
        selectAllDbItems={state.selectAllDbItems}
        handleCheckBoxChange={handleCheckBoxChange}
        handleSelectAllDbItems={handleSelectAllDbItems}
      />
    );
  };

  return WithCheckboxes;
};

export default withCheckboxes;
