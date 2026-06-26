import { useState } from "react";
import Footer from "../components/Footer";

function ContactPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [success, setSuccess] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (
      !name ||
      !email ||
      !subject ||
      !message
    ) {
      alert("Please fill all fields");
      return;
    }

    setSuccess("Form submitted successfully!");
  };

  return (
    <>
      <div className="contact">
        <h1>Contact Us</h1>

        <form onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Name"
            onChange={(e) =>
              setName(e.target.value)
            }
          />

          <input
            type="email"
            placeholder="Email"
            onChange={(e) =>
              setEmail(e.target.value)
            }
          />

          <input
            type="text"
            placeholder="Subject"
            onChange={(e) =>
              setSubject(e.target.value)
            }
          />

          <textarea
            placeholder="Message"
            onChange={(e) =>
              setMessage(e.target.value)
            }
          ></textarea>

          <button type="submit">
            Submit
          </button>
        </form>

        <h3>{success}</h3>
      </div>

      <Footer />
    </>
  );
}

export default ContactPage;