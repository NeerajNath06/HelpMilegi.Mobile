import React, { useEffect, useState } from 'react';
import { Text } from 'react-native';
import { ScreenShell } from '../../components/ScreenShell';
import { initializeWebRtcSession } from '../../services/webrtc';

export default function VideoCallScreen() {
  const [status, setStatus] = useState('Starting call session...');

  useEffect(() => {
    initializeWebRtcSession().then((result) => setStatus(result.message));
  }, []);

  return (
    <ScreenShell title="Video Call" subtitle="WebRTC entry point with production integration placeholder.">
      <Text>{status}</Text>
    </ScreenShell>
  );
}
