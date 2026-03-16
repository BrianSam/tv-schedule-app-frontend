import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import { getShowDetails } from "../api/tvmazeApi";

import "./ShowDetailsPage.css";

export default function ShowDetailsPage() {
  const navigate = useNavigate();
  const { id } = useParams();

  const [show, setShow] = useState(null);
  const [status, setStatus] = useState("loading"); // loading | ready | error

  useEffect(() => {
    let cancelled = false;

    async function load() {
      try {
        setStatus("loading");
        const data = await getShowDetails(id);
        if (cancelled) return;
        setShow(data ?? null);
        setStatus("ready");
      } catch (e) {
        if (cancelled) return;
        setStatus("error");
      }
    }

    if (id) load();

    return () => {
      cancelled = true;
    };
  }, [id]);

  const rating =
    typeof show?.rating?.average === "number" ? show.rating.average : null;

  return (
    <div className="showDetailsPage">
      <div className="appContainer">
        <div className="showDetailsPage__topBar">
          <button
            className="showDetailsPage__backBtn"
            type="button"
            onClick={() => navigate("/")}
          >
            Back
          </button>
        </div>

        {status === "loading" ? (
          <div className="showDetailsPage__status">Loading…</div>
        ) : status === "error" ? (
          <div className="showDetailsPage__status">Failed to load show.</div>
        ) : !show ? (
          <div className="showDetailsPage__status">Show not found.</div>
        ) : (
          <>
            <div className="showDetailsPage__hero">
              <div className="showDetailsPage__imageWrap">
                {show.image?.original ? (
                  <img
                    className="showDetailsPage__image"
                    src={show.image.original}
                    alt={show.name}
                  />
                ) : (
                  <div
                    className="showDetailsPage__imagePlaceholder"
                    aria-hidden="true"
                  />
                )}
              </div>
            </div>

            <div className="showDetailsPage__content">
              <h1 className="showDetailsPage__title">{show.name}</h1>

              <div className="showDetailsPage__meta">
                <div className="showDetailsPage__pillGroup">
                  {(show.genres ?? []).map((g) => (
                    <span key={g} className="showDetailsPage__pill">
                      {g}
                    </span>
                  ))}
                </div>

                <div className="showDetailsPage__rating">
                  Rating:{" "}
                  <span className="showDetailsPage__ratingValue">{rating ?? "—"}</span>
                </div>
              </div>

              {show.summary ? (
                <div
                  className="showDetailsPage__summary"
                  dangerouslySetInnerHTML={{ __html: show.summary }}
                />
              ) : (
                <div className="showDetailsPage__summary showDetailsPage__summary--empty">
                  No summary available.
                </div>
              )}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
