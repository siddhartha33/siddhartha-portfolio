import React, { useMemo } from 'react'
import { Download, Linkedin, MapPin, CalendarDays, Phone, Mail, ExternalLink } from 'lucide-react'

const RESUME_URL = '/profile.pdf'
const LINKEDIN_URL = 'https://www.linkedin.com/in/m-siddhartha-rao-3341aa1ab/'

const Section = ({ id, title, children }) => (
  <section id={id} className="scroll-mt-24 py-6">
    <h2 className="text-xl md:text-2xl font-semibold mb-4">{title}</h2>
    <div className="space-y-4">{children}</div>
  </section>
)

export default function Home() {
  const yearsOfExp = useMemo(() => {
    const start = new Date('2021-12-01')
    const today = new Date()
    const diff = (today.getTime() - start.getTime()) / (1000 * 60 * 60 * 24 * 365.25)
    return diff.toFixed(1)
  }, [])

  return (
    <div className="min-h-screen bg-white text-gray-900">
      <header className="fixed top-0 inset-x-0 z-40 bg-white/90 backdrop-blur border-b">
        <div className="mx-auto max-w-6xl px-4 py-3 flex items-center justify-between">
          <a href="#about" className="font-bold tracking-tight text-lg">M Siddhartha Rao</a>
          <nav className="hidden md:flex items-center gap-6">
            <a href="#about" className="text-sm">About</a>
            <a href="#experience" className="text-sm">Experience</a>
            <a href={RESUME_URL} className="text-sm inline-flex items-center gap-2" target="_blank" rel="noreferrer"><Download className="w-4 h-4" /> Resume</a>
          </nav>
          <div className="md:hidden">
            <a href={RESUME_URL} className="text-sm inline-flex items-center gap-2"><Download className="w-4 h-4" /> Resume</a>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 pt-24 pb-16">
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-10">
          <aside className="xl:col-span-1 xl:sticky top-24 self-start">
            <div className="space-y-6">
              <h1 className="text-3xl md:text-4xl font-black">Next‑Gen Recruiter</h1>
              <p className="text-gray-600">I use AI, structured process, and crisp communication to connect top talent with the right roles fast — while keeping the experience human.</p>
              <div className="flex flex-wrap gap-2">
                <span className="px-2 py-1 bg-gray-100 rounded">Full‑cycle recruiting</span>
                <span className="px-2 py-1 bg-gray-100 rounded">US Hiring</span>
                <span className="px-2 py-1 bg-gray-100 rounded">AI‑assisted sourcing</span>
              </div>

              <div className="pt-4 text-sm text-gray-500">
                <p className="flex items-center gap-2"><MapPin className="w-4 h-4" /> Hyderabad, Telangana</p>
                <p className="mt-2 flex items-center gap-2"><CalendarDays className="w-4 h-4" /> {yearsOfExp}+ years in recruiting</p>
              </div>
            </div>
          </aside>

          <div className="xl:col-span-2 space-y-12">
            <Section id="about" title="About">
              <div className="bg-white border p-6 rounded">
                <p className="text-gray-700 leading-relaxed">Hi, I’m Siddhartha Rao — a tech‑driven recruiter with experience supporting hiring for AT&T, Novartis, T‑Mobile, and AbbVie. I work at the intersection of talent and technology: ATS/VMS workflows, LinkedIn X‑Ray, and AI tools.</p>
              </div>
            </Section>

            <Section id="experience" title="Experience">
              <div className="space-y-6">
                <div className="border rounded p-4">
                  <div className="flex items-center justify-between">
                    <div><strong>MoxieIT Solutions – IT / Non‑IT Recruiter</strong><div className="text-sm text-gray-500">Aug 2025 – Present • Virginia, USA</div></div>
                  </div>
                  <ul className="list-disc list-inside mt-3 text-gray-700 space-y-2">
                    <li>Managed end‑to‑end recruitment across corporate and government clients.</li>
                    <li>Built pipelines via CEIPAL; sourced via Dice, Monster, and LinkedIn.</li>
                  </ul>
                </div>

                <div className="border rounded p-4">
                  <div className="flex items-center justify-between">
                    <div><strong>W3Global – US/Canada IT Recruiter</strong><div className="text-sm text-gray-500">Dec 2021 – Mar 2023 • Dallas, USA</div></div>
                  </div>
                  <p className="mt-3 text-gray-700">Full lifecycle recruiting: sourcing, screening, interviewing, presenting, and closing.</p>
                </div>
              </div>
            </Section>

            <Section id="skills" title="Skills & Tools">
              <div className="border rounded p-4">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <h3 className="font-semibold">Recruiting</h3>
                    <ul className="list-disc list-inside text-gray-700 space-y-1">
                      <li>US hiring: Citizens, GC, H‑1B</li>
                      <li>Full‑cycle: req intake to onboarding</li>
                    </ul>
                  </div>
                  <div>
                    <h3 className="font-semibold">Sourcing</h3>
                    <ul className="list-disc list-inside text-gray-700 space-y-1">
                      <li>LinkedIn X‑Ray and boolean</li>
                      <li>Dice, Monster, social channels</li>
                    </ul>
                  </div>
                </div>
              </div>
            </Section>

            <Section id="contact" title="Contact">
              <div className="border rounded p-4">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="space-y-3">
                    <a href="tel:+918309544128" className="flex items-center gap-2 hover:opacity-80"><Phone className="w-5 h-5" /> +91 83095 44128</a>
                    <a href="mailto:siddharthamolugu@gmail.com" className="flex items-center gap-2 hover:opacity-80"><Mail className="w-5 h-5" /> siddharthamolugu@gmail.com</a>
                    <a href={LINKEDIN_URL} target="_blank" rel="noreferrer" className="flex items-center gap-2 hover:opacity-80"><Linkedin className="w-5 h-5" /> LinkedIn</a>
                  </div>
                  <div>
                    <p className="text-gray-600">Prefer SMS or WhatsApp for quick coordination. Open to contract and full‑time roles.</p>
                    <div className="mt-4 flex gap-3">
                      <a href={RESUME_URL} target="_blank" rel="noreferrer" className="px-3 py-2 border rounded inline-flex items-center gap-2"><Download className="w-4 h-4" /> Download Resume</a>
                      <a href="#about" className="px-3 py-2 border rounded">Back to top</a>
                    </div>
                  </div>
                </div>
              </div>
            </Section>
          </div>
        </div>
      </main>

      <footer className="border-t py-6 text-center text-sm text-gray-500">© {new Date().getFullYear()} M Siddhartha Rao — Recruiter.</footer>
    </div>
  )
}
