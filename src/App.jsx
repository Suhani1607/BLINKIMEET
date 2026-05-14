import { useState } from "react";
import JoinRoom from "./components/JoinRoom";
import VideoCall from "./components/VideoCall";

function App(){
  const[user,setUser]=useState(null);

  return(
    <>
      {!user ? (<JoinRoom setUser={setUser}/>):
      (<VideoCall user={user}/>)}
    </>
  );
}
export default App;