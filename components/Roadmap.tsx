export default function RoadmapSection() {
  return (
    <section
      className="py-20 px-6 bg-gradient-to-br from-gray-50 via-blue-50/30 to-orange-50/30 dark:from-gray-950 dark:via-blue-950/30 dark:to-orange-950/30"
      id="roadmap"
    >
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-3xl font-bold mb-10">Future Roadmap & Q&A</h2>

        <p className="text-lg text-gray-700 dark:text-gray-100 mb-6">
          We’re committed to continuously improving the Pharmacy Order Tracking
          System based on user feedback, security best practices, and evolving
          technologies.
        </p>

        <div className="text-left space-y-4 text-gray-800 dark:text-gray-100">
          <div>
            <h3 className="font-semibold">🔄 Upcoming Features:</h3>
            <ul className="list-disc list-inside">
              <li>Real-time notifications for order updates</li>
              <li>Pharmacy performance analytics dashboard</li>
              <li>Exportable reports and data backups</li>
              <li>Multi-role access control with permissions</li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mt-6">💬 Q&A & Feedback:</h3>
            <p>
              Have questions or feedback? Reach out to any of our team members
              or scan the QR code again to access the latest version of this
              page.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
