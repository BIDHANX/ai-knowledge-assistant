// import Layout from "../components/Layout";

// function Upload() {
//   return (
//     <Layout>
//       <h1>Upload Document</h1>
//     </Layout>
//   );
// }

// export default Upload;
import { useState } from "react";
import Layout from "../components/Layout";
import { uploadDocument } from "../services/api";

function Upload() {
  const [file, setFile] = useState(null);
  const [message, setMessage] = useState("");

  const handleFileChange = (event) => {
    setFile(event.target.files[0]);
  };

  const handleUpload = async (event) => {
    event.preventDefault();

    if (!file) {
      setMessage("Please select a file.");
      return;
    }

    const formData = new FormData();
    formData.append("file", file);

    try {
      const response = await uploadDocument(formData);

      setMessage(response.data.message);
      setFile(null);

      event.target.reset();

    } catch (error) {
      setMessage("Upload failed.");
    }
  };

  return (
    <Layout>
      <div className="form-container">

        <h2>Upload Document</h2>

        <form onSubmit={handleUpload}>

          <div className="form-group">

            <label>Select PDF or DOCX</label>

            <input
              type="file"
              accept=".pdf,.doc,.docx"
              onChange={handleFileChange}
            />

          </div>

          <button
            className="btn-primary"
            type="submit"
          >
            Upload
          </button>

        </form>

        <p className="message">
          {message}
        </p>

      </div>
    </Layout>
  );
}

export default Upload;