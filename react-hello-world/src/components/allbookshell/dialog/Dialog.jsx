import { useState } from "react";
import "./Dialog.css";
import DetailsDialog from "./details_dialog/DetailsDialog";
import EditDialog from "./edit_dialog/EditDialog";
import DeleteDialog from "./delete_dialog/DeleteDialog";

const Dialog = (props) => {
  const [showContent, setShowContent] = useState("details");

  const showEdit = (e) => {
    e.preventDefault();
    setShowContent("edit");
  };

  const showDelete = (e) => {
    e.preventDefault();
    setShowContent("delete");
  };

  return (
    <div id="book-dialog" className="w3-modal" style={{ display: "block" }}>
      <div className="w3-modal-content">
        <div className="w3-container">
          <span id="dialog-close"className="w3-button w3-display-topright" onClick={props.close_dialog}> &times;</span>
        </div>

        <div id="book-dialog-content">
          {showContent === "details" ? (
            <DetailsDialog
              title={props.title}
              author={props.author}
              description={props.description}
              genre={props.genre}
              available={props.available}
              img_name={props.img_name}
              showEdit={showEdit}
              showDelete={showDelete}
            />
          ) : showContent === "edit" ? (
            <EditDialog
              _id={props._id}
              title={props.title}
              author={props.author}
              description={props.description}
              genre={props.genre}
              available={props.available}
              img_name={props.img_name}
              updateBook={props.updateBook}
              closeDialog={props.close_dialog}
            />
          ) : (
            <DeleteDialog
              _id={props._id}
              title={props.title}
              hideBook={props.hideBook}
              closeDialog={props.close_dialog}
            />
          )}
        </div>
      </div>
    </div>
  );
};

export default Dialog;