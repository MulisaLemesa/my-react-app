import React from "react";
const Contact = () => {
  return (
    <div className="page-content">
      <h1>Nu Quunnamaa (Contact Us)</h1>
      <p>Gaaffii qabduu? Asiin nuuf barreessaa.</p>

      <form className="contact-form">
        <div className="form-group">
          <label>Maqaa Guutuu:</label>
          <input type="text" placeholder="Maqaa keessan galchaa" />
        </div>
        <div className="form-group">
          <label>Imeelii:</label>
          <input type="email" placeholder="email@example.com" />
        </div>
        <div className="form-group">
          <label>Ergaa:</label>
          <textarea
            rows="4"
            placeholder="Ergaa keessan asitti barreessaa..."
          ></textarea>
        </div>
        <button type="submit" className="btn">
          Ergi
        </button>
      </form>
    </div>
  );
};

export default Contact;
