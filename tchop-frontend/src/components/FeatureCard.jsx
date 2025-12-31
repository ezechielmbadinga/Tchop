import "./FeatureCard.css";

function FeatureCard({ image, title, text }) {
  return (
    <div className="card">
      <img src={image} alt={title} />
      <h3>{title}</h3>
      <a href="#">{text}</a>
    </div>
  );
}

export default FeatureCard;
