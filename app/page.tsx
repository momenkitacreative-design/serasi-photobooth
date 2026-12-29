"use client";
import { useState } from "react";
import Script from "next/script";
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

  const [selectedImage, setSelectedImage] = useState<string | null>(null);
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
      
      {/* HEADER */}
      <header className="border-b border-stone-100 bg-white">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5 md:px-12">
          <a href="#" aria-label="Serasi Photobooth - Beranda">
            <img
              src="/logo-serasi.png"
              alt="Serasi Photobooth"
              className="h-16 w-auto object-contain"
            />
          </a>

          <div className="hidden items-center gap-8 text-[10px] tracking-[0.2em] md:flex">
            <a href="#" className="hover:text-stone-400">HOME</a>
            <a href="#paket" className="hover:text-stone-400">PACKAGES</a>
            <a href="#galeri" className="hover:text-stone-400">GALLERY</a>
            <a href="#tentang" className="hover:text-stone-400">ABOUT</a>
            <a href="#booking" className="border border-stone-800 px-5 py-3 transition hover:bg-stone-900 hover:text-white">
              BOOK NOW
            </a>
          </div>
        </nav>

        {/* NAVIGASI MOBILE */}
        <div className="flex justify-center gap-5 overflow-x-auto border-t border-stone-100 px-4 py-4 text-[10px] tracking-widest md:hidden">
          <a href="#">HOME</a>
          <a href="#paket">PACKAGES</a>
          <a href="#galeri">GALLERY</a>
          <a href="#tentang">ABOUT</a>
          <a href="#booking">BOOKING</a>
        </div>
      </header>

      {/* HERO EDITORIAL */}
      <section className="bg-white px-6 pb-16 pt-10 md:px-12 md:pb-24 md:pt-14">
        <div className="mx-auto max-w-7xl">
          <div className="mb-6 text-center">
            <p className="text-[10px] tracking-[0.4em] text-stone-400 md:text-xs">
              PHOTOGRAPHY · MOMENTS · MEMORIES
            </p>
          </div>

          {/* HERO IMAGE */}
          <div className="relative mt-6 h-[420px] w-full overflow-hidden md:h-[620px]">
            <img
              src="/hero/serasi-hero.png"
              alt="Serasi Photobooth"
              className="absolute inset-0 h-full w-full object-cover"
            />

            {/* OVERLAY */}
            <div className="absolute inset-0 bg-black/35" />

            {/* HERO TEXT */}
            <div className="absolute bottom-10 left-6 right-6 z-10 md:bottom-20 md:left-16 md:right-auto md:max-w-2xl">
              <p className="text-[10px] tracking-[0.4em] text-white/80">
                SERASI PHOTOBOOTH · BALI
              </p>

              <h1 className="mt-5 font-serif text-4xl leading-tight text-white md:text-6xl">
                Every Moment,
                <br />
                Beautifully Remembered.
              </h1>

              <p className="mt-5 max-w-md text-sm leading-7 text-white/80">
                Capturing the beauty of your most meaningful moments.
              </p>

              <a
                href="#paket"
                className="mt-7 inline-block border border-white px-7 py-4 text-[10px] tracking-[0.2em] text-white transition hover:bg-white hover:text-black"
              >
                EXPLORE OUR PACKAGES ↗
              </a>
            </div>
          </div>

          <div className="mt-6 flex items-center justify-between text-[9px] tracking-[0.2em] text-stone-400">
            <span>MAKE IT SERASI</span>
            <span>DENPASAR · BALI</span>
          </div>
        </div>
      </section>


      {/* EXPERIENCE */}
      <section className="bg-[#f8f8f6] px-6 py-16 md:px-12 md:py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-12 md:grid-cols-2 md:gap-24">
          <div>
            <p className="text-[10px] tracking-[0.4em] text-stone-400">
              THE SERASI EXPERIENCE
            </p>

            <h2 className="mt-7 font-serif text-4xl leading-tight text-stone-900 md:text-6xl">
              More Than Just
              <br />
              A Photograph.
            </h2>
          </div>

          <div>
            <p className="text-sm leading-8 text-stone-600 md:text-base">
              Setiap perayaan memiliki cerita, tawa, dan momen
              yang layak dikenang. Serasi Photobooth hadir untuk
              menjadikan setiap momen tersebut lebih istimewa.
            </p>

            <p className="mt-6 text-sm leading-8 text-stone-600 md:text-base">
              Dengan pengalaman photobooth yang elegan,
              kami membantu Anda dan para tamu membawa pulang
              kenangan indah dari setiap perayaan.
            </p>

            <p className="mt-8 text-[10px] tracking-[0.3em] text-stone-400">
              SIMPLE MOMENTS. LASTING MEMORIES.
            </p>
          </div>
        </div>
      </section>

      {/* OUR COMMITMENT */}
      <section className="bg-white px-6 py-14 md:px-12 md:py-20">
        <div className="mx-auto max-w-7xl">

          <div className="grid gap-12 md:grid-cols-3 md:gap-20">

            <div className="md:sticky md:top-24 md:self-start">
              <p className="text-[10px] tracking-[0.4em] text-stone-400">
                THE SERASI STANDARD
              </p>

              <h2 className="mt-6 font-serif text-5xl leading-tight text-stone-900 md:text-6xl">
                Our
                <br />
                Commitment.
              </h2>

              <p className="mt-6 text-sm leading-7 text-stone-500">
                A better experience, backed by our promises.
                Setiap detail kami persiapkan untuk memberikan
                pengalaman terbaik bagi Anda.
              </p>

              <p className="mt-10 text-[10px] tracking-[0.3em] text-stone-400">
                MAKE IT SERASI.
              </p>
            </div>

            <div className="grid gap-x-10 md:col-span-2 sm:grid-cols-2">

              {[
                { n: "01", title: "Unlimited Retakes", desc: "Garansi foto ulang sepuasnya." },
                { n: "02", title: "100% Money Back", desc: "Garansi pengembalian 100% uang apabila tim kami tidak hadir." },
                { n: "03", title: "100-Year Prints", desc: "Kertas foto berkualitas untuk menjaga kenangan dalam jangka panjang." },
                { n: "04", title: "Lifetime Files", desc: "Garansi file foto seumur hidup." },
                { n: "05", title: "Premium Photo Paper", desc: "Kertas foto original berkualitas dengan klaim tahan air, tahan api, dan anti-lembap." },
                { n: "06", title: "Exceptional Quality", desc: "Hasil foto dengan cahaya merata, jernih, dan tajam." },
                { n: "07", title: "Friendly Service", desc: "Pelayanan yang mudah, cepat, dan ramah." },
                { n: "08", title: "Advanced Equipment", desc: "Peralatan photobooth modern yang praktis dan cepat." }
              ].map((item) => (
                <div
                  key={item.n}
                  className="border-t border-stone-200 py-7 transition-colors duration-300 hover:border-stone-500"
                >
                  <p className="text-[10px] tracking-widest text-stone-400">
                    {item.n} / SERASI
                  </p>

                  <h3 className="mt-4 font-serif text-xl text-stone-900">
                    {item.title}
                  </h3>

                  <p className="mt-3 text-xs leading-6 text-stone-500">
                    {item.desc}
                  </p>
                </div>
              ))}

            </div>
          </div>

          <p className="mt-16 border-t border-stone-200 pt-8 text-center text-[10px] tracking-[0.3em] text-stone-400">
            YOUR MOMENTS DESERVE THE BEST.
          </p>

        </div>
      </section>
      
      {/* OUR CLIENTS */}
      <section className="bg-white px-6 py-14 md:px-12 md:py-20">
        <div className="mx-auto max-w-7xl">

          <div className="mb-16 text-center">
            <p className="text-[10px] tracking-[0.4em] text-stone-400">
              OUR CLIENTS
            </p>

            <h2 className="mt-5 font-serif text-4xl text-stone-900 md:text-6xl">
              500+ Vendors & Clients
            </h2>

            <p className="mt-4 text-sm text-stone-500">
              Have Trusted Our Services.
            </p>
          </div>

          <div className="grid grid-cols-2 items-center gap-x-8 gap-y-12 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">

            {Array.from({ length: 20 }, (_, i) => (
              <div
                key={i}
                className="flex h-20 items-center justify-center"
              >
                <img
                  src={`/clients/client-${String(i + 1).padStart(2, "0")}.png`}
                  alt={`Serasi Client ${i + 1}`}
                  className="max-h-14 max-w-[85%] object-contain opacity-80 transition-all duration-300 hover:opacity-100"
                />
              </div>
            ))}

          </div>

          <p className="mt-16 text-center text-[10px] tracking-[0.3em] text-stone-400">
            A TRUSTED PARTNER FOR EVERY CELEBRATION.
          </p>

        </div>
      </section>
    
    {/* GOOGLE REVIEWS */}
    <section className="bg-[#faf9f7] px-6 py-14 md:px-12 md:py-20">
      <div className="mx-auto max-w-7xl">

        <div className="mb-12 text-center">
          <p className="text-[10px] tracking-[0.4em] text-stone-400">
            KIND WORDS FROM OUR CLIENTS
          </p>

          <h2 className="mt-5 font-serif text-4xl text-stone-900 md:text-6xl">
            What Our Clients Say.
          </h2>

          <p className="mx-auto mt-4 max-w-lg text-sm leading-7 text-stone-500">
            Discover the experiences and stories shared by
            those who have celebrated with Serasi Photobooth.
          </p>
        </div>

        <div className="mx-auto max-w-6xl overflow-hidden">
          <div
            className="sk-ww-google-reviews"
            data-embed-id="25738113"
          ></div>

          <Script
            src="https://widgets.sociablekit.com/google-reviews/widget.js"
            strategy="lazyOnload"
          />
        </div>

        <div className="mt-10 text-center">
          <a
            href="https://maps.app.goo.gl/fJCaJoJGEE9DAzS9A"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block border border-stone-300 px-9 py-4 text-[10px] tracking-[0.25em] text-stone-700 transition duration-300 hover:border-stone-900 hover:bg-stone-900 hover:text-white"
          >
            READ MORE REVIEWS ↗
          </a>
        </div>

      </div>
    </section>
    
    {/* PACKAGES INTRODUCTION */}
    <section id="paket" className="bg-[#f8f8f6] px-6 py-16 md:px-12 md:py-20">
      <div className="mx-auto max-w-7xl">

        <div className="text-center">
          <p className="text-[10px] tracking-[0.4em] text-stone-400">
            DISCOVER OUR SERVICES
          </p>

          <h2 className="mt-6 font-serif text-5xl text-stone-900 md:text-7xl">
            The Experience.
          </h2>

          <p className="mx-auto mt-6 max-w-lg text-sm leading-7 text-stone-500">
            Setiap momen memiliki cerita. Pilih pengalaman
            photobooth yang paling sesuai untuk perayaan Anda.
          </p>
        </div>

        <div className="mt-20 grid gap-12 md:grid-cols-2 md:gap-16">

          {/* FILE ONLY */}
          <div className="border-t border-stone-300 pt-8">
            <p className="text-[10px] tracking-[0.3em] text-stone-400">
              01 / DIGITAL EXPERIENCE
            </p>

            <h3 className="mt-6 font-serif text-4xl text-stone-900 md:text-5xl">
              File Only
            </h3>

            <p className="mt-5 max-w-md text-sm leading-7 text-stone-500">
              Simpan setiap momen dalam bentuk foto digital.
              Praktis untuk dikenang, dibagikan, dan disimpan
              bersama orang-orang tersayang.
            </p>

            <a
              href="#detail-file-only"
              className="mt-9 inline-flex items-center gap-4 border-b border-stone-800 pb-3 text-[10px] tracking-[0.2em] transition hover:gap-7"
            >
              EXPLORE FILE ONLY
              <span>→</span>
            </a>
          </div>

          {/* PHOTO PRINT */}
          <div className="border-t border-stone-300 pt-8">
            <p className="text-[10px] tracking-[0.3em] text-stone-400">
              02 / PRINTED EXPERIENCE
            </p>

            <h3 className="mt-6 font-serif text-4xl text-stone-900 md:text-5xl">
              Photo Print
            </h3>

            <p className="mt-5 max-w-md text-sm leading-7 text-stone-500">
              Hadirkan kenangan yang bisa dibawa pulang.
              Foto cetak menjadi cara istimewa untuk menyimpan
              cerita dari setiap perayaan.
            </p>

            <a
              href="#detail-photo-print"
              className="mt-9 inline-flex items-center gap-4 border-b border-stone-800 pb-3 text-[10px] tracking-[0.2em] transition hover:gap-7"
            >
              EXPLORE PHOTO PRINT
              <span>→</span>
            </a>
          </div>

        </div>
      </div>
    </section>
  
    
    {/* FILE ONLY PACKAGES */}
    <section id="detail-file-only" className="bg-white px-6 py-20 md:px-12">
      <div className="mx-auto max-w-5xl">

        <div className="mb-12 text-center">
          <p className="text-[10px] tracking-[0.3em] text-stone-400">
            DIGITAL EXPERIENCE
          </p>
          <h2 className="mt-4 font-serif text-4xl text-stone-900">
            File Only
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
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
                className={`flex items-center justify-between border border-stone-200 p-5 transition hover:border-stone-500 ${
                item.duration === "10 Jam"
                  ? "sm:col-span-2 sm:w-1/2 sm:justify-self-center"
                  : ""
              }`}
              >
              <div>
                <p className="text-xs text-stone-400">DURATION</p>
                <h3 className="mt-1 font-serif text-xl">
                  {item.duration}
                </h3>
                <p className="mt-2 text-sm font-medium text-stone-800">
                  {item.price}
                </p>
              </div>

              <a
                href={`https://wa.me/6282339706925?text=${encodeURIComponent(
                  `Halo Serasi Photobooth, saya tertarik dengan paket File Only ${item.duration} dengan harga ${item.price}. Apakah tanggal acara saya masih tersedia?`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="border border-stone-300 px-4 py-3 text-[9px] tracking-widest transition hover:bg-stone-900 hover:text-white"
              >
                BOOK NOW
              </a>
            </div>
          ))}
        </div>

        <p className="mt-8 text-center text-xs text-stone-400">
          Free transport area Denpasar. Area lainnya akan diinformasikan melalui WhatsApp.
        </p>

      </div>
    </section>

    
    {/* PHOTO PRINT PACKAGES */}
    <section
      id="detail-photo-print"
      className="bg-[#f8f8f6] px-6 py-20 md:px-12"
    >
      <div className="mx-auto max-w-5xl">

        <div className="mb-12 text-center">
          <p className="text-[10px] tracking-[0.3em] text-stone-400">
            PRINTED EXPERIENCE
          </p>

          <h2 className="mt-4 font-serif text-4xl text-stone-900">
            Photo Print
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {[
            { print: "100 Print", duration: "Maks. 4 Jam", price: "Rp2.350.000" },
            { print: "150 Print", duration: "Maks. 5 Jam", price: "Rp2.800.000" },
            { print: "200 Print", duration: "Maks. 6 Jam", price: "Rp3.300.000" },
            { print: "200 Print", duration: "Maks. 7 Jam", price: "Rp3.600.000" },
            { print: "300 Print", duration: "Maks. 8 Jam", price: "Rp4.250.000" },
            { print: "300 Print", duration: "Maks. 9 Jam", price: "Rp4.550.000" },
            { print: "400 Print", duration: "Maks. 10 Jam", price: "Rp5.200.000" },
          ].map((item) => (
            <div
              key={item.duration}
              className={`flex items-center justify-between border border-stone-200 bg-white p-5 transition hover:border-stone-500 ${
                item.duration === "Maks. 10 Jam"
                  ? "sm:col-span-2 sm:w-1/2 sm:justify-self-center"
                  : ""
              }`}
            >
              <div>
                <p className="text-xs text-stone-400">{item.print}</p>

                <h3 className="mt-1 font-serif text-xl">
                  {item.duration}
                </h3>

                <p className="mt-2 text-sm font-medium text-stone-800">
                  {item.price}
                </p>
              </div>

              <a
                href={`https://wa.me/6282339706925?text=${encodeURIComponent(
                  `Halo Serasi Photobooth, saya tertarik dengan paket Photo Print ${item.print}, durasi ${item.duration}, dengan harga ${item.price}. Apakah tanggal acara saya masih tersedia?`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="border border-stone-300 px-4 py-3 text-[9px] tracking-widest transition hover:bg-stone-900 hover:text-white"
              >
                BOOK NOW
              </a>
            </div>
          ))}
        </div>

        <p className="mt-8 text-center text-xs text-stone-400">
          Free transport area Denpasar. Area lainnya akan diinformasikan melalui WhatsApp.
        </p>

      </div>
    </section>

    {/* EDITORIAL GALLERY */}
    <section id="galeri" className="bg-white px-6 py-14 md:px-12 md:py-20">
      <div className="mx-auto max-w-7xl">

        <div className="mb-16 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="text-[10px] tracking-[0.4em] text-stone-400">
              A COLLECTION OF MOMENTS
            </p>

            <h2 className="mt-5 font-serif text-5xl text-stone-900 md:text-7xl">
              Selected Moments.
            </h2>
          </div>

          <p className="max-w-sm text-sm leading-7 text-stone-500">
            Potongan cerita, senyuman, dan kenangan
            yang tercipta bersama Serasi Photobooth.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-x-6 gap-y-12 md:grid-cols-12">
          {[
            { src: "/gallery/serasi-01.jpg", alt: "Momen photobooth Serasi", size: "md:col-span-7", height: "md:h-[520px]" },
            { src: "/gallery/serasi-02.jpg", alt: "Kenangan bersama Serasi", size: "md:col-span-5", height: "md:h-[520px]" },
            { src: "/gallery/serasi-03.jpg", alt: "Pengalaman photobooth", size: "md:col-span-5", height: "md:h-[400px]" },
            { src: "/gallery/serasi-04.jpg", alt: "Momen istimewa bersama Serasi", size: "md:col-span-7", height: "md:h-[400px]" },
          ].map((item, index) => (
            <div key={item.src} className={item.size}>
              <button
                type="button"
                onClick={() => setSelectedImage(item.src)}
                className="group block w-full cursor-zoom-in overflow-hidden"
                aria-label={`Perbesar foto: ${item.alt}`}
              >
                <img
                  src={item.src}
                  alt={item.alt}
                  className={`h-[300px] w-full object-cover transition-transform duration-1000 ease-out group-hover:scale-[1.03] ${item.height}`}
                />
              </button>

              <div className="mt-4 flex items-center justify-between">
                <p className="text-[10px] tracking-[0.25em] text-stone-400">
                  SERASI MOMENTS
                </p>
                <p className="text-[10px] tracking-widest text-stone-400">
                  0{index + 1}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <p className="text-[10px] tracking-[0.35em] text-stone-400">
            EVERY MOMENT HAS A STORY
          </p>
        </div>

      </div>
    </section>

    {/* LIGHTBOX */}
    {selectedImage && (
      <div
        className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-5"
        onClick={() => setSelectedImage(null)}
      >
        <button
          type="button"
          onClick={() => setSelectedImage(null)}
          className="absolute right-6 top-6 z-20 text-4xl font-light text-white hover:text-stone-300"
          aria-label="Tutup foto"
        >
          ×
        </button>

        <img
          src={selectedImage}
          alt="Foto galeri Serasi"
          className="relative z-10 max-h-[85vh] max-w-full object-contain"
          onClick={(e) => e.stopPropagation()}
        />
      </div>
    )}

    {/* ABOUT SERASI */}
    <section
      id="tentang"
      className="bg-[#faf9f7] px-6 py-14 md:px-12 md:py-20"
    >
      <div className="mx-auto max-w-7xl">

        <div className="grid gap-12 md:grid-cols-2 md:gap-24">

          <div>
            <p className="text-[10px] tracking-[0.4em] text-stone-400">
              ABOUT SERASI
            </p>

            <h2 className="mt-8 font-serif text-5xl leading-[1.15] text-stone-900 md:text-7xl">
              Creating
              <br />
              Moments That
              <br />
              Last Forever.
            </h2>
          </div>

          <div className="flex flex-col justify-center border-t border-stone-300 pt-8 md:border-t-0 md:border-l md:pl-16 md:pt-0">

            <p className="text-base leading-8 text-stone-700">
              Serasi Photobooth percaya bahwa setiap momen
              memiliki cerita yang layak dikenang.
            </p>

            <p className="mt-6 text-sm leading-8 text-stone-500 md:text-base">
              Kami menghadirkan pengalaman photobooth untuk
              berbagai perayaan, mulai dari wedding, engagement,
              birthday, hingga corporate event.
            </p>

            <p className="mt-6 text-sm leading-8 text-stone-500 md:text-base">
              Dengan sentuhan sederhana dan pelayanan yang
              personal, kami ingin menjadi bagian dari setiap
              cerita indah yang Anda ciptakan.
            </p>

            <p className="mt-12 text-[10px] tracking-[0.3em] text-stone-400">
              MAKE IT SERASI.
            </p>

          </div>
        </div>

        <div className="mt-20 border-t border-stone-200 pt-6">
          <p className="text-center font-serif text-xl italic text-stone-400 md:text-2xl">
            Every celebration deserves to be remembered.
          </p>
        </div>

      </div>
    </section>


    {/* BOOKING SECTION */}
    <section
      id="booking"
      className="bg-[#faf9f7] px-6 py-14 md:px-12 md:py-20"
    >
      <div className="mx-auto max-w-7xl">

        <div className="grid gap-14 md:grid-cols-2 md:gap-24">

          <div className="md:sticky md:top-24 md:self-start">
            <p className="text-[10px] tracking-[0.4em] text-stone-400">
              RESERVATION
            </p>

            <h2 className="mt-8 font-serif text-5xl leading-tight text-stone-900 md:text-7xl">
              Let's Plan
              <br />
              Your Event.
            </h2>

            <p className="mt-8 max-w-md text-sm leading-8 text-stone-500">
              Setiap perayaan memiliki cerita tersendiri.
              Ceritakan rencana acara Anda kepada kami,
              dan biarkan Serasi menjadi bagian dari
              momen istimewa tersebut.
            </p>

            <div className="mt-12 border-t border-stone-300 pt-6">
              <p className="text-[10px] tracking-[0.3em] text-stone-400">
                MAKE IT SERASI.
              </p>
            </div>
          </div>

          <div className="border border-stone-200 bg-white p-6 md:p-10">

            <div className="mb-9">
              <p className="text-[10px] tracking-[0.3em] text-stone-400">
                BOOKING DETAILS
              </p>
              <h3 className="mt-3 font-serif text-2xl text-stone-900">
                Tell Us About Your Event.
              </h3>
            </div>

            <form onSubmit={handleBooking} className="space-y-7">

              <div>
                <label className="mb-2 block text-xs text-stone-500">
                  Nama Lengkap
                </label>
                <input
                  type="text"
                  required
                  value={booking.nama}
                  onChange={(e) =>
                    setBooking({ ...booking, nama: e.target.value })
                  }
                  className="w-full border-b border-stone-300 bg-transparent py-3 text-sm outline-none focus:border-stone-900"
                  placeholder="Nama Anda"
                />
              </div>

              <div>
                <label className="mb-2 block text-xs text-stone-500">
                  Nomor WhatsApp
                </label>
                <input
                  type="tel"
                  required
                  value={booking.whatsapp}
                  onChange={(e) =>
                    setBooking({ ...booking, whatsapp: e.target.value })
                  }
                  className="w-full border-b border-stone-300 bg-transparent py-3 text-sm outline-none focus:border-stone-900"
                  placeholder="08xxxxxxxxxx"
                />
              </div>

              <div>
                <label className="mb-2 block text-xs text-stone-500">
                  Jenis Acara
                </label>
                <select
                  required
                  value={booking.jenisAcara}
                  onChange={(e) =>
                    setBooking({ ...booking, jenisAcara: e.target.value })
                  }
                  className="w-full border-b border-stone-300 bg-white py-3 text-sm outline-none focus:border-stone-900"
                >
                  <option value="">Pilih jenis acara</option>
                  <option value="Wedding">Wedding</option>
                  <option value="Engagement">Engagement</option>
                  <option value="Birthday">Birthday</option>
                  <option value="Corporate Event">Corporate Event</option>
                  <option value="Graduation">Graduation</option>
                  <option value="Other">Other</option>
                </select>
              </div>

              <div>
                <label className="mb-2 block text-xs text-stone-500">
                  Tanggal Acara
                </label>
                <input
                  type="date"
                  required
                  value={booking.tanggal}
                  onChange={(e) =>
                    setBooking({ ...booking, tanggal: e.target.value })
                  }
                  className="w-full border-b border-stone-300 bg-transparent py-3 text-sm outline-none focus:border-stone-900"
                />
              </div>

              <div>
                <label className="mb-2 block text-xs text-stone-500">
                  Lokasi Acara
                </label>
                <input
                  type="text"
                  required
                  value={booking.lokasi}
                  onChange={(e) =>
                    setBooking({ ...booking, lokasi: e.target.value })
                  }
                  className="w-full border-b border-stone-300 bg-transparent py-3 text-sm outline-none focus:border-stone-900"
                  placeholder="Lokasi acara"
                />
              </div>

              <div>
                <label className="mb-2 block text-xs text-stone-500">
                  Pilihan Paket
                </label>
                <select
                  required
                  value={booking.paket}
                  onChange={(e) =>
                    setBooking({ ...booking, paket: e.target.value })
                  }
                  className="w-full border-b border-stone-300 bg-white py-3 text-sm outline-none focus:border-stone-900"
                >
                  <option value="">Pilih paket</option>
                  <option value="File Only">File Only</option>
                  <option value="Photo Print">Photo Print</option>
                </select>
              </div>

              <div>
                <label className="mb-2 block text-xs text-stone-500">
                  Catatan Tambahan (Opsional)
                </label>
                <textarea
                  rows={3}
                  value={booking.catatan}
                  onChange={(e) =>
                    setBooking({ ...booking, catatan: e.target.value })
                  }
                  className="w-full resize-none border-b border-stone-300 bg-transparent py-3 text-sm outline-none focus:border-stone-900"
                  placeholder="Tuliskan kebutuhan tambahan Anda"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-stone-900 px-8 py-5 text-[10px] tracking-[0.3em] text-white transition duration-300 hover:bg-stone-700"
              >
                SEND BOOKING REQUEST →
              </button>

              <p className="text-center text-[10px] leading-6 text-stone-400">
                Your booking request will be sent directly to our WhatsApp.
              </p>

            </form>
          </div>

        </div>
      </div>
    </section>

    
     
    {/* FOOTER */}
    <footer className="bg-[#f8f8f6] px-6 pb-8 pt-16 md:px-12 md:pt-20">
      <div className="mx-auto max-w-7xl">

        <div className="grid gap-12 border-b border-stone-200 pb-12 md:grid-cols-3">

          {/* BRAND */}
          <div className="text-center md:text-left">
            <img
              src="/logo-serasi.png"
              alt="Serasi Photobooth"
              className="mx-auto h-16 w-auto object-contain md:mx-0"
            />

            <p className="mt-4 text-[10px] tracking-[0.3em] text-stone-400">
              MAKE IT SERASI.
            </p>

            <p className="mt-5 text-xs leading-7 text-stone-500">
              Creating beautiful memories through
              every celebration.
            </p>
          </div>

          {/* NAVIGATION */}
          <div className="text-center">
            <p className="mb-6 text-[10px] tracking-[0.3em] text-stone-400">
              EXPLORE
            </p>

            <div className="flex flex-col gap-4 text-[10px] tracking-[0.2em] text-stone-600">
              <a href="#" className="transition hover:text-stone-400">HOME</a>
              <a href="#paket" className="transition hover:text-stone-400">PACKAGES</a>
              <a href="#galeri" className="transition hover:text-stone-400">GALLERY</a>
              <a href="#tentang" className="transition hover:text-stone-400">ABOUT</a>
              <a href="#booking" className="transition hover:text-stone-400">BOOKING</a>
            </div>
          </div>

          {/* CONTACT */}
          <div className="text-center md:text-right">
            <p className="mb-6 text-[10px] tracking-[0.3em] text-stone-400">
              GET IN TOUCH
            </p>

            <div className="flex flex-col gap-4 text-xs text-stone-600">
              <a
                href="https://www.instagram.com/serasi_photobooth/"
                target="_blank"
                rel="noopener noreferrer"
                className="transition hover:text-stone-400"
              >
                Instagram · @serasi_photobooth
              </a>

              <a
                href="https://wa.me/6282339706925"
                target="_blank"
                rel="noopener noreferrer"
                className="transition hover:text-stone-400"
              >
                WhatsApp · Contact Us
              </a>

              <p>Denpasar · Bali</p>
            </div>
          </div>

        </div>

        {/* COPYRIGHT */}
        <div className="flex flex-col items-center justify-between gap-4 pt-8 text-center md:flex-row">
          <p className="text-[10px] tracking-wider text-stone-400">
            © 2026 SERASI PHOTOBOOTH. ALL RIGHTS RESERVED.
          </p>

          <p className="text-[10px] tracking-[0.2em] text-stone-400">
            MADE WITH CARE · MAKE IT SERASI.
          </p>
        </div>

      </div>
    </footer>

    </main>
  );
}