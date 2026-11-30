import { useState } from "react";
import { API_BASE_URL } from "../../../../config";
import "./DeleteDialog.css";

const DeleteDialog = (props) => {
  const [result, setResult] = useState("");

  const deleteBook = async () => {
    setResult("Sending ...");

    const response = await fetch(`${API_BASE_URL}/api/books/${props._id}`, {
      method: "DELETE",
    });

    if (response.status === 200) {
      setResult("Successfully deleted");
      props.closeDialog();
      props.hideBook();
    } 
    else {
      setResult("Error deleting book");
    }
  };

  return (
    <>
      <h3>Are you sure you want to delete "{props.title}"?</h3>
      <section id="delete-buttons">
        <button onClick={props.closeDialog}>No</button>
        <button onClick={deleteBook}>Yes</button>
      </section>

      <p id="status-message">{result}</p>
    </>
  );
};

export default DeleteDialog;