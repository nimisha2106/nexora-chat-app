import { useState, useEffect, useRef } from "react";
import { signInWithPopup, signOut, onAuthStateChanged } from "firebase/auth";
import {
  collection,
  addDoc,
  onSnapshot,
  query,
  orderBy,
  serverTimestamp
} from "firebase/firestore";
import { auth, provider, db } from "./firebase";

function App() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([]);
  const messagesEndRef = useRef(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  useEffect(() => {
  messagesEndRef.current?.scrollIntoView({
    behavior: "smooth",
  });
}, [messages]);

  useEffect(() => {
    const q = query(
  collection(db, "messages"),
  orderBy("createdAt", "asc")
);

const unsubscribe = onSnapshot(
  q,
  (snapshot) => {
      const msgs = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));
      console.log(msgs);
      setMessages(msgs);
    }
  );

  return () => unsubscribe();
}, []);

  const login = async () => {
    try {
      await signInWithPopup(auth, provider);
    } catch (error) {
      alert(error.message);
    }
  };

  const logout = async () => {
    try {
      await signOut(auth);
    } catch (error) {
      alert(error.message);
    }
  };

  const sendMessage = async () => {
    if (!message.trim()) return;

    try {
      await addDoc(collection(db, "messages"), {
      text: message,
      sender: user.displayName,
      uid: user.uid,
      createdAt: serverTimestamp(),
     });

      setMessage("");
      
    } catch (error) {
      alert(error.message);
    }
  };

  if (loading) return <h2>Loading...</h2>;

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>Nexora</h1>

      {user ? (
        <div>
          <img
            src={user.photoURL}
            alt="profile"
            width="60"
            style={{ borderRadius: "50%" }}
          />

          <h2>{user.displayName}</h2>
<div
  style={{
    width: "450px",
    height: "350px",
    margin: "20px auto",
    display: "flex",
    flexDirection: "column",
    gap: "10px",
    backgroundColor: "#1e1e1e",
    padding: "15px",
    borderRadius: "15px",
    overflowY: "auto",
    border: "1px solid #333",
    
  }}
>
  {messages.map((msg) => (
    <div
      key={msg.id}
      style={{
        alignSelf:
          msg.uid === user?.uid
          ? "flex-end"
          : "flex-start",

        backgroundColor:
         msg.uid === user?.uid
         ? "#4CAF50"
         : "#333",
        color: "white",
        padding: "10px",
        borderRadius: "15px",
        maxWidth: "70%",
      }}
    >
      <small style={{ opacity: 0.7 }}>
        {msg.sender}
      </small> 
      <br />
      <div>{msg.text}</div>

<small
  style={{
    opacity: 0.6,
    display: "block",
    marginTop: "5px",
  }}
>
  {msg.createdAt?.toDate
    ? msg.createdAt.toDate().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      })
    : ""}
</small>
    </div>
  ))}

<div ref={messagesEndRef}></div>

</div>
          <input
            type="text"
            placeholder="Type message..."
            value={message}
            onChange={(e) => setMessage(e.target.value)}
          />

          <br />
          <br />

          <button onClick={sendMessage}>Send</button>

          <button
            onClick={logout}
            style={{ marginLeft: "10px" }}
          >
            Logout
          </button>
        </div>
      ) : (
        <button onClick={login}>
          Sign In With Google
        </button>
      )}
    </div>
  );
}

export default App;