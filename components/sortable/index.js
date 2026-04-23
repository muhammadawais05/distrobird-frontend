import PropTypes from "prop-types";
import { DndProvider } from "react-dnd";
import { useCallback } from "react";
import { HTML5Backend } from "react-dnd-html5-backend";

import Item from "./item";

const Sortable = ({ uniqueKey, items, setItems, renderItem }) => {
  const moveItem = useCallback(
    (startIndex, endIndex) => {
      const newItems = [...items];
      const [removed] = newItems.splice(startIndex, 1);
      newItems.splice(endIndex, 0, removed);
      setItems(newItems);
    },
    [items, setItems]
  );

  return (
    <DndProvider backend={HTML5Backend}>
      {items.map((item, index) => (
        <Item
          item={item}
          index={index}
          moveItem={moveItem}
          key={item[uniqueKey]}
          renderItem={renderItem}
          id={`${item[uniqueKey]}`}
        />
      ))}
    </DndProvider>
  );
};

Sortable.propTypes = {
  setItems: PropTypes.func.isRequired,
  renderItem: PropTypes.func.isRequired,
  uniqueKey: PropTypes.string.isRequired,
  items: PropTypes.instanceOf(Array).isRequired
};

export default Sortable;
