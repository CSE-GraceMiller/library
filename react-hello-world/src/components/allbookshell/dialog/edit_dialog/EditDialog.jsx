import { useState } from "react";
import { API_BASE_URL } from "../../../../config";

const EditDialog = (props) => {
  const [result, setResult] = useState("");
  const [prevSrc, setPrevSrc] = useState(`${API_BASE_URL}/images/${props.img_name}`);

  const uploadImage = (event) => {
    setPrevSrc(URL.createObjectURL(event.target.files[0]));
  };

  const onSubmit = async (event) => {
    event.preventDefault();
    setResult("... sending");

    const formData = new FormData(event.target);

    const response = await fetch(`${API_BASE_URL}/api/books/${props._id}`, {
      method: "PUT",
      body: formData,
    });

    if (response.status === 200) {
      setResult("Successfully Edited");
      props.closeDialog();
      props.updateBook(await response.json());
    } 
    else {
      setResult("Error editing book");
    }
  };

  return (
    <form id="edit-book-form" onSubmit={onSubmit}>
      <p>
        <label htmlFor="title">Title:</label>
        <input type="text" id="title" name="title" defaultValue={props.title} required minLength="3"/>
      </p>

      <p>
        <label htmlFor="author">Author:</label>
        <input type="text" id="author" name="author" defaultValue={props.author} required/>
      </p>

      <p>
        <label htmlFor="description">Description:</label>
        <textarea id="description" name="description" defaultValue={props.description} required></textarea>
      </p>

      <p>
        <label htmlFor="genre">Genre:</label>
        <input type="text" id="genre" name="genre" defaultValue={props.genre} required/>
      </p>
      
      <p>
        <label>
          <input type="checkbox" name="available" value="true" defaultChecked={props.available}/>
        {" "}Available
        </label>
        </p>

      <section>
        <p id="img-prev-section">
          {prevSrc !== "" ? (
            <img id="img-prev" src={prevSrc} alt="Preview" />):
            ("")
          }
        </p>
        <p>
          <label htmlFor="img">Upload Image:</label>
          <input type="file" id="img" name="img" accept="image/*" onChange={uploadImage}/>
        </p>
      </section>

      <p>
        <button type="submit">Submit</button>
      </p>
      <p id="status-message">{result}</p>
    </form>
  );
};

export default EditDialog;