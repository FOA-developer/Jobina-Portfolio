import First from "../components/others/First";
import Navbar from "../components/main/Navbar";
import Second from "../components/others/Second";
import Contact from "../components/main/Contact";
import img from "../assets/edoinnovates/1.png"
import img1 from "../assets/edoinnovates/2.png"

const impact = [
  { value: '50',        label: 'Startups selected across two tracks' },
  { value: '26',        label: 'Innovation Challenge awards of US$20,000' },
  { value: '24',        label: 'Inclusion-Focused awards of US$10,000' },
  { value: 'US$760K',   label: 'Total equity-free grants awarded' },
];

const EdoInnovates = () => {
  return (
    <>
      <Navbar />
      <First
        first="flagship programme"
        img={img}
        impact={impact}
        header="Strengthening Edo State's Digital Solutions Ecosystem"
        period="Faculty Lead, Edo Innovates · Senior Legal Counsel, EdoJobs · Edo State, Nigeria · 2023–2024"
        description="Run with the Edo State Government, Co-Creation Hub (CcHUB) and the Bill & Melinda Gates Foundation, this project connected Edo State's innovation ecosystem with government and helped local startups build digital solutions to social and economic challenges. It started with a stakeholder co-creation workshop in November 2023 and led to a 2024 selection cycle that picked 50 startups for two support tracks, with a combined US$760,000 in equity-free grants."
        tags={['Startup Ecosystem', 'Equity-Free Grants', 'Innovation']}
      />
      <Second
        img={img1}
        header="Contributions"
        title="Strengthening Edo State's Digital Solutions Ecosystem"
        description="I combined two roles that were central to the project: faculty lead at Edo Innovates and senior legal counsel at the state's skills development agency. As part of the team that ran startup selection, I helped link the programme's innovation and inclusion goals to a credible public-sector process, and I coordinated across Edo Innovates, the state agency, CcHUB and the wider innovation community."
        description1="I helped assess applicants on relevance to Edo State, solution maturity, market potential, team capability and inclusion. I also brought a legal and governance lens so the selection process was consistent, documented and defensible for a donor-supported public programme. That work helped carry the initiative from the 2023 co-creation stage into the 2024 application and selection cycle."
        cert={[
          "Supported selection of 50 startups across two support tracks.",
          "Brought legal and governance oversight to the selection process.",
          "Aligned the initiative with Edo Innovates' wider ecosystem goals.",
          "Coordinated across government, CcHUB and ecosystem partners."
        ]}
      />
      <Contact />
    </>
  )
}

export default EdoInnovates;