import { useEffect, useState } from "react";

import { getSchedule } from "../api/tvmazeApi";
import ShowCard from "./ShowCard";

import "./SchedulePage.css";

const PAGE_SIZE = 10;

export default function SchedulePage() {
  const [shows, setShows] = useState([]);
  const [page, setPage] = useState(0);
  const [totalPages, setTotalPages] = useState(0);

  useEffect(() => {
    let cancelled = false;

    async function load() {
      const data = await getSchedule(page, PAGE_SIZE);
      if (cancelled) return;

      setShows(Array.isArray(data?.content) ? data.content : []);
      setTotalPages(typeof data?.totalPages === "number" ? data.totalPages : 0);
    }

    load();

    return () => {
      cancelled = true;
    };
  }, [page]);

  const canGoPrev = page > 0;
  const canGoNext = totalPages ? page < totalPages - 1 : true;

  return (
    <div className="schedulePage">
      <div className="appContainer">
        <div className="schedulePage__header">
          <h1 className="schedulePage__title">TV Schedule</h1>

          <div className="schedulePage__pager">
            <button
              className="schedulePage__pagerBtn"
              onClick={() => setPage((p) => Math.max(0, p - 1))}
              disabled={!canGoPrev}
              type="button"
            >
              Prev
            </button>
            <div className="schedulePage__pagerInfo">
              Page {page + 1}
              {totalPages ? ` of ${totalPages}` : ""}
            </div>
            <button
              className="schedulePage__pagerBtn"
              onClick={() => setPage((p) => p + 1)}
              disabled={!canGoNext}
              type="button"
            >
              Next
            </button>
          </div>
        </div>

        <div className="schedulePage__grid">
          {shows.map((item) => (
            <ShowCard key={item.id} item={item} />
          ))}
        </div>
      </div>
    </div>
  );
}
