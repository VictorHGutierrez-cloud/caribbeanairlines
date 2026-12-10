import { useNavigate } from "react-router-dom";
import { CinematicHero } from "@/components/ui/cinematic-hero";

const Landing = () => {
  const navigate = useNavigate();

  return (
    <CinematicHero
      brandName="FACTORIAL"
      tagline1="Workforce layer"
      tagline2="for Caribbean Airlines."
      cardHeading="Operations to payroll, without the manual rebuild."
      cardDescription={
        <>
          Factorial sits between the work already done on the ground and the payroll
          ADP still runs. ADP, SAP, and NAVBLUE stay. The bottleneck in between does not.
        </>
      }
      metricValue={270}
      metricLabel="hours a week in overtime verification"
      ctaHeading="Open the business case"
      ctaDescription="The discovery case for Caribbean Airlines: one workforce layer from the shift to the payroll input, ready for the 10 December session."
      onCtaClick={() => navigate("/proposta")}
      secondaryCtaLabel="Deck v2 →"
      onSecondaryCtaClick={() => navigate("/v2")}
    />
  );
};

export default Landing;
