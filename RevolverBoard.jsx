import RevolverSlot from './RevolverSlot';

const RevolverBoard = ({ slots, onSlotClick, visitedSlots = [] }) => {
  return (
    <div className="relative w-72 h-72 md:w-96 md:h-96 mx-auto">
      {/* Slot 1 - Top */}
      <div className="absolute top-0 left-1/2 transform -translate-x-1/2">
        <RevolverSlot
          number={slots[0]}
          visited={visitedSlots.includes(0)}
          onClick={() => onSlotClick(0)}
        />
      </div>
      
      {/* Slot 2 - Top Right */}
      <div className="absolute top-[20%] right-[10%]">
        <RevolverSlot
          number={slots[1]}
          visited={visitedSlots.includes(1)}
          onClick={() => onSlotClick(1)}
        />
      </div>
      
      {/* Slot 3 - Bottom Right */}
      <div className="absolute bottom-[20%] right-[10%]">
        <RevolverSlot
          number={slots[2]}
          visited={visitedSlots.includes(2)}
          onClick={() => onSlotClick(2)}
        />
      </div>
      
      {/* Slot 4 - Bottom Left */}
      <div className="absolute bottom-[20%] left-[10%]">
        <RevolverSlot
          number={slots[3]}
          visited={visitedSlots.includes(3)}
          onClick={() => onSlotClick(3)}
        />
      </div>
      
      {/* Slot 5 - Top Left */}
      <div className="absolute top-[20%] left-[10%]">
        <RevolverSlot
          number={slots[4]}
          visited={visitedSlots.includes(4)}
          onClick={() => onSlotClick(4)}
        />
      </div>
      
      {/* Slot 6 - Bottom Center */}
      <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2">
        <RevolverSlot
          number={slots[5]}
          visited={visitedSlots.includes(5)}
          onClick={() => onSlotClick(5)}
        />
      </div>
      
      {/* Center decoration */}
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-16 h-16 rounded-full border-2 border-red-600 opacity-50"></div>
    </div>
  );
};

export default RevolverBoard;