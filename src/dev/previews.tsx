import {ComponentPreview, Previews} from "@react-buddy/ide-toolbox";
import {PaletteTree} from "./palette";
import ColorSwatch from "@/components/ColorSwatch.tsx";
import SwatchTrack from "@/components/SwatchTrack.tsx";

const ComponentPreviews = () => {
  return (
      <Previews palette={<PaletteTree/>}>
        <ComponentPreview path="/ColorSwatch">
          <ColorSwatch />
        </ComponentPreview>
        <ComponentPreview path="/SwatchTrack">
          <SwatchTrack/>
        </ComponentPreview>
      </Previews>
  );
};

export default ComponentPreviews;