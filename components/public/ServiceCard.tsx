import Link from "next/link";
import { Service } from "@/types/index";

interface ServiceCardProps {
    service: Service;
}

const CATEGORY_COLORS: Record<string, string> = {
    "Personal Training": "bg-[#f3a829] text-[#24122a]",
    "Yoga": "bg-[#208ec4] text-white",
    "HIIT": "bg-[#df2936] text-white",
    "Nutrition Consult": "bg-[#763a76] text-white",
};

export default function ServiceCard({ service }: ServiceCardProps) {
    const categoryColor =
        CATEGORY_COLORS[service.category] ?? "bg-[#fff1f1] text-[#763a76]";

    return (
        <div className="border border-[#f3a829]/25 bg-white/95 rounded-2xl overflow-hidden hover:shadow-[0_24px_60px_-32px_rgba(118,58,118,0.55)] transition-all group">

            <div className="relative overflow-hidden">
                <img
                    src={service.image}
                    alt={service.name}
                    className="w-full h-52 object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute top-3 left-3">
                    <span className={`text-xs px-2.5 py-1 rounded-full font-medium ${categoryColor}`}>
                        {service.category}
                    </span>
                </div>
            </div>

            <div className="p-5 flex flex-col gap-3">

                <div>
                    <h3 className="font-semibold text-[#24122a] text-base">
                        {service.name}
                    </h3>
                    <p className="text-[#6c4f74] text-xs mt-1 leading-relaxed line-clamp-2">
                        {service.description}
                    </p>
                </div>

                <div className="flex items-center gap-3 text-xs text-[#208ec4] font-medium">
                    <span>{service.duration} mins</span>
                    <span>•</span>
                    <span>1 on 1 session</span>
                </div>

                <div className="flex items-center justify-between pt-2 border-t border-[#fff1f1]">
                    <p className="text-lg font-bold text-[#763a76]">
                        ₹{service.price.toLocaleString("en-IN")}
                    </p>
                    <Link
                        href={`/book/${service._id}`}
                        className="bg-[#df2936] text-white text-xs px-4 py-2 rounded-full hover:bg-[#b9202a] transition-colors font-semibold"
                    >
                        Book now
                    </Link>
                </div>

            </div>

        </div>
    );
}