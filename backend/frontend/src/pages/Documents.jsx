// import Layout from "../components/Layout";

// function Documents() {
//   return (
//     <Layout>
//       <h1>Documents Page</h1>
//     </Layout>
//   );
// }

// export default Documents;
import { useEffect, useState } from "react";
import Layout from "../components/Layout";
import {
  getDocuments,
  deleteDocument,
} from "../services/api";

function Documents() {
  const [documents, setDocuments] = useState([]);

  const loadDocuments = async () => {
    try {
      const response = await getDocuments();
      setDocuments(response.data);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    loadDocuments();
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this document?")) {
      return;
    }

    try {
      await deleteDocument(id);
      loadDocuments();
    } catch (error) {
      alert("Delete failed");
    }
  };

  return (
    <Layout>
      <div className="card">

        <h1>Uploaded Documents</h1>

        {documents.length === 0 ? (
          <p>No documents uploaded yet.</p>
        ) : (
          <table
            style={{
              width: "100%",
              borderCollapse: "collapse",
              marginTop: "20px",
            }}
          >
            <thead>
              <tr>
                <th align="left">ID</th>
                <th align="left">Filename</th>
                <th align="left">Action</th>
              </tr>
            </thead>

            <tbody>
              {documents.map((doc) => (
                <tr key={doc.id}>
                  <td>{doc.id}</td>

                  <td>{doc.filename}</td>

                  <td>
                    <button
                      className="btn-primary"
                      onClick={() =>
                        handleDelete(doc.id)
                      }
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>

          </table>
        )}

      </div>
    </Layout>
  );
}

export default Documents;