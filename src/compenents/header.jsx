import { BsFillLightbulbFill } from "react-icons/bs";
import { IoDocumentTextSharp } from "react-icons/io5";
import { FaMicrophone } from "react-icons/fa";

function header() {
  return (
<section className="max-w-5xl mx-auto px-6 mt-16">
  <h2 className="text-4xl font-bold text-center text-gray-900 mb-10">
    Understand books in few minutes
  </h2>

  <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
    {/* Column 1 */}
    <div className="flex flex-col items-center">
      <IoDocumentTextSharp size={48} className="mb-4 text-gray-900"  />
      <h3 className="text-3xl font-semibold text-gray-900 mb-2">
        Read or listen
      </h3>
      <p className="text-gray-600 text-lg leading-relaxed">
        Save time by getting the <br />
        core ideas from the best <br />
        books.
      </p>
    </div>

    {/* Column 2 */}
    <div className="flex flex-col items-center">
     <BsFillLightbulbFill size={48} className="mb-4 text-gray-900" />
      <h3 className="text-3xl font-semibold text-gray-900 mb-2">
        Find your next read
      </h3>
      <p className="text-gray-600 text-lg leading-relaxed">
        Explore book lists and personalized recommendations.
      </p>
    </div>

    {/* Column 3 */}
    <div className="flex flex-col items-center">
      <FaMicrophone size={48} className="mb-4 text-gray-900" />
      <h3 className="text-3xl font-semibold text-gray-900 mb-2">
        Briefcasts
      </h3>
      <p className="text-gray-600 text-lg leading-relaxed">
        Gain valuable insights from briefcasts
      </p>
    </div>
  </div>
</section>
  );
}

export default header;