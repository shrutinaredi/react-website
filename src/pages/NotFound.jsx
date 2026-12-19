import { Link } from "react-router";
import { PageHead } from "./shared.jsx";

export default function NotFound() {
  return (
    <>
      <PageHead title="This page took a" accent="wrong turn" after="." lede="The link may be old, or the page may not exist yet." />
      <div className="wrap"><Link className="btn primary" to="/">Back home</Link></div>
    </>
  );
}
