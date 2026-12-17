"use client";
import { useCallback } from "react";
import { VideoPlayer } from "@/components/video-player";
import { saveProgress } from "@/app/watch/actions";

export function TrackedPlayer(props: { videoId: string; src: string; poster: string | null; title: string; startAt: number; autoPlay: boolean }) {
  const { videoId } = props;
  const onProgress = useCallback((pos: number, dur: number) => { void saveProgress(videoId, pos, dur); }, [videoId]);
  return <VideoPlayer src={props.src} poster={props.poster} title={props.title} startAt={props.startAt} autoPlay={props.autoPlay} onProgress={onProgress} />;
}
