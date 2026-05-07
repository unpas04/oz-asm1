import React, { useState, useEffect } from "react";
import { db } from "./firebase";
import {
  collection,
  addDoc,
  query,
  orderBy,
  onSnapshot,
  serverTimestamp,
  doc,
  deleteDoc,
  updateDoc,
} from "firebase/firestore";

function App() {
  const [text, setText] = useState("");
  const [messages, setMessages] = useState([]);

  useEffect(() => {
    const q = query(
      collection(db, "guestbook"),
      orderBy("createdAt", "desc")
    );

    const unsubscribe = onSnapshot(q, (querySnapshot) => {
      const data = querySnapshot.docs.map((docSnap) => ({
        id: docSnap.id,
        ...docSnap.data(),
      }));
      setMessages(data);
    });

    return () => unsubscribe();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (text.trim() === "") return;

    try {
      await addDoc(collection(db, "guestbook"), {
        content: text,
        createdAt: serverTimestamp(),
      });
      setText("");
    } catch (error) {
      console.error("데이터 저장 실패:", error);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm("정말 삭제하시겠습니까?")) {
      try {
        await deleteDoc(doc(db, "guestbook", id));
      } catch (error) {
        console.error("삭제 실패:", error);
      }
    }
  };

  const handleEdit = async (id, currentText) => {
    const newText = window.prompt("수정할 내용을 입력하세요", currentText);
    if (newText && newText.trim() !== "" && newText !== currentText) {
      try {
        await updateDoc(doc(db, "guestbook", id), {
          content: newText,
          updatedAt: serverTimestamp(),
        });
      } catch (error) {
        console.error("수정 실패:", error);
      }
    }
  };

  const formatDate = (timestamp) => {
    if (!timestamp) return "방금 전";
    return timestamp.toDate().toLocaleString("ko-KR", {
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>🌿 한 줄 방명록</h1>
      <p style={styles.subtitle}>
        다녀가신 흔적을 따뜻한 한마디로 남겨주세요
      </p>

      <form onSubmit={handleSubmit} style={styles.form}>
        <input
          style={styles.input}
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="따뜻한 한마디를 남겨주세요"
          maxLength={200}
        />
        <button type="submit" style={styles.button}>
          등록
        </button>
      </form>

      {messages.length === 0 ? (
        <p style={styles.empty}>아직 등록된 글이 없어요. 첫 글을 남겨보세요!</p>
      ) : (
        <ul style={styles.list}>
          {messages.map((msg) => (
            <li key={msg.id} style={styles.listItem}>
              <div style={styles.contentBox}>
                <span style={styles.msgText}>{msg.content}</span>
                <small style={styles.date}>
                  {formatDate(msg.createdAt)}
                  {msg.updatedAt ? " (수정됨)" : ""}
                </small>
              </div>

              <div style={styles.btnGroup}>
                <button
                  onClick={() => handleEdit(msg.id, msg.content)}
                  style={styles.editBtn}
                >
                  수정
                </button>
                <button
                  onClick={() => handleDelete(msg.id)}
                  style={styles.deleteBtn}
                >
                  삭제
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

const styles = {
  container: {
    padding: "40px 20px",
    maxWidth: "600px",
    margin: "0 auto",
    fontFamily: "'Pretendard Variable', 'Pretendard', sans-serif",
  },
  title: {
    textAlign: "center",
    marginBottom: "8px",
    color: "#2c3e50",
    fontSize: "1.8rem",
    fontWeight: 700,
  },
  subtitle: {
    textAlign: "center",
    marginTop: 0,
    marginBottom: "30px",
    color: "#7f8c8d",
    fontSize: "0.9rem",
  },
  form: {
    display: "flex",
    gap: "10px",
    marginBottom: "30px",
  },
  input: {
    flex: 1,
    padding: "12px 16px",
    borderRadius: "8px",
    border: "1px solid #ddd",
    fontSize: "1rem",
    transition: "border-color 0.15s ease, box-shadow 0.15s ease",
  },
  button: {
    padding: "12px 24px",
    backgroundColor: "#3498db",
    color: "white",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
    fontWeight: "bold",
    fontSize: "0.95rem",
  },
  list: {
    listStyle: "none",
    padding: 0,
    margin: 0,
  },
  listItem: {
    padding: "16px 20px",
    backgroundColor: "white",
    border: "1px solid #eee",
    marginBottom: "12px",
    borderRadius: "12px",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    gap: "12px",
    boxShadow: "0 2px 4px rgba(0,0,0,0.05)",
  },
  contentBox: {
    display: "flex",
    flexDirection: "column",
    gap: "6px",
    flex: 1,
    minWidth: 0,
  },
  msgText: {
    fontSize: "1.05rem",
    color: "#34495e",
    wordBreak: "break-word",
  },
  date: {
    color: "#95a5a6",
    fontSize: "0.75rem",
  },
  btnGroup: {
    display: "flex",
    gap: "6px",
    flexShrink: 0,
  },
  editBtn: {
    padding: "6px 12px",
    backgroundColor: "#f1c40f",
    color: "white",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
    fontSize: "0.8rem",
    fontWeight: 600,
  },
  deleteBtn: {
    padding: "6px 12px",
    backgroundColor: "#e74c3c",
    color: "white",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
    fontSize: "0.8rem",
    fontWeight: 600,
  },
  empty: {
    textAlign: "center",
    color: "#95a5a6",
    fontSize: "0.95rem",
    padding: "40px 0",
  },
};

export default App;
