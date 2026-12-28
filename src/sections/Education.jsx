
import { FiBookOpen, FiCalendar, FiMapPin } from "react-icons/fi";

const Education = () => {
  return (
    <section
      id="education"
      className="bg-primary text-text px-5 sm:px-8 lg:px-16 py-20"
    >
      <div className="max-w-7xl mx-auto">

        {/* Heading */}
        <div className="text-center mb-14">
          <p className="text-accent tracking-[4px] text-sm font-semibold mb-3">
            MY ACADEMIC JOURNEY
          </p>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold">
            My <span className="text-accent">Education</span>
          </h2>

          <p className="text-text/60 mt-5 max-w-xl mx-auto leading-7">
            My educational background and academic journey.
          </p>
        </div>

        {/* Education Card */}
        <div className="max-w-3xl mx-auto">
          <div className="relative border-l-2 border-accent/50 ml-3 sm:ml-6 pl-7 sm:pl-10">

            <div className="absolute -left-[9px] top-2 w-4 h-4 bg-accent rounded-full ring-4 ring-primary"></div>

            <div className="bg-card/40 border border-white/10 rounded-2xl p-6 sm:p-8 hover:border-accent/60 transition-all duration-300">

              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">

                <div className="flex items-center gap-3">
                  <div className="bg-accent/10 text-accent p-3 rounded-xl text-2xl">
                    <FiBookOpen />
                  </div>

                  <div>
                    <p className="text-accent text-sm font-medium">
                      Undergraduate Degree
                    </p>

                    <h3 className="text-xl sm:text-2xl font-bold mt-1">
                      B.Tech - CSE
                    </h3>
                  </div>
                </div>

                <span className="bg-accent/10 text-accent text-sm px-4 py-2 rounded-full w-fit">
                  2nd Year
                </span>
              </div>

              <h4 className="text-lg font-semibold mb-5">
                Swami Vivekanand College of Engineering
              </h4>

              <div className="flex flex-col gap-4 text-text/65 text-sm">

                <div className="flex items-center gap-3">
                  <FiCalendar className="text-accent text-lg" />
                  <span>Expected Graduation: 2028</span>
                </div>

                <div className="flex items-center gap-3">
                  <FiMapPin className="text-accent text-lg" />
                  <span>Indore, Madhya Pradesh</span>
                </div>

              </div>

            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default Education;
