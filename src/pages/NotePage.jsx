import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { ReactComponent as ArrowLeft } from "../assets/arrow-left.svg";


const NotePage = () => {
  const MyParam = useParams();
  const noteId = MyParam.id;


  let [note, setNote] = useState(null);

  useEffect(() => {
    getNote();
  }, []);

  let getNote = async () => {
    if (noteId === 'new') return

    let response = await fetch(`http://127.0.0.1:8000/api/notes/${noteId}`);
    let data = await response.json();
    console.log(data);
    setNote(data);
  };


  let createNote = async () => {
    fetch(`http://127.0.0.1:8000/api/notes/create`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },

      body: JSON.stringify(note)
    });
  };

  let updateNote = async () => {
    fetch(`http://127.0.0.1:8000/api/notes/${noteId}/update`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json"
      },

      body: JSON.stringify(note)
    });
  };


  let handleSubmit = () => {
    if(noteId !== 'new' && note.body === '') {
      deleteNote()
    } else if(noteId !== 'new' && note !== null ) {
      updateNote()
    } else if (noteId === 'new' && note !== null ) {
      createNote()
    }
  }

  let deleteNote = async () => {
    fetch(`http://127.0.0.1:8000/api/notes/${noteId}/delete`, {
      method: "DELETE",
      headers: {
        "Content-Type": "application/json"
      }

    });
  };

  return (
    <div className="note">
      <div className="note-header">
        <h3>
          <Link to="/">
            <ArrowLeft onClick={handleSubmit} />
          </Link>
        </h3>
       

          {noteId !== 'new'? <Link to='/'><button onClick={deleteNote}> Delete </button></Link> : <Link to='/'><button onClick={handleSubmit}> Done </button></Link> }
        
        
        
      </div>
      <textarea
        onChange={(e) => {
          setNote({ ...note, body: e.target.value });
        }}
        value={note?.body}
      ></textarea>
    </div>
  );
};

export default NotePage;
