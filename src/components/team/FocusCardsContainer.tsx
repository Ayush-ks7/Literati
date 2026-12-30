import { useState, type ReactNode } from "react";

export interface FocusCardsContainerProps<T> {
  items: T[];
  renderItem: (
    item: T,
    index: number,
    isFocused: boolean,
    isBlurred: boolean,
    handlers: {
      onHover: () => void;
      onLeave: () => void;
      onSelect: () => void;
    },
  ) => ReactNode;
  className?: string;
  gridClassName?: string;
}

export function FocusCardsContainer<T extends { id: string }>({
  items,
  renderItem,
  className = "",
  gridClassName = "grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5",
}: FocusCardsContainerProps<T>) {
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  return (
    <div
      className={`relative w-full ${className}`}
      onMouseLeave={() => setHoveredId(null)}
    >
      <div className={gridClassName}>
        {items.map((item, index) => {
          const isFocused = hoveredId === item.id;
          const isBlurred = hoveredId !== null && hoveredId !== item.id;

          const handlers = {
            onHover: () => setHoveredId(item.id),
            onLeave: () => {
              if (hoveredId === item.id) setHoveredId(null);
            },
            onSelect: () =>
              setHoveredId((current) => (current === item.id ? null : item.id)),
          };

          return (
            <div key={item.id} className="h-full">
              {renderItem(item, index, isFocused, isBlurred, handlers)}
            </div>
          );
        })}
      </div>
    </div>
  );
}
