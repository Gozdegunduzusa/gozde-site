export default function HomePage() {

  const links = [
    {
      title: "My Favorite Finds",
      text: "Products I truly love and use in daily life.",
      url: "#about"
    },
    {
      title: "Home Favorites",
      text: "Decor, kitchen items, and cozy home pieces.",
      url: "#about"
    },
    {
      title: "Beauty Picks",
      text: "My skincare and beauty routine favorites.",
      url: "#about"
    },
    {
      title: "Family Essentials",
      text: "Daily life and family must-haves.",
      url: "#about"
    },
    {
      title: "Tech I Use",
      text: "Smart gadgets and creator tools I use.",
      url: "#about"
    },
    {
      title: "Work With Me",
      text: "Brand collaborations and partnerships.",
      url: "#contact"
    }
  ]

  return (

    <main className="min-h-screen bg-[#f8f2ea] text-[#231b17]">

      <header className="border-b border-black/10 bg-white">
        <div className="max-w-6xl mx-auto flex justify-between items-center px-6 py-4">

          <h1 className="text-xl font-semibold">
            Gozde Gunduz
          </h1>

          <div className="flex gap-4">

            <a
              href="https://www.instagram.com/gzdgunduz"
              className="text-sm hover:underline"
            >
              Instagram
            </a>

            <a
              href="https://www.tiktok.com/@gozdeada"
              className="text-sm hover:underline"
            >
              TikTok
            </a>

            <a
              href="https://wa.me/12013103988"
              className="text-sm hover:underline"
            >
              WhatsApp
            </a>

          </div>

        </div>
      </header>



      <section className="max-w-6xl mx-auto px-6 py-20">

        <img
          src="/gozde.jpg"
          alt="Gozde Gunduz"
          className="w-40 h-40 rounded-full object-cover mb-8"
        />

        <h2 className="text-5xl font-semibold leading-tight max-w-3xl">
          Lifestyle, Family & Tech Content Creator
        </h2>

        <p className="mt-6 text-lg text-black/70 max-w-xl">
          A curated space where I share my favorite products, daily life finds,
          and collaborations. Think of this as a more elevated version of a
          link-in-bio page.
        </p>

        <div className="mt-10 flex gap-4">

          <a
            href="#links"
            className="bg-black text-white px-6 py-3 rounded-full text-sm"
          >
            Explore Links
          </a>

          <a
            href="#contact"
            className="border border-black px-6 py-3 rounded-full text-sm"
          >
            Contact Me
          </a>

        </div>

      </section>



      <section
        id="links"
        className="max-w-6xl mx-auto px-6 pb-24"
      >

        <h3 className="text-3xl font-semibold mb-10">
          Explore
        </h3>

        <div className="grid md:grid-cols-3 gap-6">

          {links.map((item) => (

            <a
              key={item.title}
              href={item.url}
              className="block bg-white rounded-2xl p-6 shadow-sm hover:shadow-md transition"
            >

              <h4 className="text-xl font-semibold mb-2">
                {item.title}
              </h4>

              <p className="text-black/60 text-sm">
                {item.text}
              </p>

            </a>

          ))}

        </div>

      </section>



      <section
        id="about"
        className="bg-white py-20"
      >

        <div className="max-w-6xl mx-auto px-6">

          <h3 className="text-3xl font-semibold mb-6">
            About
          </h3>

          <p className="text-lg max-w-2xl text-black/70">
            I'm a lifestyle, family, and tech creator sharing everyday moments,
            product finds, and brand collaborations with a community that loves
            discovering new things.
          </p>

        </div>

      </section>



      <section
        id="contact"
        className="py-20"
      >

        <div className="max-w-6xl mx-auto px-6">

          <h3 className="text-3xl font-semibold mb-6">
            Contact
          </h3>

          <p className="text-black/70 mb-4">
            For brand collaborations or partnerships:
          </p>

          <p className="font-medium">
            Email: gozdegunduzusa@gmail.com
          </p>

          <p className="font-medium">
            WhatsApp: +1 201 310 3988
          </p>

        </div>

      </section>



      <footer className="border-t border-black/10 py-8">

        <div className="max-w-6xl mx-auto px-6 flex justify-between text-sm text-black/60">

          <p>
            © Gozde Gunduz
          </p>

          <p>
            Creator Website
          </p>

        </div>

      </footer>

    </main>

  )

}