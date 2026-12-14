import { featuredServices, secondaryServices } from "@/content/services";
import { photos } from "@/content/gallery";
import ServiceList from "@/components/home/ServiceList";

const all = [...featuredServices, ...secondaryServices];

export default function Services() {
  const items = all.map((s) => ({
    title: s.title,
    desc: s.desc,
    link: s.link ?? "/services",
    photo: s.photo,
    alt: photos.find((p) => p.src === s.photo)?.alt ?? "",
    caption: photos.find((p) => p.src === s.photo)?.caption ?? s.title,
  }));
  return (
    <section id="services" className="section-y scroll-mt-24">
      <div className="container-x">
        <ServiceList items={items} />
      </div>
    </section>
  );
}
