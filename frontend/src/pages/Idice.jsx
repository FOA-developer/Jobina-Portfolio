import First from "../components/others/First";
import Navbar from "../components/main/Navbar";
import Second from "../components/others/Second";
import Contact from "../components/main/Contact";
import img from "../assets/idice/img2.JPG"
import img4 from "../assets/idice/1.jpeg"
import img3 from "../assets/idice/2.jpeg"
import img1 from "../assets/idice/3.jpeg"
import Gallery from "../components/others/Gallery";

const impact = [
  { value: '42,000+',  label: 'Tech talents trained across the ecosystem' },
  { value: 'N800M+',   label: 'Annual programme portfolio led' },
  { value: '70+',      label: 'Programmes & cohorts a year' },
  { value: '2,000+',   label: 'Young people reached annually' },
  { value: '70%',      label: 'Women participation by design' },
  { value: '50',       label: 'Start-ups supported through programmes' },
];


const Idice = () => {
  return  (
    <>
    <Navbar />
      <First 
        first = "flagship programme"
        img={img4}
        impact = {impact}
        header="IDICE South-South Skills-to-Jobs Programme"
        period="Bayelsa State Coordinator · Wootlab Innovations · October 2026–Present"
        description="I lead delivery of iDICE Skills-to-Jobs in Bayelsa, one of six states in a South-South rollout targeting 50,000 beneficiaries. I direct the field team, manage activity funding and oversee the state’s work, from recruitment and training through to employer engagement and placement tracking. During mobilisation, I helped more than double Bayelsa’s applications in 12 days, bringing them to 1,401 by 4 November 2026."        tags={['Jobs Empowerment', 'Enterprenurship ', 'Digital Skills']}
      /> 
      <Second
        img={img4}
        header="Contributions"
        title="IDICE South-South Skills-to-Jobs Programme"
        description="As Bayelsa State Coordinator at Wootlab Innovations, I lead the Bayelsa rollout of the iDICE South-South Skills-to-Jobs Programme. I direct the field team, manage the state's finances and oversee the pathways that lead participants into jobs. My role combines on-the-ground delivery with partner engagement and financial control, so that Bayelsa helps the six-state, 50,000-beneficiary rollout hit its enrolment, completion and placement targets."
        description1="I lead mobilisation, training and employer engagement for Bayelsa. That work more than doubled the state's applications in 12 days and secured a Civil Service commitment to onboard 2,000 staff. I also support placement tracking that meets regional reporting requirements."
        cert={["Led Bayelsa delivery of the iDICE Skills-to-Jobs rollout.", "Directed field teams and stakeholder partnerships across the state.", "Managed activity funding, expenditure, and financial reporting.", "Tracked applications, enrolments, completions, and placements" ]}
      />
      <Gallery 
           img={img}
           img2={img1}
           img1={img3}
           img3={img4}
          title="IDICE South-South Skills-to-Jobs Programme Highlights"
        />
      <Contact />
    </>
  )
}

export default Idice;