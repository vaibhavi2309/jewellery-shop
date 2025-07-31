import './Contact.css';

const Contact = () => {
  return (
    <div className="contact-container container mt-5 pt-5">
      <h2 className="contact-title text-center">Get in Touch</h2>
      <p className="contact-subtitle text-center mb-4">
        Have a question, custom request, or just want to say hello? We’re here to help.
      </p>

      <div className="row">
        
        <div className="col-md-6">
          <form className="contact-form">
            <div className="mb-3">
              <label className="form-label">Full Name</label>
              <input type="text" className="form-control" placeholder="Your Name" />
            </div>
            <div className="mb-3">
              <label className="form-label">Email Address</label>
              <input type="email" className="form-control" placeholder="you@example.com" />
            </div>
            <div className="mb-3">
              <label className="form-label">Phone Number</label>
              <input type="text" className="form-control" placeholder="+91..." />
            </div>
            <div className="mb-3">
              <label className="form-label">Message</label>
              <textarea className="form-control" rows="4" placeholder="Your message here..."></textarea>
            </div>
            <button type="submit" className="btn btn-dark">Send Message</button>
          </form>
        </div>

     
        <div className="col-md-6 contact-info">
          <h5>Our Contact Details</h5>
          <p><strong>Address:</strong>123, Elixa Park, Kolhapur, Maharashtra.</p>
          <p><strong>Phone:</strong> +91 9876543210</p>
          <p><strong>Email:</strong> support@svarnatales.com</p>
          <p><strong>Hours:</strong> Mon–Sat: 10am – 9pm</p>

          <h6 className="mt-4">Follow Us</h6>
          <div className="social-icons">
            <a href="#"><i className="bi bi-instagram"></i></a>
            <a href="#"><i className="bi bi-whatsapp"></i></a>
            <a href="#"><i className="bi bi-facebook"></i></a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
