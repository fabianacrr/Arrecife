import Hero from "@/components/home/Hero";
import Essence from "@/components/home/Essence";
import FeaturedCollections from "@/components/home/FeaturedCollections";
import FeaturedProducts from "@/components/home/FeaturedProducts";
import CraftProcess from "@/components/home/CraftProcess";
import { EditorialQuote, SocialProof, TerritoryFeature } from "@/components/home/EditorialSections";
import EditionFeature from "@/components/home/EditionFeature";

export default function Index() {
  return (
    <>
      <Hero />
      <Essence />
      <FeaturedCollections />
      <EditionFeature />
      <FeaturedProducts />
      <EditorialQuote />
      <CraftProcess />
      <TerritoryFeature />
      <SocialProof />
    </>
  );
}
