import PixelButton from "../components/PixelButton";
import PixelPanel from "../components/PixelPanel";
import { jobs } from "../data/jobs";

export default function Careers() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-16">
      <h1 className="font-display text-2xl text-crt mb-2">CAREERS AT PIXELFORGE</h1>
      <p className="font-body text-lg text-paper/70 mb-12 max-w-2xl">
        Eight people, three shipped-or-shipping games, zero open-plan office.
        We hire for craft and ship things we'd want to play ourselves.
      </p>

      <div className="space-y-8">
        {jobs.map((job) => (
          <PixelPanel key={job.id} className="p-6" shadow="purple">
            <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
              <div>
                <h2 className="font-display text-sm text-paper mb-2">{job.role}</h2>
                <div className="flex gap-2 flex-wrap">
                  <span className="font-display text-[9px] px-2 py-1 bg-purple-bright text-void">
                    {job.department}
                  </span>
                  <span className="font-display text-[9px] px-2 py-1 bg-amber text-void">
                    {job.type}
                  </span>
                  <span className="font-display text-[9px] px-2 py-1 bg-void border-2 border-crt text-crt">
                    {job.location}
                  </span>
                </div>
              </div>
              <PixelButton
                href={`mailto:careers@pixelforgestudios.example?subject=Application: ${encodeURIComponent(job.role)}`}
                variant="green"
                className="text-[10px] shrink-0"
              >
                Apply Now
              </PixelButton>
            </div>

            <p className="font-body text-lg text-paper/85 mb-4">{job.summary}</p>

            <ul className="space-y-1">
              {job.responsibilities.map((item, i) => (
                <li key={i} className="font-body text-base text-paper/70 flex gap-2">
                  <span className="text-crt">{">"}</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </PixelPanel>
        ))}
      </div>
    </div>
  );
}
