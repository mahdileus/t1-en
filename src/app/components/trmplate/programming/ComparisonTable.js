const features = [
  {
    feature: "Speed & Performance",
    wordpress: "May slow down with plugins",
    custom: "Optimized, fast, and fully custom",
  },
  {
    feature: "Security",
    wordpress: "Dependent on theme, plugins, and updates",
    custom: "Higher security through standard implementation",
  },
  {
    feature: "SEO & Optimization",
    wordpress: "Requires plugins and manual adjustments",
    custom: "Optimized from the start for search engines",
  },
  {
    feature: "Flexibility",
    wordpress: "Limited to themes and plugins",
    custom: "Designed entirely according to business needs",
  },
  {
    feature: "Scalability",
    wordpress: "Limited by WordPress structure",
    custom: "Scalable and upgradeable in the future",
  },
  {
    feature: "Cost",
    wordpress: "Cheaper at project start",
    custom: "Long-term and valuable investment",
  },
  {
    feature: "Uniqueness",
    wordpress: "Potential similarity to other sites",
    custom: "Completely custom and distinct",
  },
];

export default function ComparisonTable() {
  return (
    <section className="w-full py-16 md:py-20">
      <div className="container">
        <div className="mb-10 text-center">
          <span className="mb-3 inline-flex rounded-full bg-primary/10 px-4 py-1.5 text-sm font-medium text-primary">
            Comparison
          </span>

          <h2 className="mx-auto max-w-3xl text-2xl font-extrabold leading-[1.7] text-primary md:text-3xl">
            Comparing WordPress vs. Custom Programming for Website Development
          </h2>
        </div>

        <div className="overflow-hidden rounded-[2rem] border border-gray-100 bg-white shadow-lg shadow-gray-200/70">
          <div className="overflow-x-auto">
            {/* Table is now LTR by default due to Tailwind's directionality settings */}
            <table className="w-full min-w-[760px] border-collapse text-left"> 
              <thead>
                <tr className="bg-secondery text-center text-white">
                  <th className="w-1/4 px-5 py-5 text-sm font-bold md:text-base">
                    Feature
                  </th>
                  <th className="w-1/3 px-5 py-5 text-sm font-bold md:text-base">
                    WordPress
                  </th>
                  <th className="w-1/3 px-5 py-5 text-sm font-bold md:text-base">
                    Custom Programming
                  </th>
                </tr>
              </thead>

              <tbody>
                {features.map((item, index) => (
                  <tr
                    key={item.feature}
                    className={[
                      "border-b border-gray-100 text-center transition-colors last:border-b-0 hover:bg-primary/5",
                      index % 2 === 0 ? "bg-gray-50/80" : "bg-white",
                    ].join(" ")}
                  >
                    <td className="px-5 py-5 text-sm font-bold text-gray-800 md:text-base">
                      {item.feature}
                    </td>

                    <td className="px-5 py-5 text-sm leading-7 text-gray-600 md:text-base">
                      {item.wordpress}
                    </td>

                    <td className="px-5 py-5 text-sm font-semibold leading-7 text-primary md:text-base">
                      {item.custom}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}
