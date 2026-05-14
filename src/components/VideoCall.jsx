
        // const appID="1620272980";
        // const serverSecret="04004928cd11ebe045f475b815b39d89";
    import { useEffect, useRef } from "react";
import { ZegoUIKitPrebuilt } from "@zegocloud/zego-uikit-prebuilt";

function VideoCall({ user }) {
  const meetingRef = useRef(null);

  useEffect(() => {
    const appID =1620272980;
    const serverSecret = "04004928cd11ebe045f475b815b39d89";

    const kitToken = ZegoUIKitPrebuilt.generateKitTokenForTest(
      appID,
      serverSecret,
      user.roomID,
      user.userID,
      user.name
    );

    const zp = ZegoUIKitPrebuilt.create(kitToken);

    zp.joinRoom({
      container: meetingRef.current,

      sharedLinks: [
        {
          name: "Copy Link",
          url:
            window.location.protocol +
            "//" +
            window.location.host +
            window.location.pathname +
            "?roomID=" +
            user.roomID,
        },
      ],

      turnOnMicrophoneWhenJoining: true,
      turnOnCameraWhenJoining: true,

      showMyCameraToggleButton: true,
      showMyMicrophoneToggleButton: true,
      showAudioVideoSettingsButton: true,
      showScreenSharingButton: true,

      showTextChat: true,
      showUserList: true,

      maxUsers: 50,

      layout: "Auto",
      showLayoutButton: true,

      scenario: {
        mode: ZegoUIKitPrebuilt.GroupCall,
        config: {
          role: ZegoUIKitPrebuilt.Host,
        },
      },
    });
  }, [user]);

  return (
    <div
      ref={meetingRef}
      style={{
        width: "100vw",
        height: "100vh",
      }}
    />
  );
}

export default VideoCall;