import { useState, useEffect } from 'react';
import { getSecondsToMidnight } from '../utils/helpers';

// Сколько секунд осталось до конца дня.
// Время берётся из часов, поэтому таймер не сбрасывается при переходе между страницами.
export function useDiscountTimer() {
  const [seconds, setSeconds] = useState(getSecondsToMidnight);

  useEffect(() => {
    const interval = setInterval(() => setSeconds(getSecondsToMidnight()), 1000);
    return () => clearInterval(interval);
  }, []);

  return seconds;
}
