export default function FooterSection() {
  return (
    <footer className="py-16 px-6 bg-[#03203d] text-center">
      <div className="max-w-3xl mx-auto">
        <h2 className="text-xl font-semibold mb-4">Acknowledgements</h2>

        <p className="text-gray-700 dark:text-gray-100 mb-4">
          We’d like to sincerely thank the following individuals and
          organizations for their support and guidance throughout the project:
        </p>

        <ul className="text-gray-700 dark:text-gray-100 space-y-1">
          <li>
            🎓 <strong>Medhi Shokrani</strong>
          </li>
          <li>
            🎓 <strong>Ali Moussa</strong>
          </li>
          <li>
            🎓 <strong>Mamta Verma</strong>
          </li>
          <li>
            🏥 <strong>Integrum Compounding Center</strong> – especially{" "}
            <strong>Pablo Vallejos</strong> for the project proposal
          </li>
        </ul>

        <p className="mt-8 text-sm text-gray-500 dark:text-gray-500">
          &copy; {new Date().getFullYear()} Pharmacy Order Tracking System — All
          rights reserved.
        </p>
      </div>
    </footer>
  );
}
