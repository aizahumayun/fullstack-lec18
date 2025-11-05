import React, { useState } from "react";
import type { CardType } from "../types/types";

interface CardComponentProps {
  data: CardType;
  setNum: React.Dispatch<React.SetStateAction<number>>;
}

const CardComponent = ({ data, setNum }: CardComponentProps) => {
  const [localData, setLocalData] = useState<CardType>(data);

  const increment = () => {
    setLocalData((prev) => ({ ...prev, count: prev.count + 1 }));
    setNum((prev) => prev + 1);
  };

  return (
    <div className="h-25 w-30 border-2 flex flex-col items-center justify-center rounded-md">
      <h1>{localData.count}</h1>
      <button className="bg-pink-300 p-2 rounded-md" onClick={increment}>
        Increment
      </button>
    </div>
  );
};

export default CardComponent;
