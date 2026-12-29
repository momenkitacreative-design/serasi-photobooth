"use client";
import { useState } from "react";
export default function Home() {
  const [booking, setBooking] = useState({
  nama: "",
  whatsapp: "",
  jenisAcara: "",
  tanggal: "",
  lokasi: "",
  paket: "",
  catatan: "",
});
  
  const handleBooking = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const pesan = `Halo Serasi Photobooth, saya ingin melakukan booking.
      Nama: ${booking.nama}
      Nomor WhatsApp: ${booking.whatsapp}
      Jenis Acara: ${booking.jenisAcara}
      Tanggal Acara: ${booking.tanggal}
      Lokasi: ${booking.lokasi}
      Paket: ${booking.paket}
      Catatan: ${booking.catatan || "-"}
      Mohon informasi ketersediaan tanggal dan detail selanjutnya. Terima kasih.`;
    const url = `https://wa.me/6282339706925?text=${encodeURIComponent(pesan)}`;
    window.open(url, "_blank");
  };

  return (
    <main className="min-h-screen bg-[#faf9f6] text-[#252525]">
      <nav className="flex items-center justify-between px-8 py-6 md:px-16">
        <h1 className="text-2xl font-semibold tracking-widest">
          <img
            src="/logo-serasi.png"
            alt="Logo Serasi"
            className="h-25 w-auto object-contain"
          />
        </h1>

        <div className="hidden items-center gap-8 text-sm md:flex">
          <a href="#" className="hover:text-stone-500">Beranda</a>
          <a href="#paket" className="hover:text-stone-500">Paket</a>
          <a href="#galeri" className="hover:text-stone-500">Galeri</a>
          <a href="#tentang" className="hover:text-stone-500">Tentang Kami</a>
          <a href="#kontak" className="hover:text-stone-500">Kontak</a>
          <a href="#booking" className="hover:text-stone-500">Booking</a>
        </div>
      </nav> 


      {/* NAVIGASI MOBILE */}
      <div className="flex flex-wrap justify-center gap-x-5 gap-y-4 border-t border-stone-200 px-5 py-5 text-xs md:hidden">
        <a href="#" className="hover:text-stone-500">Beranda</a>
        <a href="#paket" className="hover:text-stone-500">Paket</a>
        <a href="#galeri" className="hover:text-stone-500">Galeri</a>
        <a href="#tentang" className="hover:text-stone-500">Tentang Kami</a>
        <a href="#kontak" className="hover:text-stone-500">Kontak</a>
        <a href="#booking" className="hover:text-stone-500">Booking</a>
      </div>


      <section className="flex min-h-[80vh] flex-col items-center justify-center px-6 text-center">
        <p className="mb-6 text-xs tracking-[0.4em] text-stone-500">
          MAKE IT SERASI
        </p>

        <h2 className="max-w-3xl text-5xl font-light leading-tight md:text-7xl">
          Abadikan Momen,
          <br />
          Ciptakan Kenangan.
        </h2>

        <p className="mt-6 max-w-lg text-sm leading-7 text-stone-500">
          Make every moment memorable with
          Serasi Photobooth.
        </p>

        <a
          href="#paket"
          className="mt-10 border border-[#252525] px-10 py-4 text-xs tracking-widest transition hover:bg-[#252525] hover:text-white"
        >
          EXPLORE OUR PACKAGES
        </a>
      </section>

      <section id="paket" className="px-8 py-24 md:px-16">
        <div className="mx-auto max-w-6xl">
          <div className="mb-16 text-center">
            <p className="mb-4 text-xs tracking-[0.4em] text-stone-500">
              LAYANAN KAMI
            </p>

            <h2 className="text-4xl font-light md:text-5xl">
              Pilihan Layanan
            </h2>

            <p className="mt-5 text-sm text-stone-500">
              Temukan pengalaman photobooth yang sesuai dengan acara Anda.
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2">
            <div className="group border border-stone-200 bg-[#fffefa] p-10 text-center transition-all duration-500 hover:-translate-y-2 hover:shadow-xl">
              <span className="text-xs tracking-[0.3em] text-stone-400">
                01 — DIGITAL
              </span>

              <h3 className="mt-5 text-2xl font-light tracking-wide">
                File Only
              </h3>

              <div className="mx-auto my-6 h-px w-12 bg-stone-300"></div>

              <p className="text-sm leading-7 text-stone-500">
                Abadikan setiap momen melalui hasil foto digital
                yang dapat Anda simpan dan bagikan.
              </p>
                <a
                  href="#detail-file-only"
                  className="mt-8 inline-block border border-stone-300 px-8 py-3 text-xs tracking-[0.2em] transition-all duration-300 hover:bg-[#252525] hover:text-white"
                >
                  LIHAT PAKET
                </a>
            </div>

          <div className="group border border-stone-200 bg-[#fffefa] p-10 text-center transition-all duration-500 hover:-translate-y-2 hover:shadow-xl">
            <span className="text-xs tracking-[0.3em] text-stone-400">
              02 — PRINT
            </span>

            <h3 className="mt-5 text-2xl font-light tracking-wide">
              Photo Print
            </h3>

            <div className="mx-auto my-6 h-px w-12 bg-stone-300"></div>

            <p className="text-sm leading-7 text-stone-500">
              Nikmati pengalaman photobooth dengan foto cetak
              sebagai kenangan istimewa dari acara Anda.
            </p>
                <a
                  href="#detail-photo-print"
                  className="mt-8 inline-block border border-stone-300 px-8 py-3 text-xs tracking-[0.2em] transition-all duration-300 hover:bg-[#252525] hover:text-white"
                >
                  LIHAT PAKET
                </a>
          </div>
        </div>
      </div>
    </section>

    {/* DETAIL FILE ONLY */}
    <section
      id="detail-file-only"
      className="bg-[#fffefa] px-6 py-24"
    >
      <div className="mx-auto max-w-5xl">

        <div className="mb-12 text-center">
          <span className="text-xs tracking-[0.3em] text-stone-400">
            OUR PACKAGES
          </span>

          <h2 className="mt-4 text-3xl font-light tracking-wide">
            File Only
          </h2>

          <p className="mt-4 text-sm text-stone-500">
            Paket photobooth dengan hasil foto digital.
          </p>
          <div className="mt-12 grid grid-cols-1 gap-4 md:grid-cols-2">
            {[
              { duration: "4 Jam", price: "Rp1.400.000" },
              { duration: "5 Jam", price: "Rp1.600.000" },
              { duration: "6 Jam", price: "Rp1.850.000" },
              { duration: "7 Jam", price: "Rp2.100.000" },
              { duration: "8 Jam", price: "Rp2.350.000" },
              { duration: "9 Jam", price: "Rp2.600.000" },
              { duration: "10 Jam", price: "Rp2.850.000" },
            ].map((item) => (
              <div
                key={item.duration}
                className="group flex h-full flex-col border border-stone-200 bg-[#fffefa] p-6 transition-all duration-500 hover:-translate-y-1 hover:shadow-lg"
              >
                <span className="text-sm text-stone-500">
                  {item.duration}
                </span>

                <span className="mt-3 text-lg font-medium">
                  {item.price}
                </span>

                <a
                  href={`https://wa.me/6282339706925?text=${encodeURIComponent(
                    `Halo Serasi Photobooth, saya tertarik dengan paket File Only ${item.duration} dengan harga ${item.price}. Apakah tanggal acara saya masih tersedia?`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-auto inline-block self-start border border-stone-300 px-6 py-3 text-xs tracking-widest transition-all duration-300 hover:bg-[#252525] hover:text-white"
                >
                  BOOKING VIA WHATSAPP
                </a>
              </div>
            ))}
          </div>
        </div>
        <div className="mt-10 border-t border-stone-200 pt-8 text-center">
          <p className="text-sm text-stone-500">
            Free transport untuk area Denpasar.
          </p>

          <p className="mt-2 text-xs text-stone-400">
            Untuk area di luar Denpasar, biaya transportasi
            akan diinformasikan melalui WhatsApp.
          </p>
        </div>
      </div>
    </section>

    {/* DETAIL PHOTO PRINT */}
    <section
      id="detail-photo-print"
      className="bg-[#faf9f6] px-6 py-24"
    >
      <div className="mx-auto max-w-5xl">

        <div className="mb-12 text-center">
          <span className="text-xs tracking-[0.3em] text-stone-400">
            OUR PACKAGES
          </span>

          <h2 className="mt-4 text-3xl font-light tracking-wide">
            Photo Print
          </h2>

          <p className="mt-4 text-sm text-stone-500">
            Paket photobooth dengan hasil foto cetak
            sebagai kenangan istimewa.
          </p>
          <div className="mt-12 grid grid-cols-1 gap-4 md:grid-cols-2">
            {[
              { print: "100 Print", duration: "Maks. 4 Jam", price: "Rp2.350.000" },
              { print: "150 Print", duration: "Maks. 5 Jam", price: "Rp2.800.000" },
              { print: "200 Print", duration: "Maks. 6 Jam", price: "Rp3.300.000" },
              { print: "200 Print", duration: "Maks. 7 Jam", price: "Rp3.600.000" },
              { print: "300 Print", duration: "Maks. 8 Jam", price: "Rp4.250.000" },
              { print: "300 Print", duration: "Maks. 9 Jam", price: "Rp4.550.000" },
              { print: "400 Print", duration: "Maks. 10 Jam", price: "Rp5.200.000" },
            ].map((item, index) => (
              <div
                key={item.duration}
                className="group flex h-full flex-col border border-stone-200 bg-[#fffefa] p-6 transition-all duration-500 hover:-translate-y-1 hover:shadow-lg"
              >
                <span className="text-sm text-stone-500">
                  {item.duration}
                </span>

                <span className="mt-3 text-lg font-medium">
                  {item.price}
                </span>

                <a
                  href={`https://wa.me/6282339706925?text=${encodeURIComponent(
                    `Halo Serasi Photobooth, saya tertarik dengan paket Photo Print ${item.print}, durasi ${item.duration}, dengan harga ${item.price}. Apakah tanggal acara saya masih tersedia?`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-auto inline-block self-start border border-stone-300 px-6 py-3 text-xs tracking-widest transition-all duration-300 hover:bg-[#252525] hover:text-white"
                >
                  BOOKING VIA WHATSAPP
                </a>
              </div>
            ))}
          </div>
        </div>
        <div className="mt-10 border-t border-stone-200 pt-8 text-center">
          <p className="text-sm text-stone-500">
            Free transport untuk area Denpasar.
          </p>

          <p className="mt-2 text-xs text-stone-400">
            Untuk area di luar Denpasar, biaya transportasi
            akan diinformasikan melalui WhatsApp.
          </p>
        </div>
      </div>
    </section>

    <section id="galeri" className="bg-white px-8 py-24 md:px-16">
      <div className="mx-auto max-w-6xl">
        <div className="mb-16 text-center">
          <p className="mb-4 text-xs tracking-[0.4em] text-stone-500">
            MOMEN BERSAMA SERASI
          </p>

          <h2 className="text-4xl font-light md:text-5xl">
            Galeri Kami
          </h2>

          <p className="mt-5 text-sm text-stone-500">
            Beberapa momen istimewa yang telah kami abadikan.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
          <img src="/gallery/serasi-01.jpg" alt="Photobooth Serasi 1" className="h-64 w-full object-cover" />
          <img src="/gallery/serasi-02.jpg" alt="Photobooth Serasi 2" className="h-64 w-full object-cover" />
          <img src="/gallery/serasi-03.jpg" alt="Photobooth Serasi 3" className="h-64 w-full object-cover" />
          <img src="/gallery/serasi-04.jpg" alt="Photobooth Serasi 4" className="h-64 w-full object-cover" />
        </div>
      </div>
    </section>
    <section id="tentang" className="bg-[#f5f3ef] px-8 py-24 md:px-16">
      <div className="mx-auto max-w-3xl text-center">
        <p className="mb-5 text-xs tracking-[0.4em] text-stone-500">
          CERITA KAMI
        </p>

        <h2 className="text-4xl font-light md:text-5xl">
          Tentang Serasi
        </h2>

        <p className="mt-10 text-base leading-8 text-stone-600">
          Serasi Photobooth hadir untuk mengabadikan setiap momen
          istimewa melalui pengalaman fotografi yang berkesan.
          Dengan sentuhan sederhana dan elegan, kami percaya
          setiap momen memiliki cerita yang layak dikenang.
        </p>

        <p className="mt-8 text-xs tracking-[0.3em] text-stone-500">
          MAKE IT SERASI
        </p>
      </div>
    </section>

    <section id="kontak" className="bg-[#252525] px-8 py-24 text-center text-white">
      <div className="mx-auto max-w-2xl">
        <p className="mb-5 text-xs tracking-[0.4em] text-stone-400">
          LET'S CREATE MEMORIES
        </p>

        <h2 className="text-4xl font-light md:text-5xl">
          Jadikan Momen Anda Lebih Berkesan
        </h2>

        <p className="mt-6 text-sm leading-7 text-stone-300">
          Ceritakan acara istimewa Anda kepada kami.
          Kami siap membantu menghadirkan pengalaman photobooth
          yang sesuai dengan kebutuhan Anda.
        </p>

        <a
          href="https://wa.me/6282339706925"
          target="_blank"
          rel="noopener noreferrer"
          className="mt-10 inline-block border border-white px-10 py-4 text-xs tracking-widest transition hover:bg-white hover:text-black"
        >
          HUBUNGI KAMI
        </a>
      </div>
    </section>
    
    {/* FORM BOOKING */}
    <section id="booking" className="bg-[#faf9f6] px-6 py-24">
      <div className="mx-auto max-w-3xl">

        <div className="mb-12 text-center">
          <p className="text-xs tracking-[0.4em] text-stone-500">
            RESERVATION
          </p>

          <h2 className="mt-4 text-4xl font-light">
            Booking Serasi
          </h2>

          <p className="mt-5 text-sm text-stone-500">
            Ceritakan detail acara Anda kepada kami.
          </p>
        </div>
        {/* KODE NAMA LENGKAP TARUH DI SINI */}
        <form onSubmit={handleBooking} className="mt-10">
          <div className="mt-10">
              <label className="mb-2 block text-sm text-stone-600">
                Nama Lengkap
              </label>

              <input
                type="text"
                placeholder="Masukkan nama lengkap Anda"
                value={booking.nama}
                onChange={(e) =>
                  setBooking({ ...booking, nama: e.target.value })
                }
                required
                className="w-full border border-stone-300 bg-white px-4 py-4 text-sm outline-none transition focus:border-[#252525]"
              />
        </div>
        <div className="mt-6">
          <label className="mb-2 block text-sm text-stone-600">
            Nomor WhatsApp
          </label>

          <input
            type="tel"
            placeholder="Contoh: 082233445566"
            value={booking.whatsapp}
            onChange={(e) =>
              setBooking({ ...booking, whatsapp: e.target.value })
            }
            required
            className="w-full border border-stone-300 bg-white px-4 py-4 text-sm outline-none transition focus:border-[#252525]"
          />
        </div>
        <div className="mt-6">
          <label className="mb-2 block text-sm text-stone-600">
            Jenis Acara
          </label>

          <select
            value={booking.jenisAcara}
            onChange={(e) =>
              setBooking({ ...booking, jenisAcara: e.target.value })
            }
            required
            className="w-full border border-stone-300 bg-white px-4 py-4 text-sm outline-none transition focus:border-[#252525]"
          >
            <option value="">Pilih jenis acara</option>
            <option value="Wedding">Wedding</option>
            <option value="Engagement">Engagement</option>
            <option value="Birthday">Birthday</option>
            <option value="Corporate Event">Corporate Event</option>
            <option value="Graduation">Graduation</option>
            <option value="Other">Lainnya</option>
          </select>
        </div>
        <div className="mt-6">
          <label className="mb-2 block text-sm text-stone-600">
            Tanggal Acara
          </label>

          <input
            type="date"
            value={booking.tanggal}
            onChange={(e) =>
              setBooking({ ...booking, tanggal: e.target.value })
            }
            required
            className="w-full border border-stone-300 bg-white px-4 py-4 text-sm outline-none transition focus:border-[#252525]"
          />
        </div>
        <div className="mt-6">
          <label className="mb-2 block text-sm text-stone-600">
            Lokasi Acara
          </label>

          <input
            type="text"
            placeholder="Contoh: The Trans Resort Bali, Seminyak"
            value={booking.lokasi}
            onChange={(e) =>
              setBooking({ ...booking, lokasi: e.target.value })
            }
            required
            className="w-full border border-stone-300 bg-white px-4 py-4 text-sm outline-none transition focus:border-[#252525]"
          />
        </div>
        <div className="mt-6">
          <label className="mb-2 block text-sm text-stone-600">
            Pilihan Paket
          </label>

          <select
            value={booking.paket}
            onChange={(e) =>
              setBooking({ ...booking, paket: e.target.value })
            }
            required
            className="w-full border border-stone-300 bg-white px-4 py-4 text-sm outline-none transition focus:border-[#252525]"
          >
            <option value="">Pilih paket photobooth</option>
            <option value="File Only">File Only</option>
            <option value="Photo Print">Photo Print</option>
          </select>
        </div>
        <div className="mt-6">
          <label className="mb-2 block text-sm text-stone-600">
            Catatan Tambahan
          </label>

          <textarea
            rows={4}
            placeholder="Tuliskan kebutuhan atau permintaan khusus Anda..."
            value={booking.catatan}
            onChange={(e) =>
              setBooking({ ...booking, catatan: e.target.value })
            }
            className="w-full border border-stone-300 bg-white px-4 py-4 text-sm outline-none transition focus:border-[#252525]"
          />
        </div>
          <button
            type="submit"
            className="mt-8 w-full bg-[#252525] px-8 py-4 text-xs tracking-[0.2em] text-white transition hover:bg-stone-700"
          >
            KIRIM BOOKING VIA WHATSAPP
          </button>
        </form>
      </div>
    </section>
    <footer className="bg-[#252525] text-white px-6 py-12">
      <div className="max-w-6xl mx-auto flex flex-col items-center text-center gap-5">
        <img
          src="/logo-serasi.png"
          alt="Logo Serasi"
          className="h-16 w-auto object-contain"
        />

        <p className="text-sm tracking-[0.3em]">
          MAKE IT SERASI
        </p>

        <div className="flex gap-6 text-sm">
          <a href="https://instagram.com/serasi_photobooth" target="_blank">
            Instagram
          </a>

          <a href="https://wa.me/6282339706925" target="_blank">
            WhatsApp
          </a>
        </div>

        <p className="text-xs text-gray-400">
          © 2026 Serasi Photobooth. All rights reserved.
        </p>
      </div>
    </footer>
    </main>
  );
}