import React, { useState, useEffect } from 'react';

const CountdownTimer = ({ startTimer, setStartTimer }) => {
  const [seconds, setSeconds] = useState(7);

  useEffect(() => {
    let interval = null;

    if (startTimer) {
      interval = setInterval(() => {
        setSeconds((prevSeconds) => prevSeconds - 1);
      }, 1000);
    }

    return () => clearInterval(interval);
  }, [startTimer]);

  useEffect(() => {
    if(seconds == 0){
      setStartTimer(false)
    }
  }, [seconds]);

  const formatTime = (time) => {
    const minutes = Math.floor(time / 60);
    const seconds = time % 60;

    const formattedMinutes = minutes.toString().padStart(2, '0');
    const formattedSeconds = seconds.toString().padStart(2, '0');

    return `${formattedMinutes}:${formattedSeconds}`;
  };

  return (
    <div>
      {startTimer && seconds > 0 && (
        <span style={{fontFamily: 'Optimistic Text Normal'}} className='text-[15px] text-[#5d6c7b] font-[600]'>{formatTime(seconds)}</span>
      )}
    </div>
  );
};

export default CountdownTimer;