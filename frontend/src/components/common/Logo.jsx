import logo from "../../assets/rejet-logo.png";

export default function Logo({ className = "h-10" }) {
  return <img src={logo} alt="ReJET - Serving Things Rightly" className={`${className} w-auto`} />;
}
