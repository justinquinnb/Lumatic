import {ComponentPreview, Previews} from "@react-buddy/ide-toolbox";
import {PaletteTree} from "./palette";
import Swatch from "@/components/Swatch.tsx";
import SwatchTrack from "@/components/SwatchTrack.tsx";

const ComponentPreviews = () => {
  return (
      <Previews palette={<PaletteTree/>}>
        <ComponentPreview path="/Swatch">
          <Swatch />
        </ComponentPreview>
        <ComponentPreview path="/SwatchTrack">
          <SwatchTrack/>
        </ComponentPreview>
      </Previews>
  );
};

export default ComponentPreviews;