export interface SiteImage {
  id: string;
  src: string;
  alt: string;
  title: string;
  category: 'Residential' | 'Commercial' | 'Structural & Site' | 'Finishes';
  caption: string;
}

export const SITE_IMAGES = {
  heroVilla: {
    id: 'hero-villa',
    src: '/src/assets/images/ghana_hero_villa_1796401302111.jpg',
    alt: 'Contemporary two-storey Ghanaian residential villa in Greater Accra with concrete cantilevers and tropical palm landscaping',
    title: 'Contemporary Ghanaian Residence',
    category: 'Residential' as const,
    caption: 'Illustrative Ghanaian residential architecture in warm tropical daylight.',
  },
  heroConcreteSite: {
    id: 'hero-concrete-site',
    src: '/src/assets/images/ghana_hero_concrete_site_1796401301476.jpg',
    alt: 'Ghanaian engineers and builders wearing hard hats and high-visibility vests reviewing construction blueprints at a reinforced concrete building site',
    title: 'Reinforced Concrete Site Coordination',
    category: 'Structural & Site' as const,
    caption: 'Illustrative Ghanaian construction site team in full protective equipment reviewing drawings.',
  },
  heroCommercial: {
    id: 'hero-commercial',
    src: '/src/assets/images/ghana_hero_commercial_1796401303563.jpg',
    alt: 'Modern four-storey commercial office building in Greater Accra with reinforced concrete frame, tinted glazing, and gold shading fins',
    title: 'Modern Greater Accra Commercial Building',
    category: 'Commercial' as const,
    caption: 'Illustrative contemporary commercial building architecture in Ghana.',
  },
  foundationWorks: {
    id: 'foundation-works',
    src: '/src/assets/images/ghana_foundation_works_1796401302465.jpg',
    alt: 'Ghanaian construction crew in helmets and safety vests pouring concrete into steel-reinforced foundation trenches on laterite soil',
    title: 'Foundation Excavation and Reinforcement',
    category: 'Structural & Site' as const,
    caption: 'Illustrative foundation footing rebar and concrete pouring under Ghanaian site safety standards.',
  },
  blockworkRoofing: {
    id: 'blockwork-roofing',
    src: '/src/assets/images/ghana_blockwork_roofing_1796401304732.jpg',
    alt: 'Sandcrete cement-block masonry building in Ghana with reinforced concrete lintels and roof truss framing with builders in protective helmets',
    title: 'Sandcrete Blockwork and Roof Framing',
    category: 'Structural & Site' as const,
    caption: 'Illustrative cement-block masonry and roof truss installation in Greater Accra.',
  },
  interiorFinishes: {
    id: 'interior-finishes',
    src: '/src/assets/images/ghana_interior_finishes_1796401303064.jpg',
    alt: 'Finished modern Ghanaian living room interior with skim-coated white walls, large porcelain floor tiles, recessed lighting, and courtyard doors',
    title: 'Interior Plastering, Tiling and Finishes',
    category: 'Finishes' as const,
    caption: 'Illustrative modern residential interior finishes opening onto a sunlit Ghanaian courtyard.',
  },
} satisfies Record<string, SiteImage>;

export const GALLERY_ITEMS: SiteImage[] = [
  SITE_IMAGES.heroVilla,
  SITE_IMAGES.heroCommercial,
  SITE_IMAGES.heroConcreteSite,
  SITE_IMAGES.foundationWorks,
  SITE_IMAGES.blockworkRoofing,
  SITE_IMAGES.interiorFinishes,
];
