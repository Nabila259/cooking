 // src/app/page.tsx
export default function Home() {
  return (
    <main className="bg-gradient-to-b from-orange-50 to-red-100 text-gray-800 relative overflow-hidden">
      {/* Floating Icons */}
      <div className="fixed top-1/3 left-4 animate-bounce z-50">
        <a href="#home" className="bg-red-500 text-white p-3 rounded-full shadow-lg hover:opacity-80">🏠</a>
      </div>
      <div className="fixed top-1/2 right-4 animate-pulse z-50">
        <a href="#contact" className="bg-orange-500 text-white p-3 rounded-full shadow-lg hover:opacity-80">📞</a>
      </div>
      <div className="fixed bottom-1/3 right-4 animate-bounce z-50">
        <a href="#recipes" className="bg-red-500 text-white p-3 rounded-full shadow-lg hover:opacity-80">🍲</a>
      </div>

      {/* Hero Section */}
      <section
        id="home"
        className="h-screen flex flex-col items-center justify-center text-center px-6 bg-gradient-to-r from-orange-500 to-red-500 text-white"
      >
        <h1 className="text-5xl font-extrabold mb-4">Cooking With Love 🍳</h1>
        <p className="text-lg max-w-2xl mb-6">
          Discover delicious recipes, cooking tips, and kitchen secrets to make every meal special.
        </p>
        <a
          href="#recipes"
          className="bg-white text-red-600 px-6 py-3 rounded-full font-semibold shadow hover:bg-gray-200 transition"
        >
          Explore Recipes
        </a>
      </section>

      {/* Recipes Section */}
      <section id="recipes" className="py-20 px-6 bg-white">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-6">Popular Recipes</h2>
          <p className="text-gray-500 mb-12">Tasty meals made simple for you and your family.</p>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="p-6 bg-orange-50 rounded-xl shadow hover:shadow-lg transition">
              <h3 className="text-xl font-semibold mb-2">🍝 Pasta Special</h3>
              <p>Delicious homemade pasta with creamy sauces and fresh herbs.</p>
            </div>
            <div className="p-6 bg-red-50 rounded-xl shadow hover:shadow-lg transition">
              <h3 className="text-xl font-semibold mb-2">🥗 Healthy Salads</h3>
              <p>Fresh, colorful, and nutritious salads for every occasion.</p>
            </div>
            <div className="p-6 bg-orange-50 rounded-xl shadow hover:shadow-lg transition">
              <h3 className="text-xl font-semibold mb-2">🍰 Sweet Desserts</h3>
              <p>Irresistible cakes, pastries, and traditional sweets.</p>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 px-6 bg-gradient-to-r from-orange-100 to-red-100">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-6">About Us</h2>
          <p className="text-gray-600 max-w-2xl mx-auto mb-8">
            We are passionate about food and dedicated to sharing easy, tasty, and healthy recipes
            that bring joy to your kitchen.
          </p>
        </div>
      </section>

      {/* Tips Section */}
      <section id="tips" className="py-20 px-6 bg-white">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-6">Cooking Tips</h2>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="p-4 bg-orange-50 rounded-lg shadow">🔥 Perfect grilling techniques</div>
            <div className="p-4 bg-red-50 rounded-lg shadow">🍋 Balancing flavors like a pro</div>
            <div className="p-4 bg-orange-50 rounded-lg shadow">🥘 Meal prep hacks for busy days</div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-6 bg-orange-50">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-6">Get in Touch</h2>
          <p className="mb-8 text-gray-600">Have questions or want to share your recipe? Contact us!</p>

          {/* Contact Info */}
          <div className="mb-10 space-y-2">
            <p className="text-lg">📧 Email: <a href="mailto:info@cookinghub.com" className="text-red-600">info@cookinghub.com</a></p>
            <p className="text-lg">📱 Phone: <a href="tel:+1234567890" className="text-red-600">+1 234 567 890</a></p>
          </div>

          {/* Contact Form */}
          <form className="grid gap-4 max-w-xl mx-auto">
            <input type="text" placeholder="Your Name" className="border border-gray-400 p-3 rounded-lg w-full" />
            <input type="email" placeholder="Your Email" className="border border-gray-400 p-3 rounded-lg w-full" />
            <textarea placeholder="Your Message" rows={4} className="border border-gray-400 p-3 rounded-lg w-full"></textarea>
            <button type="submit" className="bg-red-600 text-white py-3 px-6 rounded-full hover:bg-red-700 transition">
              Send Message
            </button>
          </form>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-red-600 text-white py-6 text-center space-y-2">
        <p>© {new Date().getFullYear()} Cooking With Love. All rights reserved.</p>
        <p>📧 info@cookinghub.com | 📱 +1 234 567 890</p>
      </footer>
    </main>
  );
}
