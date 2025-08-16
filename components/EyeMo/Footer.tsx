export default function FooterSection() {
  return (
    <footer className="py-16 px-6 bg-eyemo/20 text-center border-t border-gray-700">
      <div className="max-w-3xl mx-auto">
        <h2 className="text-2xl font-bold mb-6 text-white">
          <span className="text-eyemo">Acknowledgements</span>
        </h2>

        <p className="text-gray-300 mb-6 leading-relaxed">
          We'd like to sincerely thank the following individuals and
          organizations for their support and guidance throughout the project:
        </p>

        <ul className="text-gray-200 space-y-3 mb-8">
          <li className="flex items-center justify-center gap-2">
            🎓 <strong className="text-eyemo">Medhi Shokrani</strong>
          </li>
          <li className="flex items-center justify-center gap-2">
            🎓 <strong className="text-eyemo">Ali Moussa</strong>
          </li>
        </ul>

        <div className="border-gray-700">
          <p className="text-sm text-gray-400">
            &copy; {new Date().getFullYear()}{" "}
            <span className="text-eyemo font-semibold">EyeMo</span> — All rights
            reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
