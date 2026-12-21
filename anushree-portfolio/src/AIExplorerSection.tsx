import { ArrowUpRight, Play } from "lucide-react";
import {
  explorerTopics,
  featuredFilm,
  moreFilms,
  selectedVideoCount,
  shortVideos,
  youtubeChannel,
} from "./data/contentVideos";
import type { ContentVideo } from "./data/contentVideos";
import "./AIExplorerSection.css";

const dateFormatter = new Intl.DateTimeFormat("en-US", {
  month: "short",
  day: "2-digit",
  year: "numeric",
});

function formatDate(value: string) {
  return dateFormatter.format(new Date(`${value}T00:00:00`));
}

function VideoMeta({ video }: { video: ContentVideo }) {
  return (
    <span className="explorer-meta">
      <span>{formatDate(video.published)}</span>
      {video.duration ? (
        <>
          <span className="explorer-meta-sep" aria-hidden="true">
            /
          </span>
          <span>{video.duration}</span>
        </>
      ) : null}
    </span>
  );
}

function PlayMark({ small = false }: { small?: boolean }) {
  return (
    <span
      className={`explorer-play${small ? " is-small" : ""}`}
      aria-hidden="true"
    >
      <Play
        size={small ? 11 : 15}
        strokeWidth={1.8}
        fill="currentColor"
        aria-hidden="true"
      />
    </span>
  );
}

function AIExplorerSection() {
  return (
    <section
      className="section explorer"
      id="explorer"
      aria-labelledby="explorer-title"
    >
      <div className="section-head">
        <span className="section-number">On Screen / YouTube</span>
        <span className="section-note">
          AI Explorer · {String(selectedVideoCount).padStart(2, "0")} selected
          videos
        </span>
      </div>

      <div className="explorer-masthead">
        <div className="explorer-title-wrap">
          <span className="explorer-kicker">WATCH · LEARN · EXPLORE</span>
          <h2 id="explorer-title" className="explorer-title">
            <span className="explorer-title-main">AI Explorer</span>
            <span className="explorer-title-sub">
              <span className="explorer-title-dot" aria-hidden="true">
                ·
              </span>{" "}
              <em>Anushree</em>
            </span>
          </h2>
        </div>

        <div className="explorer-masthead-copy">
          <p>
            AI, broken down simply. I share clear, practical videos on machine
            learning, emerging tools and the ideas shaping how we live and
            build, using examples from everyday life.
          </p>

          <a
            className="explorer-channel"
            href={youtubeChannel.url}
            target="_blank"
            rel="noreferrer"
          >
            <span className="explorer-channel-text">
              <span className="explorer-channel-label">WATCH ON YOUTUBE</span>
              <span className="explorer-channel-handle">
                {youtubeChannel.handle}
              </span>
            </span>
            <span className="explorer-channel-arrow" aria-hidden="true">
              <ArrowUpRight size={17} strokeWidth={1.6} />
            </span>
          </a>
        </div>
      </div>

      <div className="explorer-topics">
        <span className="explorer-topics-label">IN THE SPACE</span>
        <ol className="explorer-topic-list">
          {explorerTopics.map((topic, index) => (
            <li key={topic}>
              <span className="explorer-topic-index">
                {String(index + 1).padStart(2, "0")}
              </span>
              {topic}
            </li>
          ))}
        </ol>
      </div>

      <div className="explorer-watch">
        <div className="explorer-col-head">
          <h3>Start watching</h3>
          <span>FEATURED FILM</span>
        </div>

        <article className="explorer-featured">
          <a
            className="explorer-featured-media"
            href={featuredFilm.url}
            target="_blank"
            rel="noreferrer"
            aria-label={`Watch ${featuredFilm.title} on YouTube`}
          >
            <img
              src={featuredFilm.thumbnail}
              alt=""
              width="1100"
              height="619"
              loading="lazy"
            />
            <span className="explorer-media-shade" aria-hidden="true" />
            <span className="explorer-featured-tag">FEATURED</span>
            <PlayMark />
          </a>

          <div className="explorer-featured-copy">
            <span className="explorer-eyebrow">FEATURED FILM · LONG-FORM</span>
            <h4>{featuredFilm.title}</h4>
            <p>
              A featured film from the channel, where AI is explained through
              the world around us.
            </p>
            <VideoMeta video={featuredFilm} />
            <a
              className="explorer-button"
              href={featuredFilm.url}
              target="_blank"
              rel="noreferrer"
            >
              WATCH THE FILM
              <ArrowUpRight size={15} strokeWidth={1.6} aria-hidden="true" />
            </a>
          </div>
        </article>
      </div>

      <div className="explorer-archive">
        <div className="explorer-col-head">
          <h3>From the archive</h3>
          <a
            className="explorer-all-link"
            href={youtubeChannel.videosUrl}
            target="_blank"
            rel="noreferrer"
          >
            ALL FILMS
            <ArrowUpRight size={13} strokeWidth={1.6} aria-hidden="true" />
          </a>
        </div>

        <ol className="explorer-film-list">
          {moreFilms.map((video, index) => (
            <li key={video.id}>
              <a
                className="explorer-film"
                href={video.url}
                target="_blank"
                rel="noreferrer"
              >
                <span className="explorer-film-number" aria-hidden="true">
                  {String(index + 2).padStart(2, "0")}
                </span>
                <span className="explorer-film-thumb">
                  <img
                    src={video.thumbnail}
                    alt=""
                    width="1100"
                    height="619"
                    loading="lazy"
                  />
                  <PlayMark small />
                </span>
                <span className="explorer-film-copy">
                  <span className="explorer-film-title">{video.title}</span>
                  <VideoMeta video={video} />
                </span>
                <ArrowUpRight
                  className="explorer-film-arrow"
                  size={18}
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
              </a>
            </li>
          ))}
        </ol>
      </div>

      <div className="explorer-shorts">
        <div className="explorer-col-head">
          <h3>Short field notes</h3>
          <a
            className="explorer-all-link"
            href={youtubeChannel.shortsUrl}
            target="_blank"
            rel="noreferrer"
          >
            ALL SHORTS
            <ArrowUpRight size={13} strokeWidth={1.6} aria-hidden="true" />
          </a>
        </div>

        <div className="explorer-short-grid">
          {shortVideos.map((video) => (
            <article className="explorer-short" key={video.id}>
              <a
                className="explorer-short-media"
                href={video.url}
                target="_blank"
                rel="noreferrer"
                aria-label={`Watch ${video.title} on YouTube Shorts`}
              >
                <img
                  src={video.thumbnail}
                  alt=""
                  width="540"
                  height="960"
                  loading="lazy"
                />
                <span className="explorer-short-tag">SHORT</span>
                <PlayMark small />
              </a>

              <div className="explorer-short-copy">
                <h4>{video.title}</h4>
                <div className="explorer-short-foot">
                  <span>{formatDate(video.published)}</span>
                  <a
                    className="explorer-short-link"
                    href={video.url}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`Watch ${video.title} on YouTube Shorts`}
                  >
                    WATCH
                    <ArrowUpRight
                      size={12}
                      strokeWidth={1.6}
                      aria-hidden="true"
                    />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      <div className="explorer-footer">
        <p>
          More explainers, experiments and short field notes live on the
          channel.
        </p>
        <a
          className="explorer-footer-link"
          href={youtubeChannel.url}
          target="_blank"
          rel="noreferrer"
        >
          <span>VISIT THE CHANNEL</span>
          <span className="explorer-footer-handle">{youtubeChannel.handle}</span>
          <ArrowUpRight size={15} strokeWidth={1.6} aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}

export default AIExplorerSection;
