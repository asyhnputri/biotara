import Image from "next/image";

export default function MobilePreview() {
  const previews = [
    {
      image: "/images/preview/dashboard.png",
      title: "Dashboard Utama",
      desc: "Melihat ringkasan performa sistem biogas dalam satu tampilan.",
    },
    {
      image: "/images/preview/monitoring.png",
      title: "Monitoring Real-Time",
      desc: "Memantau kondisi dan aktivitas sistem biogas secara langsung.",
    },
    {
      image: "/images/preview/ai.png",
      title: "AI Assistant",
      desc: "Memberikan analisis dan rekomendasi berbasis data.",
    },
    {
      image: "/images/preview/distribusi.png",
      title: "Distribusi Energi",
      desc: "Mengelola proses distribusi energi biogas secara efisien.",
    },
    {
      image: "/images/preview/pemeliharaan.png",
      title: "Pemeliharaan Sistem",
      desc: "Membantu menjaga performa instalasi melalui monitoring perawatan.",
    },
    {
      image: "/images/preview/laporan-esg.png",
      title: "Laporan ESG",
      desc: "Menyediakan laporan dampak lingkungan dan keberlanjutan.",
    },
    {
      image: "/images/preview/profile.png",
      title: "Profile Pengguna",
      desc: "Mengelola informasi akun dan aktivitas pengguna.",
    },
  ];

  return (
    <section
      id="mobile-preview"
      className="py-20 bg-green-50"
    >

      <div className="max-w-6xl mx-auto px-6">

        {/* Heading */}
        <div className="text-center max-w-3xl mx-auto">

          <h2 className="text-3xl md:text-4xl font-bold text-green-800">
            Preview Aplikasi BIOTARA
          </h2>

          <p className="mt-4 text-gray-600">
            Jelajahi fitur digital BIOTARA yang membantu pengguna
            memantau, mengelola, dan mengoptimalkan sistem biogas
            secara lebih mudah.
          </p>

        </div>


        {/* Preview Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 mt-14">

          {previews.map((item) => (

            <div
              key={item.title}
              className="
                bg-white
                rounded-3xl
                p-5
                border
                border-green-100
                hover:shadow-xl
                transition
                hover:-translate-y-2
              "
            >

              {/* Phone Image */}
              <div className="relative flex justify-center">

                <div
                  className="
                    absolute
                    inset-0
                    bg-green-300
                    blur-3xl
                    opacity-30
                    rounded-full
                  "
                />

                <Image
                  src={item.image}
                  alt={item.title}
                  width={180}
                  height={380}
                  className="
                    relative
                    rounded-[28px]
                    object-contain
                  "
                />

              </div>


              {/* Text */}
              <div className="mt-6 text-center">

                <h3 className="font-semibold text-green-800">
                  {item.title}
                </h3>

                <p className="text-sm text-gray-600 mt-2 leading-relaxed">
                  {item.desc}
                </p>

              </div>


            </div>

          ))}

        </div>

      </div>

    </section>
  );
}