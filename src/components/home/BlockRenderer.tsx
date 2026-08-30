import {
  Hero,
  ValueProps,
  ProductRail,
  SplitFeature,
  RoutineBuilder,
  IngredientSpotlight,
  EditorialRail,
  Testimonial,
  CategoryGrid,
  Newsletter,
} from "@/components/home/Blocks";
import type { HomeBlock } from "@/lib/data/homepage";

export function BlockRenderer({ blocks }: { blocks: HomeBlock[] }) {
  return (
    <>
      {blocks.map((block, i) => {
        switch (block.type) {
          case "hero":
            return <Hero key={i} block={block} />;
          case "value_props":
            return <ValueProps key={i} block={block} />;
          case "product_rail":
            return <ProductRail key={i} block={block} />;
          case "split_feature":
            return <SplitFeature key={i} block={block} />;
          case "routine_builder":
            return <RoutineBuilder key={i} block={block} />;
          case "ingredient_spotlight":
            return <IngredientSpotlight key={i} block={block} />;
          case "editorial_rail":
            return <EditorialRail key={i} block={block} />;
          case "testimonial":
            return <Testimonial key={i} block={block} />;
          case "category_grid":
            return <CategoryGrid key={i} block={block} />;
          case "newsletter":
            return <Newsletter key={i} block={block} />;
          default:
            return null;
        }
      })}
    </>
  );
}
