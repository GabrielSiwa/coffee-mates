import Image from "next/image";

export default function UseCaseSection() {
  return (
    <section className="py-20 px-6 bg-[#03203d]" id="use-case">
      <div className="max-w-5xl mx-auto text-center">
        <h2 className="text-3xl font-bold mb-10 text-white">
          Use Case Diagram
        </h2>

        <p className="text-lg text-gray-300 mb-8">
          This diagram outlines how pharmacies and employees interact with the
          order tracking system.
        </p>

        <div className="flex justify-center">
          <Image
            src="/images/use-case-diagram.png"
            alt="Use case diagram for the Pharmacy Order Tracking System"
            width={800}
            height={600}
            className="rounded-xl shadow-lg"
          />
        </div>
      </div>
    </section>
  );
}
