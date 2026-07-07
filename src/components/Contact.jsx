export default function Contact() {
  return (
    <section id="contact" className="py-20 px-6 bg-gray-900 text-center">
      <h2 className="text-3xl font-bold text-blue-400">Contact Me</h2>

      <form className="mt-10 max-w-xl mx-auto flex flex-col gap-4">
        
        <input
          type="text"
          placeholder="Your Name"
          className="p-3 rounded bg-gray-800 text-white outline-none"
        />

        <input
          type="email"
          placeholder="Your Email"
          className="p-3 rounded bg-gray-800 text-white outline-none"
        />

        <textarea
          placeholder="Your Message"
          rows="5"
          className="p-3 rounded bg-gray-800 text-white outline-none"
        ></textarea>

        <button
          type="submit"
          className="bg-blue-500 hover:bg-blue-600 py-2 rounded-full font-semibold"
        >
          Send Message
        </button>

      </form>
    </section>
  );
}