/* eslint-disable */
import React, { useRef, useState } from 'react';
import ReactPlayer from 'react-player';

const VideoPlayer = (props) => {
  const { url } = props;
  const [played, setPlayed] = useState(0);
  const [minutesWatched, setMinutesWatched] = useState(0);
  const [completed, setCompleted] = useState(false);

  const videoRef = useRef<ReactPlayer>(null)
// const [played, setPlayed] = useState(0)
  const handleProgress = progress => {
    // Update user's watch time whenever the video progresses
    if (progress.played === 1) {
      // If the video has been fully watched
      setCompleted(true); // Set completion status to true
    }
    setMinutesWatched(progress.playedSeconds / 60);
    console.log("Watching video...", minutesWatched);
  };

  const handleSeek = () => {
    if (completed) {
      // If the current video has been completed
      const currentTime = videoRef.current.getCurrentTime();
      console.log("🚀 ~ handleSeek ~ currentTime:", currentTime)
      const played = videoRef.current.getCurrentTime();
      if (currentTime > played) {
        // If the user tries to seek ahead
        videoRef.current.seekTo(played); // Seek back to the last watched position
      }
    }
  };

  return (
    <div style={{ position: 'relative', paddingTop: '56.25%' }}>
      <ReactPlayer
        url={url}
        width='100%'
        height='100%'
        controls
        playing={true}
        muted={true}
        style={{ position: 'absolute', top: 0, left: 0 }}
        onProgress={handleProgress}
        onSeek={handleSeek}
    //     onSeek={() => {
    //       videoRef.current.getCurrentTime() > played &&
    //       videoRef.current.seekTo(played)
    // }}
        // onProgress={(progress) => {
        //   setPlayed(progress.playedSeconds);
        // }}
      />
    </div>
  );
};

export default VideoPlayer;