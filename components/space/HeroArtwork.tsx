import Image from "next/image";
import { heroAssets } from "@/config/spaceAssets";
import { withBasePath } from "@/config/paths";
import { LaunchRocket } from "./LaunchRocket";

export function HeroArtwork() {
  return (
    <div className="hero-artwork" aria-hidden="true">
      <div className="hero-planet-wrap">
        <Image
          className="hero-planet"
          src={withBasePath(heroAssets.planet)}
          width="1100"
          height="1100"
          alt=""
          fetchPriority="high"
          decoding="async"
        />
      </div>
      <div className="hero-orbit-planet-wrap">
        <Image
          className="hero-orbit-planet"
          src={withBasePath(heroAssets.orbitPlanet)}
          width="420"
          height="420"
          alt=""
          decoding="async"
        />
      </div>
      <LaunchRocket />
    </div>
  );
}
