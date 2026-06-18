// export default Login;
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import Layout from "../components/Layout";
import { loginUser } from "../services/api";

function Login() {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  const { login } = useAuth();

  const handleChange = (event) => {
    setFormData({
      ...formData,
      [event.target.name]: event.target.value,
    });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    try {
      // const response = await loginUser(formData);

      // setMessage(response.data.message);
const response = await loginUser(formData);

// Save JWT token
login(response.data.access_token);

setMessage(response.data.message);

// navigate("/chat");
navigate("/");
      setFormData({
        email: "",
        password: "",
      });

    } catch (error) {
      if (error.response) {
        setMessage(error.response.data.detail);
      } else {
        setMessage("Something went wrong.");
      }
    }
  };
return (
  <Layout>
    <div className="form-container">
      <h1>Login</h1>

      <form onSubmit={handleSubmit}>

        <div className="form-group">
          <label>Email</label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label>Password</label>
          <input
            type="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            required
          />
        </div>

        <button className="btn-primary" type="submit">
          Login
        </button>

      </form>

      <p className="message">{message}</p>
    </div>
  </Layout>
);
 
  
}

export default Login;