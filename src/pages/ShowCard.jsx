import { useNavigate } from "react-router-dom";

import "./ShowCard.css";

export default function ShowCard({ item }) {
  const navigate = useNavigate();

  const show = item?.show;
  if (!show) return null;

  const handleClick = () => {
    navigate(`/show/${show.id}`);
  };

  const rating =
    typeof show.rating?.average === "number" ? show.rating.average : null;

  return (
    <button className="showCard" type="button" onClick={handleClick}>
      <div className="showCard__imageWrap">
        {show.image?.medium ? (
          <img className="showCard__image" src={show.image.medium} alt={show.name} />
        ) : (
          <div className="showCard__imagePlaceholder" aria-hidden="true" />
        )}
      </div>

      <div className="showCard__body">
        <h3 className="showCard__title">{show.name}</h3>

        <div className="showCard__details">
          <div className="showCard__detail">
            <span className="showCard__label">Airtime</span>
            <span className="showCard__value">{item.airtime || "—"}</span>
          </div>
          <div className="showCard__detail">
            <span className="showCard__label">Rating</span>
            <span className="showCard__value">{rating ?? "—"}</span>
          </div>
        </div>
      </div>
    </button>
  );
}
