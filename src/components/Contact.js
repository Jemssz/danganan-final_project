import React from 'react';

const Contact = () => {
  return (
    <section className="bg-brandGray p-6 rounded shadow-md">
      <h2 className="text-3xl font-bold text-brandRed">Contact</h2>

      {/* Your actual contact info */}
      <div className="mt-4 text-white space-y-2">
        <p><strong>Email:</strong> jericssondanganan456@gmail.com</p>
        <p><strong>Phone:</strong> 09916373271</p>
      </div>

      {/* Contact form for visitors */}
      <form className="mt-4 flex flex-col space-y-3">
        <input 
          type="text" 
          placeholder="Your Name" 
          className="p-2 rounded text-black" 
        />
        <input 
          type="email" 
          placeholder="Email" 
          className="p-2 rounded text-black" 
        />
        <textarea 
          placeholder="Message" 
          className="p-2 rounded text-black"
        ></textarea>
        <button 
          type="submit" 
          className="bg-brandRed text-white px-4 py-2 rounded hover:bg-white hover:text-brandRed transition"
        >
          Send Message
        </button>
      </form>
    </section>
  );
};

export default Contact;