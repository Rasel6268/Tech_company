import Link from "next/link";
import { ArrowRight } from "lucide-react";

const CTA = ({
  title,
  description,
  buttonText = "Start a Conversation",
  buttonLink = "/contact",
}) => {
  const isExternal =
    buttonLink.startsWith("mailto:") || buttonLink.startsWith("http");

  return (
    <div className="bg-[#090e1a] text-white rounded-lg p-7 sm:p-9 lg:p-10 border border-slate-800">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div className="max-w-xl">
          <h3 className="heading-sub text-white mb-2">{title}</h3>
          <p className="body-copy text-slate-300">{description}</p>
        </div>

        <div className="shrink-0">
          {isExternal ? (
            <a
              href={buttonLink}
              className="inline-flex items-center gap-2 px-5 py-3 bg-blue-600 hover:bg-blue-500 text-white text-sm font-medium rounded-md transition-all duration-200 active:scale-[0.985] group"
            >
              <span>{buttonText}</span>
              <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
            </a>
          ) : (
            <Link
              href={buttonLink}
              className="inline-flex items-center gap-2 px-5 py-3 bg-blue-600 hover:bg-blue-500 text-white text-sm font-medium rounded-md transition-all duration-200 active:scale-[0.985] group"
            >
              <span>{buttonText}</span>
              <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
            </Link>
          )}
        </div>
      </div>
    </div>
  );
};

export default CTA;
