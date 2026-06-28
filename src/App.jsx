import { useState } from "react";
import { Routes, Route, useNavigate } from "react-router-dom";
import Dashboard from "./Dashboard";


function LoginPage(){

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const navigate = useNavigate();

  function emailHandler(e){
    setEmail(e.target.value)
  }

  function passwordHandler(e){
    setPassword(e.target.value)
  }

  function handleLogin(){
    if(email==='' || password===''){
        setError("Kidnly fill all the fields")
        return;
      }

    if(!email.includes('@')){
      setError("Kindly enter a valid email")
      return;
      }

    if(password.length<8){
      setError("Enter atleast 8 characters")
      return;
    }
    
    setError('');
    navigate('/dashboard'); 
  }

  return (
  <div className="login-container">
    <h2>Login</h2>
    <input type="email" placeholder="Email" value={email} onChange={emailHandler}/>
    <input type="password" placeholder="Password" value={password} onChange={passwordHandler}/>
    <button onClick={handleLogin}>Login</button>
    <p>{error}</p>

  </div>
  );
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<LoginPage />} />
      <Route path="/dashboard" element={<Dashboard />} />
    </Routes>
  );
}

export default App;
