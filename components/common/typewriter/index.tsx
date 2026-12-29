"use client";

import { useState, useEffect } from "react";
import Styles from "./styles.module.css";

interface TypeWriterI {
  content: string;
  speed: number;
}
const TypeWriter = ({ content, speed }: TypeWriterI) => {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    /*Create a new setInterval and store its id*/
    const animKey = setInterval(() => {
      setIndex((currentIndex) => {
        /*This setState function will set the index
        to index+1 if there is more content otherwise
        it will destroy this animation*/
        if (currentIndex >= content.length - 1) {
          clearInterval(animKey);
          return currentIndex;
        }
        return currentIndex + 1;
      });
    }, speed);

    return () => clearInterval(animKey);
  }, [content.length, speed]);

  const displayedContent = content.slice(0, index + 1);

  return <pre className={Styles["type-writer"]}>{displayedContent}</pre>;
};

export default TypeWriter;
