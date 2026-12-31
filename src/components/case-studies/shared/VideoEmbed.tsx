"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowUpRight, Play } from "lucide-react";

export type Recording = {
  /** YouTube video id */
  id: string;
  title: string;
  date: string;
  length: string;
  /** Largest thumbnail YouTube has for this video (live streams often have no maxresdefault) */
  thumb?: "maxresdefault" | "hqdefault";
};

/**
 * A recording from Geek Room's YouTube channel, in a 16:9 frame. It shows the video's thumbnail with a play
 * button and only loads YouTube's player (from youtube-nocookie.com) once someone presses play, so the page
 * stays light. Without JavaScript the frame is a plain link to the video on YouTube.
 */
export default function VideoEmbed({ video, showTitle = true, className = "" }: { video: Recording; showTitle?: boolean; className?: string }) {
  const [playing, setPlaying] = useState(false);
  const watch = `https://www.youtube.com/watch?v=${video.id}`;
  const name = `${video.title}, ${video.date}`;
  return (
    <figure className={`group/video ${className}`}>
      <div className="relative aspect-video overflow-hidden rounded-[1rem] border border-line-strong bg-[#0d0e0c]">
        {playing ? (
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${video.id}?autoplay=1&rel=0`}
            title={`Recording: ${name}`}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
            className="absolute inset-0 size-full"
          />
        ) : (
          <a
            href={watch}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => {
              e.preventDefault();
              setPlaying(true);
            }}
            aria-label={`Play the recording: ${name}, ${video.length}`}
            className="absolute inset-0 block"
          >
            <Image
              src={`https://i.ytimg.com/vi/${video.id}/${video.thumb ?? "hqdefault"}.jpg`}
              alt=""
              fill
              sizes="(min-width: 1024px) 760px, 100vw"
              className="object-cover transition-transform duration-700 ease-[var(--ease-out)] group-hover/video:scale-[1.03]"
            />
            <span aria-hidden className="absolute inset-0 bg-gradient-to-t from-[#0d0e0c]/80 via-[#0d0e0c]/20 to-transparent" />
            <span aria-hidden className="absolute inset-0 grid place-items-center">
              <span className="grid size-16 place-items-center rounded-full bg-orange text-[#0d0e0c] shadow-[0_10px_30px_-10px_rgba(0,0,0,0.6)] transition-transform duration-300 group-hover/video:scale-110 md:size-20">
                <Play className="size-6 translate-x-0.5 fill-current" />
              </span>
            </span>
            <span aria-hidden className="label absolute right-[1rem] bottom-[1rem] rounded-full bg-[#0d0e0c]/80 px-[0.618rem] py-[0.382rem] text-[#eeece6]">
              {video.length}
            </span>
          </a>
        )}
      </div>
      {showTitle && <p className="mt-[1rem] font-display text-[1.272rem]/[1.5] font-bold [font-stretch:88%]">{video.title}</p>}
      <figcaption className="label mt-[0.618rem] flex items-start gap-[0.618rem]">
        <span aria-hidden className="mt-[0.6em] h-px w-4 shrink-0 bg-orange transition-all duration-300 group-hover/video:w-8" />
        <a href={watch} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-[0.382rem] transition-colors hover:text-orange">
          {video.date} · Live on Geek Room&apos;s YouTube <ArrowUpRight className="size-3" aria-hidden />
        </a>
      </figcaption>
    </figure>
  );
}
