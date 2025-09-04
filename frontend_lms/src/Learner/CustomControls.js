import React, { useState } from 'react';



const CustomControls = () => {
  const [playing, setPlaying] = useState(false);
  const [volume, setVolume] = useState(0.5);

  const handlePlayPause = () => {
    setPlaying(!playing);
  };

  const handleVolumeChange = (e) => {
    setVolume(parseFloat(e.target.value));
  };

  return (
    <div>
      {/* Play/Pause button */}
      <button onClick={handlePlayPause}>{playing ? 'Pause' : 'Play'}</button>
      
      {/* Volume control */}
      <input
        type="range"
        min={0}
        max={1}
        step={0.01}
        value={volume}
        onChange={handleVolumeChange}
      />
    </div>
  );
};
export default CustomControls