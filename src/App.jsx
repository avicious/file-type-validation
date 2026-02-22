import { useState } from "react";

const App = () => {
  const [file, setFile] = useState(null);
  const [isError, setIsError] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [isSuccess, setIsSuccess] = useState(false);

  const handleFileChange = (event) => {
    const selectedFile = event.target.files[0];
    setIsSuccess(false);

    const allowedTypes = ["image/jpeg", "image/png", "image/gif"];

    if (!allowedTypes.includes(selectedFile?.type)) {
      setIsError(true);
      setErrorMsg("Only JPEG, PNG and GIF images are allowed.");
      return;
    }

    setIsError(false);
    setFile(selectedFile);
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    if (isError) return;
    setErrorMsg("");

    if (!file) {
      setIsError(true);
      setErrorMsg("Please select a file.");
      return;
    }

    setIsError(false);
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
            <input type="file" onChange={handleFileChange} />

            {isError && <div className="error-text">{errorMsg}</div>}
            {isSuccess && <div className="success-text">Valid File Type</div>}

            <button type="submit">Upload</button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default App;
