import { useTheme } from '../context/ThemeContext';

/**
 * ThemeDemo Component
 * 
 * This component demonstrates the theme system capabilities:
 * - Access to current theme state (isDarkMode)
 * - Toggle functionality
 * - Color palette usage
 * - Pre-built class usage
 * - Component styling based on theme
 */

const ThemeDemo = () => {
  const { isDarkMode, toggleTheme, colors, classes } = useTheme();

  return (
    <div className={`min-h-screen p-8 ${isDarkMode ? 'bg-gray-900' : 'bg-gray-50'}`}>
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className={`text-4xl font-bold mb-4 ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
            Theme System Demo
          </h1>
          <p className={isDarkMode ? 'text-gray-300' : 'text-gray-700'}>
            Explore the Spotify Clone theme system with live examples
          </p>
        </div>

        {/* Theme Toggle Section */}
        <section className={`${isDarkMode ? 'bg-gray-800' : 'bg-white'} rounded-lg p-6 mb-8 border ${isDarkMode ? 'border-gray-700' : 'border-gray-300'}`}>
          <h2 className={`text-2xl font-bold mb-4 ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
            Current Theme: {isDarkMode ? '🌙 Dark Mode' : '☀️ Light Mode'}
          </h2>
          <button
            onClick={toggleTheme}
            className={`px-6 py-3 rounded-lg font-semibold transition duration-300 ${
              isDarkMode
                ? 'bg-green-600 hover:bg-green-700 text-white'
                : 'bg-green-500 hover:bg-green-600 text-white'
            }`}
          >
            Toggle Theme
          </button>
        </section>

        {/* Color Palette Section */}
        <section className={`${isDarkMode ? 'bg-gray-800' : 'bg-white'} rounded-lg p-6 mb-8 border ${isDarkMode ? 'border-gray-700' : 'border-gray-300'}`}>
          <h2 className={`text-2xl font-bold mb-6 ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
            Color Palette
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {/* Primary Color */}
            <div className="space-y-2">
              <div
                className="h-24 rounded-lg border-2 border-gray-400"
                style={{ backgroundColor: colors.primary }}
              />
              <p className={`text-sm font-semibold ${isDarkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                Primary
              </p>
              <code className={`text-xs ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                {colors.primary}
              </code>
            </div>

            {/* Background Color */}
            <div className="space-y-2">
              <div
                className="h-24 rounded-lg border-2 border-gray-600"
                style={{ backgroundColor: colors.background }}
              />
              <p className={`text-sm font-semibold ${isDarkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                Background
              </p>
              <code className={`text-xs ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                {colors.background}
              </code>
            </div>

            {/* Surface Color */}
            <div className="space-y-2">
              <div
                className="h-24 rounded-lg border-2 border-gray-600"
                style={{ backgroundColor: colors.surface }}
              />
              <p className={`text-sm font-semibold ${isDarkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                Surface
              </p>
              <code className={`text-xs ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                {colors.surface}
              </code>
            </div>

            {/* Text Color */}
            <div className="space-y-2">
              <div
                className="h-24 rounded-lg border-2 border-gray-600 flex items-center justify-center"
                style={{ backgroundColor: colors.background }}
              >
                <span style={{ color: colors.text }}>Text</span>
              </div>
              <p className={`text-sm font-semibold ${isDarkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                Text
              </p>
              <code className={`text-xs ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                {colors.text}
              </code>
            </div>
          </div>
        </section>

        {/* Component Examples Section */}
        <section className={`${isDarkMode ? 'bg-gray-800' : 'bg-white'} rounded-lg p-6 mb-8 border ${isDarkMode ? 'border-gray-700' : 'border-gray-300'}`}>
          <h2 className={`text-2xl font-bold mb-6 ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
            Component Examples
          </h2>

          {/* Buttons */}
          <div className="mb-6">
            <h3 className={`text-lg font-semibold mb-3 ${isDarkMode ? 'text-gray-300' : 'text-gray-700'}`}>
              Buttons
            </h3>
            <div className="flex gap-4 flex-wrap">
              <button className={`px-6 py-2 rounded-lg font-semibold transition duration-300 ${classes.button.primary}`}>
                Primary Button
              </button>
              <button className={`px-6 py-2 rounded-lg font-semibold transition duration-300 ${classes.button.secondary}`}>
                Secondary Button
              </button>
              <button className={`px-6 py-2 rounded-lg font-semibold transition duration-300 ${classes.button.danger}`}>
                Danger Button
              </button>
              <button className={`px-6 py-2 rounded-lg font-semibold transition duration-300 ${classes.button.ghost}`}>
                Ghost Button
              </button>
            </div>
          </div>

          {/* Cards */}
          <div className="mb-6">
            <h3 className={`text-lg font-semibold mb-3 ${isDarkMode ? 'text-gray-300' : 'text-gray-700'}`}>
              Cards
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {[1, 2, 3].map((index) => (
                <div
                  key={index}
                  className={`p-4 rounded-lg border transition duration-300 hover:scale-105 ${
                    isDarkMode
                      ? 'bg-gray-700 border-gray-600 hover:bg-gray-600'
                      : 'bg-gray-100 border-gray-300 hover:bg-gray-200'
                  }`}
                >
                  <div className="h-32 bg-gradient-to-br from-green-500 to-blue-500 rounded mb-4" />
                  <h4 className={`font-semibold mb-2 ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
                    Card Title {index}
                  </h4>
                  <p className={isDarkMode ? 'text-gray-400' : 'text-gray-600'}>
                    This is a sample card with theme support
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Input Fields */}
          <div>
            <h3 className={`text-lg font-semibold mb-3 ${isDarkMode ? 'text-gray-300' : 'text-gray-700'}`}>
              Form Elements
            </h3>
            <div className="space-y-4 max-w-md">
              <div>
                <label className={`block mb-2 font-semibold ${isDarkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                  Username
                </label>
                <input
                  type="text"
                  placeholder="Enter username"
                  className={`w-full p-3 rounded-lg border transition duration-300 ${
                    isDarkMode
                      ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400 focus:border-green-500'
                      : 'bg-gray-100 border-gray-300 text-gray-900 placeholder-gray-500 focus:border-green-500'
                  } focus:outline-none`}
                />
              </div>
              <div>
                <label className={`block mb-2 font-semibold ${isDarkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                  Email
                </label>
                <input
                  type="email"
                  placeholder="Enter email"
                  className={`w-full p-3 rounded-lg border transition duration-300 ${
                    isDarkMode
                      ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400 focus:border-green-500'
                      : 'bg-gray-100 border-gray-300 text-gray-900 placeholder-gray-500 focus:border-green-500'
                  } focus:outline-none`}
                />
              </div>
            </div>
          </div>
        </section>

        {/* Code Examples Section */}
        <section className={`${isDarkMode ? 'bg-gray-800' : 'bg-white'} rounded-lg p-6 border ${isDarkMode ? 'border-gray-700' : 'border-gray-300'}`}>
          <h2 className={`text-2xl font-bold mb-4 ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
            How to Use
          </h2>
          <pre className={`p-4 rounded-lg overflow-x-auto ${isDarkMode ? 'bg-gray-900 text-green-400' : 'bg-gray-100 text-green-700'}`}>
{`import { useTheme } from '../context/ThemeContext';

const MyComponent = () => {
  const { isDarkMode, toggleTheme, colors, classes } = useTheme();

  return (
    <div className={isDarkMode ? 'bg-gray-900' : 'bg-white'}>
      <button onClick={toggleTheme}>
        Toggle Theme
      </button>
      <p style={{ color: colors.text }}>
        Current Mode: {isDarkMode ? 'Dark' : 'Light'}
      </p>
    </div>
  );
};`}
          </pre>
        </section>
      </div>
    </div>
  );
};

export default ThemeDemo;
