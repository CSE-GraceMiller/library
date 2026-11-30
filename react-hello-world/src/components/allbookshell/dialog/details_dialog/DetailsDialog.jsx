import { API_BASE_URL } from "../../../../config";

const DetailsDialog = (props) => {
  return (
    <>
      <h2>{props.title}</h2>

      <section id="edit-links">
        <a href="#edit" onClick={props.showEdit}>&#9998;</a>
        <a href="#delete" onClick={props.showDelete}>&#x2715;</a>
      </section>

      <img src={`${API_BASE_URL}/images/${props.img_name}`} alt={props.title} style={{ maxWidth: "200px", borderRadius: "8px", margin: "1rem 0" }}/>
      <p><strong>Author:</strong> {props.author}</p>
      <p><strong>Description:</strong> {props.description}</p>
      <p><strong>Genre:</strong> {props.genre}</p>
      <p><strong>Available:</strong> {props.available ? "Yes" : "No"}</p>
    </>
  );
};

export default DetailsDialog;