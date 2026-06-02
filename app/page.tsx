const products = [
  {
    image: "/kemeja.jpg",
    name: "Kemeja Formal",
    desc: "Elegan untuk kerja",
    price: "Rp 249.000",
  },
  {
    image: "/hoodie.jpg",
    name: "Hoodie Premium",
    desc: "Nyaman dipakai sehari-hari",
    price: "Rp 299.000",
  },
  {
    image: "/jacket.jpg",
    name: "Jaket Denim",
    desc: "Tampil stylish",
    price: "Rp 399.000",
  },
];
export default function Home() {
  return (
    <main className="min-h-screen bg-zinc-950">
      {/* Navbar */}
      <nav className="fixed top-0 w-full bg-zinc-950/90 backdrop-blur-md z-50">
        <div className="max-w-7xl mx-auto flex justify-between items-center px-8 py-4">
          <h1 className="text-3xl font-bold tracking-wider text-white">
            FASHION.
          </h1>

          <ul className="hidden md:flex gap-8 font-medium text-white">
            <li><a href="#">Home</a></li>
            <li><a href="#">Collection</a></li>
            <li><a href="#">Shop</a></li>
            <li><a href="#">Contact</a></li>
          </ul>

          <button className="bg-black text-white px-5 py-2 rounded-full">
            Shop Now
          </button>
        </div>
      </nav>

      {/* Hero */}
      <section className="min-h-screen flex items-center pt-20">
        <div className="max-w-7xl mx-auto px-8 grid md:grid-cols-2 gap-10 items-center">

          <div>
            <p className="uppercase tracking-[5px] text-red-300 mb-4">
              New Collection 2026
            </p>

            <h1 className="text-6xl md:text-8xl font-black leading-tight text-white">
              WEAR
              <br />
              YOUR
              <br />
              STYLE
            </h1>

            <p className="mt-6 text-red-100 max-w-lg">
              Temukan koleksi pakaian premium dengan desain modern,
              nyaman digunakan, dan cocok untuk segala aktivitas.
            </p>

            <div className="mt-8 flex gap-4">
              <button className="bg-black text-white px-8 py-4 rounded-full">
                Explore
              </button>

              <button className="border border-black px-8 py-4 rounded-full">
                Learn More
              </button>
            </div>
          </div>

          <div>
            <img
              src="https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=800"
              alt="Fashion"
              className="rounded-3xl shadow-2xl"
            />
          </div>

        </div>
      </section>

      {/* Produk */}
      <section className="bg-zinc-900 py-20">
        <div className="max-w-7xl mx-auto px-8">

          <h2 className="text-5xl font-bold text-center mb-16">
            Featured Products
          </h2>

<div className="overflow-hidden">
  <div
  className="flex gap-8 animate-scroll"

>

    {[...products, ...products].map((product, index) => (
      <div
        key={index}
        className="group min-w-[350px] bg-white rounded-3xl overflow-hidden shadow-lg hover:-translate-y-2 transition-all duration-300"
      >
<img
  src={product.image}
  alt={product.name}
  className="w-full h-80 object-cover"
/>

<div className="p-6">
  <h3 className="text-2xl font-bold">
    {product.name}
  </h3>

  <p className="text-gray-500 mt-2">
    {product.desc}
  </p>

  <div className="flex justify-between items-center mt-5">
    <span className="font-bold text-2xl">
      {product.price}
    </span>

    <button className="bg-black text-white px-4 py-2 rounded-full">
      Buy
    </button>
  </div>
</div>
      </div>
    ))}

  </div>
</div>

        </div>
      </section>

      {/* Promo */}
      <section className="py-20 px-8">
        <div className="max-w-6xl mx-auto bg-black text-white rounded-3xl p-16 text-center">

          <h2 className="text-5xl font-bold mb-4">
            FLASH SALE
          </h2>

          <p className="text-gray-300 mb-8">
            Diskon hingga 70% untuk koleksi terbaru.
          </p>

          <button className="bg-white text-black px-8 py-4 rounded-full font-bold">
            Shop Now
          </button>

        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black-950 py-10 text-center">
        <h2 className="text-3xl font-bold text-white">
          FASHION.
        </h2>

        <p className="text-red-200 mt-2">
          © 2026 Fashion Store. All Rights Reserved.
        </p>
      </footer>
    </main>
  );
}