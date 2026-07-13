export default function Contact() {
  return (
    <section
      id="kontak"
      className="py-20 bg-white"
    >
      <div className="max-w-6xl mx-auto px-6">

        {/* Header */}
        <div className="text-center max-w-3xl mx-auto">

          <h2 className="text-3xl md:text-4xl font-bold text-green-800">
            Hubungi BIOTARA
          </h2>

          <p className="mt-4 text-gray-600">
            Tertarik bekerja sama atau ingin mengetahui lebih lanjut tentang
            solusi biogas BIOTARA? Mari berkolaborasi untuk menciptakan energi
            yang lebih bersih dan berkelanjutan.
          </p>

        </div>


        <div className="grid md:grid-cols-2 gap-10 mt-12">


          {/* Contact Information */}
          <div className="bg-green-50 rounded-3xl p-8">

            <h3 className="text-xl font-semibold text-green-800">
              Mari Berkolaborasi
            </h3>

            <p className="mt-3 text-gray-600">
              Bergabung bersama BIOTARA dalam mengembangkan pemanfaatan
              limbah organik menjadi sumber energi terbarukan.
            </p>


            <div className="mt-8 space-y-5">


              <div className="flex items-center gap-4">

                <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center">
                  📍
                </div>

                <div>
                  <p className="font-medium text-green-800">
                    Lokasi
                  </p>
                  <p className="text-gray-600">
                    Indonesia
                  </p>
                </div>

              </div>



              <div className="flex items-center gap-4">

                <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center">
                  ✉️
                </div>

                <div>
                  <p className="font-medium text-green-800">
                    Email
                  </p>
                  <p className="text-gray-600">
                    hello@biotara.id
                  </p>
                </div>

              </div>



              <div className="flex items-center gap-4">

                <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center">
                  📱
                </div>

                <div>
                  <p className="font-medium text-green-800">
                    Telepon
                  </p>
                  <p className="text-gray-600">
                      +62 812-3456-7890
                  </p>
                </div>

              </div>


            </div>

          </div>




          {/* Form */}
          <div className="bg-white rounded-3xl p-8 border border-green-100 shadow-sm">

            <h3 className="text-xl font-semibold text-green-800 mb-6">
              Kirim Pesan
            </h3>


            <form className="space-y-4">

              <input
                type="text"
                placeholder="Nama Lengkap"
                className="
                  w-full
                  px-4
                  py-3
                  rounded-xl
                  border
                  border-green-200
                  focus:outline-none
                  focus:ring-2
                  focus:ring-green-500
                "
              />


              <input
                type="email"
                placeholder="Email"
                className="
                  w-full
                  px-4
                  py-3
                  rounded-xl
                  border
                  border-green-200
                  focus:outline-none
                  focus:ring-2
                  focus:ring-green-500
                "
              />


              <textarea
                rows={5}
                placeholder="Tulis pesan..."
                className="
                  w-full
                  px-4
                  py-3
                  rounded-xl
                  border
                  border-green-200
                  focus:outline-none
                  focus:ring-2
                  focus:ring-green-500
                "
              />


              <button
                type="submit"
                className="
                  w-full
                  bg-green-700
                  text-white
                  py-3
                  rounded-xl
                  font-medium
                  hover:bg-green-800
                  transition
                "
              >
                Kirim Pesan
              </button>


            </form>

          </div>


        </div>

      </div>
    </section>
  );
}