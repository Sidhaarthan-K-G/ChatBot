import { useEffect } from "react";
import { useState } from "react";
export default function Chat({ socket, user, room }) {
  const [currMsg, setCurrMsg] = useState("");
  const [msgList, setMsgList] = useState([])
  const sendMsg = async () => {
    if(currMsg){
        const msgData = {
            room : room,
            userName : user,
            message : currMsg,
            time : new Date().toLocaleTimeString([],{
                hour: "2-digit",
                minute: "2-digit",
                hour12: true
            })
        };
        await socket.emit("send_msg", msgData);
        setMsgList((list) => [...list, msgData]);
    }
  }

  useEffect(() => {
    const receiveMessage = (data) => {
        console.log("Received Data:", data);
        setMsgList((list) => [...list, data]);
    };

    socket.on("receive_msg", receiveMessage);

    return () => {
        socket.off("receive_msg", receiveMessage);
    };
  },[socket])

  return (
    <div className="chat-window">
      <div className="chat-header">
        <p>Live Chat</p>
      </div>
      <div className="chat-body">
        {msgList.map((i, index) => (
            <div key={index} className="message" id={user === i.userName ? "you" : "other"}>
                <div>
                    <div className="message-content">
                        <p>{i.message}</p>
                    </div>
                    <div className="message-meta">
                        <p id="time">{i.time}</p>
                        <p id="author">{i.userName}</p>
                    </div>
                </div>
            </div>
        ))}
      </div>
      <div
        className="chat-footer"
      >
        <input
          type="text"
          placeholder="Hey..."
          onChange={(e) => setCurrMsg(e.target.value)}
        />
        <button
          onClick={sendMsg}
        >
          &#9658;
        </button>
      </div>
    </div>
  );
}
