import React from "react";
function Contact() {
  return (
    <div className="contact">
      <h1>Contact Us</h1>

      <form>
        <input
          type="text"
          placeholder="Enter Your Name"
          required
        />

        <input
          type="email"
          placeholder="Enter Your Email"
          required
        />

        <textarea
          placeholder="Enter Your Message"
          rows="5"
          required
        ></textarea>

        <button type="submit">Send Message</button>
      </form>
    </div>
  );
}

export default Contact;