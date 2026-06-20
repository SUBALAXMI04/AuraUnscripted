export default function Contact() {
  return (
    <section id="contact" className="py-24">
      <div className="max-w-4xl mx-auto px-6">

        <h2 className="text-5xl font-bold text-center mb-10">
          Let's Create Something Memorable
        </h2>

        <div className="space-y-5">

          <input
            type="text"
            placeholder="Your Name"
            className="w-full p-4 rounded-xl bg-black border border-purple-800"
          />

          <input
            type="email"
            placeholder="Email Address"
            className="w-full p-4 rounded-xl bg-black border border-purple-800"
          />

          <textarea
            rows="6"
            placeholder="Tell us about your project"
            className="w-full p-4 rounded-xl bg-black border border-purple-800"
          />

          <button className="bg-purple-600 px-8 py-4 rounded-xl">
            Send Message
          </button>

        </div>

      </div>
    </section>
  );
}