
import { Mail, Phone, MapPin, MessageSquare } from "lucide-react";

const Contact = () => {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <section className="mx-auto max-w-5xl px-6 py-16">
        <div className="mb-12 text-center">
          <p className="mb-3 font-semibold tracking-widest text-primary">
            GET IN TOUCH
          </p>

          <h1 className="mb-5 text-4xl font-bold md:text-5xl">
            Contact Learn Well
          </h1>

          <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
            Have a question, suggestion, or feedback? We'd love to hear
            from you. Reach out using the contact details below.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          <div className="rounded-xl border p-6 text-center">
            <Mail className="mx-auto mb-4 h-9 w-9 text-primary" />
            <h2 className="mb-2 text-xl font-bold">Email</h2>
            <a
              href="mailto:learnwell67@gmail.com"
              className="break-all text-muted-foreground hover:text-primary"
            >
              learnwell67@gmail.com
            </a>
          </div>

          <div className="rounded-xl border p-6 text-center">
            <Phone className="mx-auto mb-4 h-9 w-9 text-primary" />
            <h2 className="mb-2 text-xl font-bold">Phone</h2>
            <a
              href="tel:+917738105048"
              className="text-muted-foreground hover:text-primary"
            >
              +91 773 8105048
            </a>
          </div>

          <div className="rounded-xl border p-6 text-center">
            <MapPin className="mx-auto mb-4 h-9 w-9 text-primary" />
            <h2 className="mb-2 text-xl font-bold">Location</h2>
            <p className="text-muted-foreground">Mumbai, India</p>
          </div>
        </div>

        <div className="mt-10 rounded-xl border p-8">
          <MessageSquare className="mb-4 h-8 w-8 text-primary" />

          <h2 className="mb-3 text-2xl font-bold">
            We'd Love to Hear From You
          </h2>

          <p className="mb-6 text-muted-foreground">
            For course-related questions, website feedback, or general
            enquiries, send us an email. Please include a clear subject
            so we can understand your enquiry.
          </p>

          <a
            href="mailto:learnwell67@gmail.com?subject=Learn%20Well%20Enquiry"
            className="inline-flex rounded-lg bg-primary px-6 py-3 font-semibold text-primary-foreground transition hover:opacity-90"
          >
            Send Us an Email
          </a>
        </div>
      </section>
    </main>
  );
};

export default Contact;
