
import { useState } from "react";

function JoinRoom({ setUser }) {
  const [name, setName] = useState("");
  const [roomID, setRoomID] = useState("");

  const handleJoin = () => {
    if (!name || !roomID) {
      alert("Please fill all fields");
      return;
    }

    setUser({
      name,
      roomID,
      userID: String(Math.floor(Math.random() * 100000)),
    });
  };

  return (
    <div className="join-container">

      <div className="join-box">

        <div className="logo">
          BM
        </div>

        <h1>
          BLINKIMEET
        </h1>

        <p className="subtitle">
           Seamless video meetings with modern collaboration
        </p>

        <input
          type="text"
          placeholder="Enter your name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          type="text"
          placeholder="Enter room ID"
          value={roomID}
          onChange={(e) => setRoomID(e.target.value)}
        />

        <button onClick={handleJoin}>
          Join Meeting
        </button>

      </div>

    </div>
  );
}

export default JoinRoom;