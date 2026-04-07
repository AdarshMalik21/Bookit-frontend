import Link from "next/link";

export default function Hero() {
    return (
        <section className="relative overflow-hidden text-white min-h-[90vh] flex items-center bg-[linear-gradient(120deg,#763a76_0%,#208ec4_45%,#df2936_100%)]">
            <div className="absolute -top-24 -left-12 w-72 h-72 rounded-full bg-[#f3a829]/45 blur-3xl" />
            <div className="absolute bottom-0 right-0 w-80 h-80 rounded-full bg-[#fff1f1]/20 blur-3xl" />
            <div className="max-w-6xl mx-auto px-6 py-20 w-full relative z-10">

                <div className="max-w-2xl flex flex-col gap-8">

                    <div className="flex gap-2 flex-wrap">
                        <span className="text-xs bg-[#f3a829] text-[#231126] px-3 py-1 rounded-full font-semibold">
                            Personal trainer
                        </span>
                        <span className="text-xs border border-white/35 text-white/80 px-3 py-1 rounded-full">
                            Ghaziabad, NCR
                        </span>
                        <span className="text-xs border border-white/35 text-white/80 px-3 py-1 rounded-full">
                            Online sessions available
                        </span>
                    </div>

                    <h1 className="text-5xl md:text-6xl font-bold leading-tight tracking-tight">
                        Book your session,{" "}
                        <span className="text-[#f3a829]">
                            transform your body.
                        </span>
                    </h1>

                    <p className="text-[#fff1f1] text-lg leading-relaxed max-w-xl">
                        Personalised fitness training, yoga, HIIT, and nutrition
                        consulting — tailored to your goals and schedule. Book a
                        slot in under 2 minutes.
                    </p>

                    <div className="flex gap-4 flex-wrap">
                        <Link
                            href="#services"
                            className="bg-[#f3a829] text-[#2b1630] px-8 py-3.5 rounded-full text-sm font-semibold hover:bg-[#ffd16d] transition-colors"
                        >
                            View services
                        </Link>
                        <Link
                            href="#services"
                            className="border border-[#fff1f1]/70 text-white px-8 py-3.5 rounded-full text-sm hover:bg-[#fff1f1]/15 transition-colors"
                        >
                            How it works
                        </Link>
                    </div>

                    <div className="flex gap-10 pt-6 border-t border-[#fff1f1]/35">
                        <div>
                            <p className="text-2xl font-bold text-[#f3a829]">500+</p>
                            <p className="text-xs text-[#fff1f1] mt-1">Sessions completed</p>
                        </div>
                        <div>
                            <p className="text-2xl font-bold text-[#f3a829]">4</p>
                            <p className="text-xs text-[#fff1f1] mt-1">Services offered</p>
                        </div>
                        <div>
                            <p className="text-2xl font-bold text-[#f3a829]">4.9★</p>
                            <p className="text-xs text-[#fff1f1] mt-1">Avg rating</p>
                        </div>
                    </div>

                </div>

            </div>
        </section>
    );
}