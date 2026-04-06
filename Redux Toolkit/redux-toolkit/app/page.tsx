import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 text-white">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-black/30 backdrop-blur-md border-b border-white/10">
        <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
          <div className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-pink-600 bg-clip-text text-transparent">
            Redux Toolkit
          </div>
          <Link
            href="/counter"
            className="px-6 py-2 bg-gradient-to-r from-purple-500 to-pink-600 rounded-full font-semibold hover:shadow-lg hover:shadow-purple-500/50 transition-all duration-300 transform hover:scale-105"
          >
            Try Counter
          </Link>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-36 pb-20 px-6">
        <div className="max-w-6xl mx-auto text-center">
          <div className="inline-block mb-6 px-4 py-1 bg-purple-500/10 border border-purple-400/30 rounded-full">
            <p className="text-purple-300 text-sm font-semibold">✨ Modern State Management</p>
          </div>
          
          <h1 className="text-6xl md:text-7xl font-bold mb-6 leading-tight">
            Powerful State Management
            <br />
            <span className="bg-gradient-to-r from-purple-400 via-pink-500 to-red-500 bg-clip-text text-transparent">
              Made Simple
            </span>
          </h1>
          
          <p className="text-xl text-gray-300 mb-10 max-w-2xl mx-auto leading-relaxed">
            Experience the power of Redux Toolkit with Next.js 16 and Turbopack. Build scalable applications with predictable state management.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
            <Link
              href="/counter"
              className="px-8 py-4 bg-gradient-to-r from-purple-500 to-pink-600 rounded-lg font-bold text-lg hover:shadow-2xl hover:shadow-purple-500/50 transition-all duration-300 transform hover:scale-105"
            >
              Launch Counter App →
            </Link>
            <a
              href="https://redux-toolkit.js.org/"
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-4 border-2 border-purple-400 rounded-lg font-bold text-lg hover:bg-purple-400/10 transition-all duration-300"
            >
              Read Docs
            </a>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-6 bg-black/30">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-16">
            Why Redux Toolkit?
          </h2>
          
          <div className="grid md:grid-cols-3 gap-8">
            {/* Feature 1 */}
            <div className="p-8 rounded-2xl bg-gradient-to-br from-purple-500/10 to-pink-500/10 border border-purple-400/30 hover:border-purple-400/60 transition-all duration-300 group hover:shadow-xl hover:shadow-purple-500/20">
              <div className="text-4xl mb-4">⚡</div>
              <h3 className="text-2xl font-bold mb-3">Simplified API</h3>
              <p className="text-gray-300">Reduces boilerplate code and makes state management straightforward with built-in utilities.</p>
            </div>
            
            {/* Feature 2 */}
            <div className="p-8 rounded-2xl bg-gradient-to-br from-blue-500/10 to-purple-500/10 border border-blue-400/30 hover:border-blue-400/60 transition-all duration-300 group hover:shadow-xl hover:shadow-blue-500/20">
              <div className="text-4xl mb-4">🔧</div>
              <h3 className="text-2xl font-bold mb-3">Built-in Tools</h3>
              <p className="text-gray-300">Includes Redux DevTools, middleware, and Immer integration for immutable updates.</p>
            </div>
            
            {/* Feature 3 */}
            <div className="p-8 rounded-2xl bg-gradient-to-br from-pink-500/10 to-red-500/10 border border-pink-400/30 hover:border-pink-400/60 transition-all duration-300 group hover:shadow-xl hover:shadow-pink-500/20">
              <div className="text-4xl mb-4">🚀</div>
              <h3 className="text-2xl font-bold mb-3">Production Ready</h3>
              <p className="text-gray-300">Used by thousands of apps in production with excellent performance and scalability.</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-6">Ready to Explore?</h2>
          <p className="text-xl text-gray-300 mb-10">
            Check out the interactive counter application built with Redux Toolkit to see state management in action.
          </p>
          <Link
            href="/counter"
            className="inline-block px-10 py-4 bg-gradient-to-r from-purple-500 to-pink-600 rounded-lg font-bold text-lg hover:shadow-2xl hover:shadow-purple-500/50 transition-all duration-300 transform hover:scale-105"
          >
            View Counter App Now →
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/10 py-8 px-6 bg-black/50">
        <div className="max-w-6xl mx-auto text-center text-gray-400">
          <p>Built with Next.js 16, Redux Toolkit, and Turbopack</p>
        </div>
      </footer>
    </div>
  );
}
