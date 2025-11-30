"use client";

import { useEffect, useState } from "react";
import { useParams } from 'next/navigation';
import Link from "next/link";
import { courses } from '../../data/courses';
import { loadProgress } from "@/app/utils/progress";

export default function CoursePage()
{
  const { courseId } = useParams();
  const course = courses.find((c) => c.id === courseId);
  
  const [progress,setProgress] = useState<{ [lessonId: string]: { opened: boolean; completed: boolean}}>({});

  useEffect(() => {
    setProgress(loadProgress());
  },[]);

  if(!course)
  {
    return <h2>Course Not Found!</h2>
  }

  const getStatus = (lessonId: string) => {
    const value = progress[lessonId];

    if(!value) return "Not Started";
    if(value.completed) return "Completed";
    if(value.opened) return "In Progress";

    return "Not Started";
  };

  return(
    <div
    className="bgcolor p-3">
      <h1>{course.name}</h1>
      <p>{course.description}</p>

      <h3>Lesson</h3>
      {
        course.lessons.map((lesson) => (
          <div key={lesson.id}
         style={{border:'1px solid black',
          padding:16,
          marginBottom:12,
          borderRadius:8
        }}>
            <h4>{lesson.title}</h4>

            <p className="bg bg-primary px-3 rounded">
              Status : {getStatus(lesson.id)}
            </p>

            <Link href={`/course/${course.id}/lesson/${lesson.id}`}>
            <button className="btnstyle">Open Lesson</button>
            </Link>
          </div>
        ))
      }
    </div>
  )
}