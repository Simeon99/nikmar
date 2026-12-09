import Hero from "@/components/sections/Hero";
import Projects from "@/components/sections/Projects";
import HowToBuy from "@/components/sections/HowToBuy";
import HowWeBuild from "@/components/sections/HowWeBuild";
import UnderConstruction from "@/components/sections/UnderConstruction";
import FindApartment from "@/components/sections/FindApartment";
import Closing from "@/components/sections/Closing";
import { getApartmentStats, getBuildingsWithFloors, getConstruction, getProjects } from "@/lib/data";

export default function Home() {
  const construction = getConstruction();
  const stats = getApartmentStats();

  return (
    <main>
      <Hero cardText={construction.heroCardText} />

      {/* Sekcija 2: bez dizajna, izbor korisnika (DECISIONS.md) */}
      <HowToBuy />

      <Projects projects={getProjects()} />

      <HowWeBuild />

      <UnderConstruction
        construction={construction}
        free={stats.free}
        total={stats.total}
        ranges={stats.ranges}
      />

      <FindApartment buildings={getBuildingsWithFloors()} />

      <Closing />
    </main>
  );
}
