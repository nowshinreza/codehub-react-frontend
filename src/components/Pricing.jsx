import { Check, Star } from "lucide-react";

const plans = [
  {
    name: "Free",
    price: "0",
    description: "For students and developers getting started",
    features: [
      "1 user",
      "AI code suggestions",
      "Basic debugging tools",
      "5 projects",
      "Community support",
      "1GB project storage",
    ],
    mostPopular: false,
  },
  {
    name: "Pro",
    price: "999",
    description: "For developers and small teams",
    features: [
      "Up to 5 team members",
      "Unlimited AI code assistance",
      "Advanced debugging",
      "Automated code testing",
      "20GB project storage",
      "Priority support",
      "GitHub integration",
      "Private projects",
    ],
    mostPopular: true,
  },
  {
    name: "Business",
    price: "2,999",
    description: "For startups and growing teams in Bangladesh",
    features: [
      "Up to 20 team members",
      "Unlimited AI assistance",
      "Advanced testing & debugging",
      "100GB project storage",
      "Team collaboration",
      "Advanced analytics",
      "Priority support",
      "Custom integrations",
      "Role-based access",
      "Dedicated support",
    ],
    mostPopular: false,
  },
];

export default function Pricing() {
  return (
    <section
      id="pricing"
      className="py-16 sm:py-20 lg:py-24 px-4 sm:px-6 lg:px-8 relative"
    >
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-12 sm:mb-16 lg:mb-20">
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-4 sm:mb-6">
            <span className="bg-gradient-to-b from-white to-gray-300 bg-clip-text text-transparent">
              Simple & Flexible
            </span>
            <br />
            <span className="bg-gradient-to-b from-blue-400 to-cyan-400 bg-clip-text text-transparent">
              Plans for Every Developer
            </span>
          </h2>

          <p className="text-gray-400 text-base sm:text-lg max-w-2xl mx-auto">
            Start building with CodeHub AI for free. Upgrade when your
            projects and team grow.
          </p>
        </div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {plans.map((plan, index) => (
            <div
              key={index}
              className={`relative bg-slate-900/50 backdrop-blur-sm
              border rounded-xl sm:rounded-2xl p-6 sm:p-8
              transition-all duration-300 overflow-visible
              group flex flex-col h-full ${
                plan.mostPopular
                  ? "border-blue-500 shadow-2xl shadow-blue-500/20 lg:scale-105"
                  : "border-slate-800 hover:border-slate-700"
              }`}
            >
              {/* Hover Effect */}
              <div
                className="absolute inset-0 bg-gradient-to-br
                from-white/10 via-transparent to-transparent
                opacity-0 group-hover:opacity-100
                transition-opacity duration-500
                pointer-events-none rounded-xl"
              />

              {/* Popular Badge */}
              {plan.mostPopular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 z-10">
                  <div
                    className="flex items-center gap-1 px-4 py-1.5
                    bg-gradient-to-r from-blue-500 to-cyan-500
                    rounded-full text-xs sm:text-sm font-semibold
                    shadow-lg whitespace-nowrap"
                  >
                    <Star className="w-3 h-3 fill-white" />
                    <span>Most Popular</span>
                  </div>
                </div>
              )}

              {/* Plan Info */}
              <div className="text-center mb-6 sm:mb-8">
                <h3 className="text-xl sm:text-2xl font-bold mb-2">
                  {plan.name}
                </h3>

                <p className="text-gray-400 text-sm mb-4">
                  {plan.description}
                </p>

                <div className="flex items-baseline justify-center">
                  <span
                    className="text-4xl lg:text-5xl font-bold
                    bg-gradient-to-r from-blue-400 to-cyan-400
                    bg-clip-text text-transparent"
                  >
                    ৳{plan.price}
                  </span>

                  {plan.price !== "0" && (
                    <span className="text-gray-400 ml-2 text-sm">
                      /month
                    </span>
                  )}
                </div>

                {plan.price === "0" && (
                  <span className="text-gray-500 text-sm">
                    Forever free
                  </span>
                )}
              </div>

              {/* Features */}
              <ul className="space-y-3 sm:space-y-4 mb-6 sm:mb-8">
                {plan.features.map((feature, featureIndex) => (
                  <li
                    key={featureIndex}
                    className="flex items-start gap-3"
                  >
                    <div
                      className="flex-shrink-0 w-5 h-5 rounded-full
                      bg-blue-500/20 flex items-center justify-center mt-0.5"
                    >
                      <Check className="w-3 h-3 text-blue-400" />
                    </div>

                    <span className="text-gray-300 text-sm sm:text-base">
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>

              {/* Button */}
              <button
                className={`w-full py-3 px-6 rounded-lg
                font-semibold transition-all duration-300
                mt-auto hover:scale-[1.02] cursor-pointer ${
                  plan.mostPopular
                    ? "bg-gradient-to-r from-blue-500 to-cyan-500 text-white"
                    : "bg-white/5 border border-white/10 hover:bg-white/10"
                }`}
              >
                {plan.name === "Free"
                  ? "Start for Free"
                  : "Get Started"}
              </button>
            </div>
          ))}
        </div>

        {/* Bangladesh Payment / Custom Plan */}
        <div className="mt-10 sm:mt-12 text-center">
          <p className="text-gray-400 text-sm sm:text-base">
            Need a custom plan for your team?{" "}
            <a
              href="#"
              className="text-blue-400 hover:text-blue-300 transition-colors"
            >
              Contact our team
            </a>
          </p>

          <p className="text-gray-500 text-xs sm:text-sm mt-3">
            🇧🇩 Prices shown in Bangladeshi Taka (BDT)
          </p>
        </div>
      </div>
    </section>
  );
}