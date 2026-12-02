import Hero from "./components/Hero";
import CategoryGrid from "./components/CategoryGrid";
import CommunityEssentials from "./components/CommunityEssentials";
import Manifesto from "./components/Manifesto";
import AtelierLocations from "./components/AtelierLocations";

export default function HomePage() {
    return (
        <div className="min-h-screen bg-[#f8fafc] font-sans text-slate-900">
            <Hero />
            <CategoryGrid />
            <CommunityEssentials />
            <Manifesto />
            <AtelierLocations />
        </div>
    );
}
