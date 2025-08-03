import ContactForm from "../components/sections/ContactForm";

const Contact = () => {
  return (
    <div className="container mx-auto px-6 py-20">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-4xl font-bold mb-12 text-center">Contact Me</h1>
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-8">
          <ContactForm />
        </div>
      </div>
    </div>
  );
};

export default Contact;