import "./Contact.css";

function Contact() {
  return (
    <section className="contact">
      <h2 className="contact-title">Contact Me</h2>

      <div className="contact-container">
        {/* Left */}
        <div className="contact-info">
          <h3>Get In Touch</h3>
          <p>
            I am open to frontend developer opportunities, internships,
            and freelance projects. Feel free to contact me anytime.
          </p>

          <p><strong>Email:</strong> nadarajan1432004@gmail.com</p>
          <p><strong>Phone:</strong> +91 9361868829</p>
          <p><strong>Location:</strong> Tamil Nadu, India</p>
        </div>

        {/* Right */}
        <form className="contact-form">
          <input type="text" placeholder="Your Name" required />
          <input type="email" placeholder="Your Email" required />
          <textarea placeholder="Your Message" rows="5" required></textarea>
          <button type="submit">Send Message</button>
        </form>
      </div>
    </section>
  );
}

export default Contact;
