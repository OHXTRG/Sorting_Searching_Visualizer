import {  useEffect } from "react";

import type { RefObject } from "react";

interface UseClickOutsideProps<T extends HTMLElement = HTMLElement> {
  ref: RefObject<T | null>;
  callback: () => void;
  dependency?: any[];
}

const useClickOutside = <T extends HTMLElement = HTMLElement>({
  ref,
  callback,
  dependency = [],
}: UseClickOutsideProps<T>) => {
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      // if click is outside the element
      if (ref.current && !ref.current.contains(event.target as Node)) {
        callback();
      }
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [ref, callback, ...dependency]);
};

export default useClickOutside;
