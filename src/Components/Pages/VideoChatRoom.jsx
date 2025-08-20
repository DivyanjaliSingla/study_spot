// VideoChatRoom.jsx

import React, { useEffect, useRef, useState } from "react";

const VideoChatRoom = () => {
  const [isConnected, setIsConnected] = useState(false);
  const [isScreenSharing, setIsScreenSharing] = useState(false);
  const [remoteStream, setRemoteStream] = useState(null);
  const localVideoRef = useRef(null);
  const remoteVideoRef = useRef(null);
  const socketRef = useRef(null);
  const peerConnectionRef = useRef(null);

  useEffect(() => {
    socketRef.current = new WebSocket("ws://localhost:5000");

    socketRef.current.onopen = () => {
      console.log("Connected to WebSocket server");
    };

    socketRef.current.onmessage = (message) => {
      const signal = JSON.parse(message.data);
      handleSignal(signal);
    };

    return () => {
      if (socketRef.current) {
        socketRef.current.close();
      }
    };
  }, []);

  const startVideoCall = async () => {
    const stream = await navigator.mediaDevices.getUserMedia({
      video: true,
      audio: true,
    });
    localVideoRef.current.srcObject = stream;
    
    peerConnectionRef.current = new RTCPeerConnection();
    
    stream.getTracks().forEach((track) => {
      peerConnectionRef.current.addTrack(track, stream);
    });

    const offer = await peerConnectionRef.current.createOffer();
    await peerConnectionRef.current.setLocalDescription(offer);

    socketRef.current.send(
      JSON.stringify({ type: "offer", offer: offer })
    );
    
    setIsConnected(true);
  };

  const handleSignal = async (signal) => {
    if (signal.type === "offer") {
      await handleOffer(signal.offer);
    } else if (signal.type === "answer") {
      await handleAnswer(signal.answer);
    } else if (signal.type === "candidate") {
      await handleCandidate(signal.candidate);
    }
  };

  const handleOffer = async (offer) => {
    const stream = await navigator.mediaDevices.getUserMedia({
      video: true,
      audio: true,
    });
    localVideoRef.current.srcObject = stream;
    
    const peerConnection = new RTCPeerConnection();
    peerConnectionRef.current = peerConnection;

    stream.getTracks().forEach((track) => {
      peerConnection.addTrack(track, stream);
    });

    await peerConnection.setRemoteDescription(offer);

    const answer = await peerConnection.createAnswer();
    await peerConnection.setLocalDescription(answer);

    socketRef.current.send(
      JSON.stringify({ type: "answer", answer: answer })
    );

    peerConnection.ontrack = (event) => {
      setRemoteStream(event.streams[0]);
      remoteVideoRef.current.srcObject = event.streams[0];
    };
  };

  const handleAnswer = async (answer) => {
    await peerConnectionRef.current.setRemoteDescription(answer);
  };

  const handleCandidate = (candidate) => {
    const newCandidate = new RTCIceCandidate(candidate);
    peerConnectionRef.current.addIceCandidate(newCandidate);
  };

  const toggleScreenSharing = async () => {
    if (isScreenSharing) {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: true,
        audio: true,
      });
      localVideoRef.current.srcObject = stream;
    } else {
      const stream = await navigator.mediaDevices.getDisplayMedia({
        video: true,
      });
      localVideoRef.current.srcObject = stream;
    }
    setIsScreenSharing(!isScreenSharing);
  };

  return (
    <div>
      <div>
        <video ref={localVideoRef} autoPlay muted />
        {isConnected && <video ref={remoteVideoRef} autoPlay />}
      </div>
      <div>
        {!isConnected && (
          <button onClick={startVideoCall}>Start Video Call</button>
        )}
        <button onClick={toggleScreenSharing}>
          {isScreenSharing ? "Stop Screen Share" : "Share Screen"}
        </button>
      </div>
    </div>
  );
};

export default VideoChatRoom;
