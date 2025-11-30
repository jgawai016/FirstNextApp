"use client";

import { json } from "stream/consumers";

const PROGRESS_KEY = "lms_progress";

type LesonProgress = { opened: boolean; completed: boolean};
type ProgressType = { [lessonId: string]: LesonProgress }

export function loadProgress(): ProgressType
{
  if(typeof window === "undefined")
    return{};

  const stored = localStorage.getItem(PROGRESS_KEY);
  return stored ? JSON.parse(stored) :{};
}

export function saveProgress(progress: ProgressType)
{
  if(typeof window === "undefined") return;
  localStorage.setItem(PROGRESS_KEY,JSON.stringify(progress));
}

export function markLessonCompleted(lessonId: string)
{
  const progress = loadProgress();
 
  if(!progress[lessonId]) progress[lessonId] = { opened: true, completed: true};
  else
    progress[lessonId].completed = true;
    saveProgress(progress);
}

export function markLessonOpened(lessonId: string): void {
  const progress = loadProgress();
  if(!progress[lessonId]) progress[lessonId] = { opened: true, completed: false }
  saveProgress(progress);
}