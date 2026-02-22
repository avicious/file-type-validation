import { useState } from "react";

const App = () => {
  const [file, setFile] = useState(null);
  const [error, setError] = useState("");
  const [isSuccess, setIsSuccess] = useState(false);

  const ALLOWED_TYPES = ["image/jpeg", "image/png", "image/gif"];

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];

    setError("");
    setIsSuccess(false);
    setFile(null);

    if (!selectedFile) return;

    if (!ALLOWED_TYPES.includes(selectedFile.type)) {
      setError("Only JPEG, PNG and GIF images are allowed.");
      return;
    }

    setFile(selectedFile);
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!file) {
      setError("Please select a valid file first.");
      return;
    }

    setIsSuccess(true);
  };

  return (
    <div className="container">
      <div className="card">
        <div className="card-header">
          <h1 className="title">File Type Validation</h1>
        </div>

        <div className="card-body">
          <form onSubmit={handleSubmit}>
            <input
              type="file"
              accept="image/jpeg, image/png, image/gif"
              onChange={handleFileChange}
            />

            {error && <div className="error-text">{error}</div>}
            {isSuccess && (
              <div className="success-text">Upload Successful!</div>
            )}

            <button type="submit">Upload</button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default App;
