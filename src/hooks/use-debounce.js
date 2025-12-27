import { useState, useEffect } from 'react';

// ----------------------------------------------------------------------

// export function useDebounce(value, delay = 500) {
//   const [debouncedValue, setDebouncedValue] = useState(value);

//   const debounceHandler = useCallback(() => {
//     const handler = setTimeout(() => {
//       setDebouncedValue(value);
//     }, delay);

//     return () => {
//       clearTimeout(handler);
//     };
//   }, [value, delay]);

//   useEffect(() => {
//     debounceHandler();
//   }, [debounceHandler]);

//   const memoizedValue = useMemo(() => debouncedValue, [debouncedValue]);

//   return memoizedValue;
// }

export function useDebounce(value, delay = 500) {
  const [debouncedValue, setDebouncedValue] = useState(value);

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    // Clear timeout on value or delay change
    return () => {
      clearTimeout(handler);
    };
  }, [value, delay]);

  return debouncedValue;
}
