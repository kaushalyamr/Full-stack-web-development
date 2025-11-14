import React, { useState } from "react";
import axios from "axios";

function FeedbackForm() {
  const [data, setData] = useState({
    name: "",
    email: "",
    rating: "",
    message: "",
  });

  function handleChange(e) {
    setData({ ...data, [e.target.name]: e.target.value });
  }

  function handleSubmit(e) {
    e.preventDefault();

    axios.post("http://localhost:5000/api/feedback", data)
      .then(() => {
        alert("Feedback submitted!");
        setData({ name: "", email: "", rating: "", message: "" });
      })
      .catch((error) => {
        console.error("There was an error submitting the feedback:", error);
        alert("Error submitting feedback.");
      });
  }

  return (
    <form onSubmit={handleSubmit}>
      <h2>Feedback Form</h2>

      <label>Name</label>
      <input name="name" value={data.name} onChange={handleChange} />

      <label>Email</label>
      <input name="email" value={data.email} onChange={handleChange} />

      <label>Rating</label>
      <select name="rating" value={data.rating} onChange={handleChange}>
        <option>Select rating</option>
        <option>1</option>
        <option>2</option>
        <option>3</option>
        <option>4</option>
        <option>5</option>
      </select>

      <label>Message</label>
      <textarea name="message" value={data.message} onChange={handleChange} />

      <button type="submit">Submit</button>
    </form>
  );
}

export default FeedbackForm;


