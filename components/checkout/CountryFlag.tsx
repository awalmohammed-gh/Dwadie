// A small flag for a country code (17.26). Drawn here because Windows shows
// flag characters as two plain letters.
//
// Always hidden from screen readers: the country's name is beside it.

type CountryFlagProps = {
  /** The country's two letters, as in countryDialCodes, e.g. "GH". */
  country: string;
  className?: string;
};

const red = "#ce1126";
const gold = "#fcd116";
const white = "#ffffff";

/** A five-pointed star, 2 wide, centred on 0,0. */
const starShape =
  "M0-1 .225-.309.951-.309.363.118.588.809 0 .382-.588.809-.363.118-.951-.309-.225-.309Z";

/** Bands of colour, top to bottom, on the 30 by 20 flag. */
function Stripes({ colours }: { colours: string[] }) {
  const height = 20 / colours.length;
  return colours.map((colour, index) => (
    <rect key={index} y={index * height} width="30" height={height} fill={colour} />
  ));
}

/** Three bands of colour, left to right. */
function Columns({ colours }: { colours: string[] }) {
  return colours.map((colour, index) => (
    <rect key={index} x={index * 10} width="10" height="20" fill={colour} />
  ));
}

function flagDrawing(country: string) {
  switch (country) {
    case "GH":
      return (
        <>
          <Stripes colours={[red, gold, "#006b3f"]} />
          <path d={starShape} transform="translate(15 10.3) scale(3.4)" fill="#000000" />
        </>
      );
    case "NG":
      return <Columns colours={["#008751", white, "#008751"]} />;
    case "CI":
      return <Columns colours={["#f77f00", white, "#009e60"]} />;
    case "TG":
      return (
        <>
          <Stripes colours={["#006a4e", "#ffce00", "#006a4e", "#ffce00", "#006a4e"]} />
          <rect width="12" height="12" fill="#d21034" />
          <path d={starShape} transform="translate(6 6.3) scale(4)" fill={white} />
        </>
      );
    case "BF":
      return (
        <>
          <Stripes colours={["#ef2b2d", "#009e49"]} />
          <path d={starShape} transform="translate(15 10.3) scale(3.6)" fill={gold} />
        </>
      );
    case "GB":
      return (
        <>
          <rect width="30" height="20" fill="#012169" />
          <path d="M0 0 30 20M30 0 0 20" stroke={white} strokeWidth="4" />
          <path d="M0 0 30 20M30 0 0 20" stroke="#c8102e" strokeWidth="1.5" />
          <path d="M15 0V20M0 10H30" stroke={white} strokeWidth="6.5" />
          <path d="M15 0V20M0 10H30" stroke="#c8102e" strokeWidth="4" />
        </>
      );
    case "US":
      return (
        <>
          <Stripes colours={["#b22234", white, "#b22234", white, "#b22234", white, "#b22234"]} />
          <rect width="13" height="11.4" fill="#3c3b6e" />
        </>
      );
    default:
      return <rect width="30" height="20" fill="#e2e8e3" />;
  }
}

export function CountryFlag({ country, className = "" }: CountryFlagProps) {
  return (
    <svg viewBox="0 0 30 20" aria-hidden="true" className={`h-4.5 w-7 rounded-[3px] ${className}`}>
      {flagDrawing(country)}
    </svg>
  );
}
