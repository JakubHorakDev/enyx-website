import PhoneFrame from "@/components/PhoneFrame";
import HomeScreen from "@/components/screens/HomeScreen";
import Tilt from "@/components/Tilt";

/**
 * CSS 3D telefón pre hero — reálna Home obrazovka appky v ráme.
 * 3D dojem: scrub rotácia containeru v Hero + sheen odlesk + rotujúce
 * svetelné lúče za telefónom + zrkadlový odraz na podlahe + mouse tilt.
 */
export default function HeroPhone() {
  return (
    <div className="relative grid h-full w-full place-items-center">
      {/* rotujúce svetelné lúče za telefónom */}
      <div aria-hidden className="hero-beams" />

      {/* kontaktný tieň na podlahe */}
      <div
        className="pointer-events-none absolute bottom-2 left-1/2 h-[50px] w-[70%] -translate-x-1/2 rounded-full"
        style={{
          background: "radial-gradient(50% 50% at 50% 50%, rgba(0,0,0,0.7), transparent 70%)",
          filter: "blur(6px)",
        }}
      />

      <Tilt max={6}>
        <div className="relative">
          <PhoneFrame className="phone--hero">
            <HomeScreen />
            {/* sheen — svetelný pruh, Hero ním scrubom prechádza po displeji */}
            <div
              aria-hidden
              className="hero-sheen pointer-events-none absolute inset-y-0 z-20"
              style={{
                left: "-40%",
                width: "180%",
                background:
                  "linear-gradient(115deg, transparent 38%, rgba(255,255,255,0.08) 47%, rgba(255,255,255,0.02) 53%, transparent 62%)",
              }}
            />
          </PhoneFrame>

          {/* zrkadlový odraz na podlahe */}
          <div aria-hidden className="phone-reflection">
            <PhoneFrame className="phone--hero">
              <HomeScreen />
            </PhoneFrame>
          </div>
        </div>
      </Tilt>
    </div>
  );
}
