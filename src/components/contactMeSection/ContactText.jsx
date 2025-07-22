const ContactText = () => {
  const handleViewResume = () => {
    window.location.href = "/AQPortfolio/public/resume.pdf";
  };
  

  return (
    <div className="flex flex-col items-center mt-10 px-4">
      <h2 className="text-orange text-3xl mb-4">Get In Touch</h2>
    <div className="flex gap-4">
      <button
        onClick={handleViewResume}
        className="bg-cyan text-white px-6 py-2 rounded-full font-semibold hover:bg-cyan-700 transition-colors duration-300"
      >
        View Resume
      </button>
      <div
        className="bg-cyan text-white px-6 py-3 rounded-full font-semibold hover:bg-cyan-700 transition-colors duration-300"
      >
      <a href="/AQPortfolio/public/resume.pdf" download>Download Resume</a>

      </div>
      </div>
    </div>
  );
};

export default ContactText;
