// import Layout from "../components/Layout";

// function Register() {
//   return (
//     <Layout>
//       <h1>Register Page</h1>
//     </Layout>
//   );
// }

// export default Register;
import { useState } from "react";
import Layout from "../components/Layout";
import { registerUser } from "../services/api";

function Register() {
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
  });

  const [message, setMessage] = useState("");

  const handleChange = (event) => {
    setFormData({
      ...formData,
      [event.target.name]: event.target.value,
    });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    try {
      const response = await registerUser(formData);

      setMessage(response.data.message);

      setFormData({
        username: "",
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
      <h1>Register</h1>

      <form onSubmit={handleSubmit}>

        <div className="form-group">
          <label>Username</label>
          <input
            type="text"
            name="username"
            value={formData.username}
            onChange={handleChange}
            required
          />
        </div>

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
          Register
        </button>

      </form>

      <p className="message">{message}</p>
    </div>
  </Layout>
);
}

export default Register;