import { useState } from "react";
import "./App.css"; 

function App() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [age, setAge] = useState("");
  const [showdata, setShowdata] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();
    setShowdata(true);
  }

  function handleChange(e) {
    if (e.target.name === "name") setName(e.target.value);
    if (e.target.name === "email") setEmail(e.target.value);
    if (e.target.name === "age") setAge(e.target.value);
  }

  return (
    <div className="container">
      <div className="form-box">
        <h2>User Form</h2>

        <form onSubmit={handleSubmit}>
          <input type="text" name="name" value={name} onChange={handleChange} placeholder="Enter your name" />
          <input type="email" name="email" value={email} onChange={handleChange} placeholder="Enter your email" />
          <input type="number" name="age" value={age} onChange={handleChange} placeholder="Enter your age" />
          <button type="submit">Submit</button>
        </form>

        {showdata && (
          <div className="data-box">
            <h3>Submitted Details</h3>
            <p>Hello, {name}</p>
            <p>Email: {email}</p>
            <p>Age: {age}</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
