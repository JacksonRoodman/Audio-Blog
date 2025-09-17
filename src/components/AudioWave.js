"use client";
import { useEffect, useRef, useState } from "react";
import WaveSurfer from "wavesurfer.js";
import { BsSkipBackward, BsSkipForward, BsFillStopFill, BsFillPlayFill } from "react-icons/bs";

export default function AudioWave({ link }) {
  const containerRef = useRef(null);
  const wsRef = useRef(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (!containerRef.current) return;

    const ws = WaveSurfer.create({
      container: containerRef.current,
      waveColor: "#34374B",
      progressColor: "#F90",
      url: link,
      dragToSeek: true,
      height: 60,
      hideScrollbar: true,
      normalize: true,
      barGap: 1,
      barHeight: 20,
      barRadius: 20,
      barWidth: 5,
    });

    wsRef.current = ws;
    ws.on("ready", () => setReady(true));

    return () => {
      ws.destroy();
      wsRef.current = null;
      setReady(false);
    };
  }, [link]);

  const handleStop = () => wsRef.current?.stop();

  const handlePlayPause = () => wsRef.current?.playPause();

  const skipBy = (sec) => {
    const ws = wsRef.current;
    if (!ws) return;
    const t = Math.min(Math.max(0, ws.getCurrentTime() + sec), ws.getDuration());
    ws.setTime(t);
  };
  const handleSkipForward = () => skipBy(2);
  const handleSkipBackward = () => skipBy(-2);

  return (
    <div className="waveContainer">
      <div ref={containerRef} style={{ width: "min(600px, 35vw)", height: 60 }} />
      <div className="wavesurferControls">
        <button onClick={handleSkipBackward} disabled={!ready}><BsSkipBackward/></button>
        <button onClick={handlePlayPause} disabled={!ready}><BsFillPlayFill/></button>
        <button onClick={handleStop} disabled={!ready}><BsFillStopFill/></button>
        <button onClick={handleSkipForward} disabled={!ready}><BsSkipForward/></button>
      </div>
    </div>
  );
}
