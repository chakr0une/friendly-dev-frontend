function AboutPage() {
  return (
    <div className="max-w-5xl mx-auto px-6 py-16 bg-gray-900">
      {/* Intro */}
      <div className="flex flex-col md:flex-row items-center md:items-start gap-10 mb-12">
        <img
          src="/images/profile.jpg"
          alt="Profile"
          className="w-40 h-40 rounded-full object-cover border-4 border-blue-500 shadow-md"
        />
        <div>
          <h1 className="text-3xl font-bold text-white mb-2">
            Hey, I'm Soufian 👋
          </h1>
          <p className="text-gray-300 text-lg">
            I'm a web developer who loves crafting friendly digital experiences
            and supporting others in building something meaningful especially
            modern developers shaping the future.
          </p>
        </div>
      </div>

      {/* Bio Section */}
      <div className="mb-12">
        <h2 className="text-2xl font-semibold text-white mb-4">My Mission</h2>
        <p className="text-gray-300 leading-relaxed">
          My mission is to grow alongside the vibrant developer community and
          turn ideas into powerful digital experiences. I’m here to learn by
          building, share what I discover, and support fellow developers on
          their journeys. As I take my first steps into the industry, I’m driven
          by curiosity, collaboration, and a love for making technology more
          welcoming.
        </p>
      </div>

      {/* Tech Stack */}
      <div>
        <h2 className="text-2xl font-semibold text-white mb-4">
          🚀 Tech I Use
        </h2>
        <ul className="flex flex-wrap gap-4 text-sm text-gray-300">
          {[
            'HTML',
            'CSS',
            'JS',
            'TAILWIND CSS',
            'REACT',
            'NEXT JS',
            'PHP',
            'LARAVEL',
            'DOCKER',
          ].map((tech) => (
            <li
              key={tech}
              className="bg-gray-200 bg-gray-700 px-3 py-1 rounded-md"
            >
              {tech}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default AboutPage;
