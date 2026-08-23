const testimonials = [
  {
    name: "Adnan Parvez",
    role: "Software Engineer",
    image:
      "https://images.pexels.com/photos/614810/pexels-photo-614810.jpeg?auto=compress&cs=tinysrgb&w=200",
    content:
      "CodeHub AI has made my daily development workflow much faster. The code suggestions and debugging assistance help me solve problems without constantly switching between tools.",
  },
  {
    name: "Sumaita Aleeza",
    role: "Frontend Developer",
    image:
      "https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=200",
    content:
      "I use CodeHub AI throughout my projects, especially when working with React and modern JavaScript. It helps me write cleaner code and understand issues much faster.",
  },
  {
    name: "Nowshin Reza",
    role: "Tech Lead",
    image:
      "https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=200",
    content:
      "CodeHub AI has become a valuable part of our development process. From code review to testing and debugging, it helps our team deliver reliable software more efficiently.",
  },
];

export default function Testimonials() {
  return (
    <section
      id="testimonials"
      className="py-16 sm:py-20 lg:py-24 px-4 sm:px-6 lg:px-8 relative"
    >
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col lg:flex-row items-start gap-10 sm:gap-12 lg:gap-16">
          {/* Left Side - Heading */}
          <div className="lg:w-1/2 w-full text-center lg:text-left lg:sticky lg:top-24">
            <span className="inline-block mb-4 px-3 py-1 rounded-full border border-blue-500/20 bg-blue-500/10 text-blue-400 text-sm font-medium">
              Developer Stories
            </span>

            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-5 sm:mb-6">
              <span className="bg-gradient-to-b from-white to-gray-300 bg-clip-text text-transparent">
                Built for Developers.
              </span>
              <br />
              <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
                Trusted by Teams.
              </span>
            </h2>

            <p className="text-gray-400 text-base sm:text-lg leading-relaxed max-w-xl mx-auto lg:mx-0">
              See how developers and technology teams are using CodeHub AI to
              write better code, solve problems faster, and streamline their
              development workflow.
            </p>
          </div>

          {/* Right Side - Testimonials */}
          <div className="lg:w-1/2 w-full">
            <div className="space-y-5 sm:space-y-6">
              {testimonials.map((testimonial, index) => (
                <div
                  key={index}
                  className="group bg-slate-900/50 p-5 sm:p-6 lg:p-7
                  backdrop-blur-sm border border-slate-800
                  hover:border-slate-700 rounded-xl sm:rounded-2xl
                  transition-all duration-300"
                >
                  <div className="flex items-start gap-4">
                    {/* Quote */}
                    <div
                      className="flex-shrink-0 text-3xl sm:text-4xl font-bold
                      bg-gradient-to-r from-blue-400 to-cyan-400
                      bg-clip-text text-transparent"
                    >
                      "
                    </div>

                    <div className="flex-grow">
                      {/* Testimonial */}
                      <p className="text-gray-200 text-sm sm:text-base lg:text-lg leading-relaxed mb-5">
                        {testimonial.content}
                      </p>

                      {/* User */}
                      <div className="flex items-center gap-3">
                        <img
                          src={testimonial.image}
                          alt={testimonial.name}
                          className="w-10 h-10 sm:w-11 sm:h-11 rounded-full object-cover"
                        />

                        <div>
                          <h4 className="font-semibold text-white text-sm sm:text-base">
                            {testimonial.name}
                          </h4>

                          <p className="text-xs sm:text-sm text-gray-500">
                            {testimonial.role}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Trust indicator */}
            <div className="mt-6 text-center lg:text-left">
              <p className="text-gray-500 text-xs sm:text-sm">
                🇧🇩 Built with developers in mind, from Bangladesh to the
                world.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}