import First from "../components/others/First";
import Navbar from "../components/main/Navbar";
import Second from "../components/others/Second";
import Contact from "../components/main/Contact";
import img1 from "../assets/royal/1.jpeg"

const impact = [
  { value: '42,000+',  label: 'Tech talents trained across the ecosystem' },
  { value: 'N800M+',   label: 'Annual programme portfolio led' },
  { value: '70+',      label: 'Programmes & cohorts a year' },
  { value: '2,000+',   label: 'Young people reached annually' },
  { value: '70%',      label: 'Women participation by design' },
  { value: '50',       label: 'Start-ups supported through programmes' },
];


const TechYouth = () => {
  return  (
    <>
    <Navbar />
      <First 
        first = "flagship programme"
        img={img1}
        impact = {impact}
        header="Tech4Youth | GIZ Digital Transformation Center Nigeria"
        period="Career Readiness and Employment Linkages Coach · Edo State · 2026"
        description="Tech4Youth is a national youth employment initiative under GIZ’s Digital Transformation Center (DTC) Nigeria, jointly funded by Germany’s Federal Ministry for Economic Cooperation and Development and Denmark’s Ministry of Foreign Affairs. It brings together employers, tertiary institutions and state-level partners to align ICT training with labour market demand. The wider initiative includes internship and job placement pathways and the development of a national digital talent pool."
        tags={['Jobs Empowerment', 'Enterprenurship ', 'Digital Skills']}
      /> 
      <Second
        img={img1}
        header="Contributions"
        title="Tech4Youth | GIZ Digital Transformation Center Nigeria"
        description="As Career Readiness and Employment Linkages Coach at AG Southern Company Limited, I support the first Edo State cohort of the Tech4Youth initiative under GIZ's Digital Transformation Center Nigeria. I coach participants, help them build their portfolios, engage employers and verify outcomes. My work connects both sides, coaching 200 emerging tech professionals in Data Analytics, Cybersecurity, Artificial Intelligence and Software Development while building links with employers, so they're ready for jobs, internships, remote roles and freelance work, and connected to them."
        description1="I lead career action plans, portfolio clinics, CV and LinkedIn reviews, interview simulations and group coaching sessions that help participants turn their training into credible evidence of their skills. I also work with the programme's monitoring and evaluation team to verify placement outcomes at every stage: applications, interviews, offers and starts."     
        cert={["Connected candidates with employers, recruiters, and freelance clients.", "Delivered portfolio clinics, CV reviews, and interview simulations.", "Developed individual career action plans and coaching sessions", "Led career readiness and employment linkage for 200 participants." ]}
      />
      <Contact />
    </>
  )
}

export default TechYouth;