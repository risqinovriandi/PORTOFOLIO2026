export default function Pending({ children = "Not yet confirmed." }) {
  return <span className="placeholder-text">{children}</span>;
}
