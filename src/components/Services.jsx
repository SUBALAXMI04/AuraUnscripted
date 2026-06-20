import {
  Film,
  Clapperboard,
  PenTool,
  FileText,
  Megaphone,
  Image,
  Smartphone,
  BookOpen,
} from "lucide-react";

export default function Services() {
  const services = [
    {
      icon: <Film size={32} />,
      title: "Video Editing",
      desc: "Professional editing for promotional videos, events and brands.",
    },
    {
      icon: <Clapperboard size={32} />,
      title: "YouTube Editing",
      desc: "Long-form and creator-focused editing optimized for engagement.",
    },
    {
      icon: <Smartphone size={32} />,
      title: "Short Form Content",
      desc: "Reels, Shorts and social content built to stop the scroll.",
    },
    {
      icon: <Megaphone size={32} />,
      title: "Ad Creatives",
      desc: "Performance-focused advertisements and promotional campaigns.",
    },
    {
      icon: <PenTool size={32} />,
      title: "Script Writing",
      desc: "Creative scripts for ads, videos and storytelling.",
    },
    {
      icon: <BookOpen size={32} />,
      title: "Story Writing",
      desc: "Original stories and narrative-driven creative concepts.",
    },
    {
      icon: <FileText size={32} />,
      title: "Content Writing",
      desc: "Brand messaging, captions and content strategy.",
    },
    {
      icon: <Image size={32} />,
      title: "Thumbnail Design",
      desc: "Eye-catching thumbnails designed to improve CTR.",
    },
  ];

  return (
    <section id="services" className="py-24">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-5xl font-bold text-center mb-4">
          Our Services
        </h2>

        <p className="text-center text-gray-400 mb-14">
          Creative solutions designed to tell stories and grow brands.
        </p>

        <div className="grid md:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <div
              key={index}
              className="p-6 rounded-2xl border border-purple-900/30 bg-purple-950/20 hover:border-purple-500 transition"
            >
              <div className="text-purple-400 mb-4">
                {service.icon}
              </div>

              <h3 className="font-bold text-xl mb-3">
                {service.title}
              </h3>

              <p className="text-gray-400">
                {service.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}