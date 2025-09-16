import { Link } from "react-router-dom";
import { Users, Heart } from "lucide-react";

export const BeneficiaryStories = () => {
  return (
    <section className="bg-gray-50 py-20 px-6 font-semibold">
      <div className="max-w-6xl mx-auto text-center">
        <h2 className="text-4xl font-bold text-gray-900 mb-6">
          Beneficiary Stories – Voices of Hope
        </h2>
        <p className="text-lg text-gray-700 mb-12 max-w-3xl mx-auto leading-relaxed">
          Our platform is more than a donation system – it’s a bridge between
          compassion and dreams. Every contribution gives hope to someone who
          thought the sacred journey of Hajj or Umrah was beyond their reach.
          This is about dignity, faith, and the strength of a caring community.
        </p>

        {/* Quran + Hadith Side by Side */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          {/* Quran Verse Card */}
          <div className="bg-white shadow-lg rounded-xl p-8 flex flex-col items-center">
            <div className="bg-emerald-100 border-l-4 border-emerald-500 p-4 rounded-md max-w-md mb-6">
              <p className="italic text-gray-800 text-lg">
                “And complete the Hajj and ‘Umrah for Allah...” <br />
                <span className="text-sm">(Surah Al-Baqarah 2:196)</span>
              </p>
            </div>
            <img
              src="/images/quran.jpeg"
              alt="Quran"
              className="w-44 h-44 object-contain"
            />
          </div>

          {/* Hadith Card */}
          <div className="bg-white shadow-lg rounded-xl p-8 flex flex-col items-center">
            <img
              src="/images/hadith.jpeg"
              alt="Hadith Book"
              className="w-36 h-40 object-contain mb-4"
            />
            <div className="bg-amber-100 border-l-4 border-amber-500 p-4 rounded-md max-w-md">
              <p className="italic text-gray-800 text-lg">
                The Prophet ﷺ said: <br />
                <span className="font-semibold">
                  “Whoever relieves a believer’s distress, Allah will relieve
                  him of distress on the Day of Judgment.”
                </span>{" "}
                <br />
                <span className="text-sm">(Sahih Muslim)</span>
              </p>
            </div>
          </div>
        </div>

        <p className="text-lg text-gray-700 mb-6 max-w-4xl mx-auto leading-relaxed">
          Behind every application is a story – a mother praying for her
          children, a father saving for years but never reaching the goal, or
          an elder yearning to complete their religious obligation. By uniting
          as a community, we make these dreams come true. The impact of your
          generosity echoes across generations.
        </p>

        <p className="text-lg text-gray-700 mb-6 max-w-4xl mx-auto leading-relaxed">
          These stories aren’t just about individuals – they are about us, as a
          global ummah, standing together. Each donor becomes part of a
          narrative of compassion, fulfilling not only the pilgrim’s dream but
          also embodying the Prophetic spirit of mercy and brotherhood.
        </p>

        <Link
          to="/community"
          className="inline-block mt-6 bg-emerald-600 text-white font-semibold py-3 px-8 rounded-lg shadow hover:bg-emerald-700 transition"
        >
          Explore Community Stories
        </Link>
      </div>
    </section>
  );
};

export default BeneficiaryStories;
