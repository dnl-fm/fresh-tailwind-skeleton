import { define } from "../utils.ts";

export default define.page(function Home() {
  return (
    <div class="min-h-screen bg-gradient-fresh">
      {/* Hero Section */}
      <section class="container mx-auto px-6 py-20 text-center">
        <div class="max-w-4xl mx-auto">
          <div class="mb-8">
            <div class="text-6xl mb-6">⚡</div>
            <h1 class="text-5xl md:text-6xl font-bold mb-6">
              <span class="text-gradient">Fresh 2</span> + TailwindCSS
            </h1>
            <p class="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
              A modern skeleton for building beautiful web applications with Fresh 2 and Tailwind CSS.
              Ready to customize and build amazing things!
            </p>
            <div class="flex flex-wrap justify-center gap-4">
              <button class="btn-primary">
                🚀 Get Started
              </button>
              <button class="btn-secondary">
                📖 View Docs
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section class="container mx-auto px-6 py-16">
        <h2 class="text-3xl font-bold text-center mb-12 text-gray-900">
          What's Included
        </h2>
        <div class="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          <div class="card p-8 text-center">
            <div class="text-4xl mb-4">⚡</div>
            <h3 class="text-xl font-semibold mb-4 text-gray-900">Fresh 2 Framework</h3>
            <p class="text-gray-600">
              Latest Fresh framework with Vite integration, server-side rendering, and hot reloading.
            </p>
          </div>
          <div class="card p-8 text-center">
            <div class="text-4xl mb-4">🎨</div>
            <h3 class="text-xl font-semibold mb-4 text-gray-900">Tailwind CSS</h3>
            <p class="text-gray-600">
              Utility-first CSS framework with custom components and beautiful gradient themes.
            </p>
          </div>
          <div class="card p-8 text-center">
            <div class="text-4xl mb-4">🔧</div>
            <h3 class="text-xl font-semibold mb-4 text-gray-900">Ready to Use</h3>
            <p class="text-gray-600">
              Pre-configured with TypeScript, PostCSS, and all the tools you need to start building.
            </p>
          </div>
        </div>
      </section>

      {/* Component Examples */}
      <section class="container mx-auto px-6 py-16">
        <h2 class="text-3xl font-bold text-center mb-12 text-gray-900">
          Component Examples
        </h2>
        <div class="max-w-4xl mx-auto space-y-8">
          {/* Buttons */}
          <div class="card p-8">
            <h3 class="text-xl font-semibold mb-6 text-gray-900">Buttons</h3>
            <div class="flex flex-wrap gap-4">
              <button class="btn-primary">Primary Button</button>
              <button class="btn-secondary">Secondary Button</button>
              <button class="bg-green-500 hover:bg-green-600 text-white px-6 py-3 rounded-lg font-medium transition-colors duration-200">
                Success Button
              </button>
            </div>
          </div>

          {/* Form Elements */}
          <div class="card p-8">
            <h3 class="text-xl font-semibold mb-6 text-gray-900">Form Elements</h3>
            <div class="grid md:grid-cols-2 gap-4">
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">
                  Input Field
                </label>
                <input 
                  type="text" 
                  placeholder="Enter something..." 
                  class="input-field" 
                />
              </div>
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">
                  Select Field
                </label>
                <select class="select-field">
                  <option>Option 1</option>
                  <option>Option 2</option>
                  <option>Option 3</option>
                </select>
              </div>
            </div>
          </div>

          {/* Cards */}
          <div class="card p-8">
            <h3 class="text-xl font-semibold mb-6 text-gray-900">Cards</h3>
            <div class="grid md:grid-cols-3 gap-4">
              <div class="card p-6">
                <h4 class="font-semibold text-gray-900 mb-2">Basic Card</h4>
                <p class="text-gray-600">A simple card component with shadow and hover effects.</p>
              </div>
              <div class="card-selected p-6">
                <h4 class="font-semibold text-gray-900 mb-2">Selected Card</h4>
                <p class="text-gray-600">A card with selected state styling.</p>
              </div>
              <div class="card shadow-glow p-6">
                <h4 class="font-semibold text-gray-900 mb-2">Glow Card</h4>
                <p class="text-gray-600">A card with a subtle blue glow effect.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer class="container mx-auto px-6 py-12 text-center border-t border-gray-200 mt-16">
        <p class="text-gray-600">
          Built with ❤️ using Fresh 2 and Tailwind CSS
        </p>
      </footer>
    </div>
  );
});