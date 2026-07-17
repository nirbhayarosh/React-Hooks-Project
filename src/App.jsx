import React, {
  useState,
  useEffect,
  useRef,
  createContext,
  useContext,
} from "react";
import "./App.css";

// ================= Context =================
const ThemeContext = createContext();

// ================= Theme Button =================
function ThemeButton() {
  const { dark, setDark } = useContext(ThemeContext);

  return (
    <button className="btn" onClick={() => setDark(!dark)}>
      {dark ? "Light Mode ☀️" : "Dark Mode 🌙"}
    </button>
  );
}

// ================= Theme Text =================
function ThemeText() {
  const { dark } = useContext(ThemeContext);

  return (
    <h3>
      Current Mode: {dark ? "Dark 🌙" : "Light ☀️"}
    </h3>
  );
}

function App() {
  // ================= Like Button =================
  const [liked, setLiked] = useState(false);
  const [count, setCount] = useState(0);
  const [message, setMessage] = useState("");

  useEffect(() => {
    if (liked) {
      setMessage("❤️ You liked this!");
    } else {
      setMessage("");
    }
  }, [liked]);

  const handleLike = () => {
    if (liked) {
      setLiked(false);
      setCount((prev) => prev - 1);
    } else {
      setLiked(true);
      setCount((prev) => prev + 1);
    }
  };

  // ================= Dark Mode =================
  const [dark, setDark] = useState(false);

  // ================= Login Form =================
  const [showPassword, setShowPassword] = useState(false);
  const emailRef = useRef(null);

  useEffect(() => {
    emailRef.current.focus();
  }, []);

  // ================= Character Counter =================
  const [text, setText] = useState("");
  const [warning, setWarning] = useState("");

  useEffect(() => {
    if (text.length > 100) {
      setWarning("⚠️ Too Long!");
    } else {
      setWarning("");
    }
  }, [text]);

  return (
    <ThemeContext.Provider value={{ dark, setDark }}>
      <div className={dark ? "app dark" : "app"}>
        <h1>React Hooks Practice</h1>

        {/* Like Button */}
        <div className="card">
          <h2>1. Like Button</h2>

          <button className="btn" onClick={handleLike}>
            {liked ? "Unlike" : "Like"}
          </button>

          <h3>Likes: {count}</h3>

          <p>{message}</p>
        </div>

        {/* Dark Mode */}
        <div className="card">
          <h2>2. Dark Mode (Context API)</h2>

          <ThemeButton />

          <ThemeText />
        </div>

        {/* Login Form */}
        <div className="card">
          <h2>3. Login Form</h2>

          <input
            ref={emailRef}
            type="email"
            placeholder="Enter Email"
            className="input"
          />

          <br />
          <br />

          <input
            type={showPassword ? "text" : "password"}
            placeholder="Enter Password"
            className="input"
          />

          <button
            className="btn"
            onClick={() => setShowPassword(!showPassword)}
          >
            {showPassword ? "Hide" : "Show"}
          </button>
        </div>

        {/* Character Counter */}
        <div className="card">
          <h2>4. Character Counter</h2>

          <textarea
            rows="5"
            cols="40"
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Write your bio..."
            className="textarea"
          />

          <h3 className={text.length > 100 ? "danger" : ""}>
            {text.length} / 100
          </h3>

          <p>{warning}</p>
        </div>
      </div>
    </ThemeContext.Provider>
  );
}

export default App;