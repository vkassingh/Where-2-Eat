import Image from "next/image";
import { restaurants } from "./restaurants";

export default function RestaurantGrid() {
  return (
    <section className="w-full max-w-6xl mx-auto px-4 py-16">
      <p className="text-center text-gray-500 text-xs uppercase tracking-widest mb-8">
        Restaurants joining Where2Eat in Delhi
      </p>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
        {restaurants.map((r) => (
          <div key={r.id} className="group relative rounded-xl overflow-hidden aspect-square bg-white/5">
            <Image
              src={r.img}
              alt={r.name}
              fill
              sizes="(max-width:640px) 50vw, (max-width:1024px) 33vw, 20vw"
              className="object-cover group-hover:scale-105 transition-transform duration-300"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-3">
              <p className="text-white text-xs font-semibold leading-tight">{r.name}</p>
              <p className="text-gray-400 text-[10px]">{r.cuisine}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
