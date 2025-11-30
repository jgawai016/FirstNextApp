"use client";

import Link from 'next/link';
import { courses } from './data/courses';
import { loadProgress } from './utils/progress';
import { useEffect, useState } from "react";
import './globals.css';
import Progressbar from '@/components/progressbar';

export default function Home() {

  type ProgressType ={
    [lessonId: string]: { opened: boolean; completed:boolean }};
  
  const [progress,setProgress] = useState<ProgressType>({});

  useEffect(() => {
    setProgress(loadProgress());
  },[]);

  return (
    <div className="bgcolor p-4">
    <h1>All Courses</h1>
    {courses.map(course => {
      const total = course.lessons.length;
      const completed = course.lessons.filter(lesson => progress[lesson.id]?.completed).length;

      const percentage = Math.round((completed/total) * 100);

      return(
        <div key={course.id}
        style={{border:'1px solid black',
          padding:16,
          marginBottom:12,
          borderRadius:8
        }}>
          <h2>{course.name}</h2>
          <p>{course.description}</p>

          <div className='mt-2'>
            <Progressbar value={percentage}/>
          </div>

          <p>
            <strong>{completed}</strong> of <strong>{total}</strong> lessons completed!!
          </p>

          <Link href={`/course/${course.id}`}
          className='btnstyle'>
            <button style={{marginTop:10}}>Open Course</button>
          </Link>
        </div>
      )
    })}
    </div>
  );
}
