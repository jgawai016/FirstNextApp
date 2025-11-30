"use client";

import { useParams } from "next/navigation";
import { courses } from '../../../../data/courses';
import { useEffect, useState } from "react";
import { markLessonOpened,markLessonCompleted } from "../../../../utils/progress";

export default function LessonPage ()
{
  const { courseId,lessonId } = useParams();

  const cId = String(courseId);
  const lId = String(lessonId);

  const course = courses.find((c)=> c.id === cId);
  if(!course) return <h2>Course not found!</h2>;

  const lesson = course.lessons.find((l) => l.id === lId);
  if(!lesson) return <h2>Lesson not found</h2>;

  useEffect(() => { markLessonOpened(lId)},[lId]);

  const [answer , setAnswer ] = useState<Record<string, string>> ({});
  const [submitted,setSubmitted] = useState(false);
  const [score,setScore] = useState(0);
  const [pass,setPass] = useState(false);

  if(!lesson) return <h2>Lesson not found!</h2>

  const handleSubmit = () => {
    let correct = 0;
    lesson.quiz.forEach((q) =>{
      if(answer[q.qid] === q.ans)
        correct++;
    });

    const percentage = (correct / lesson.quiz.length) * 100;
    const passed = percentage>=60;

    setScore(correct);
    setPass(passed);
    setSubmitted(true);

    if(passed) markLessonCompleted(lId);
  };

  return(
    <div className="bgcolor p-5"
    >
      <h1>{lesson.title}</h1>
      <p>{lesson.content}</p>

      <h3>Quiz</h3>

      {lesson.quiz.map((q, qIndex) => (
        <div 
        key={q.qid}
        className="my-3 p-4"
        style={{border:'1px solid black',
          padding:16,
          marginBottom:12,
          borderRadius:8
        }}>
          <p><strong>Q {qIndex + 1} :</strong>{q.first}</p>

          {q.opt.map((option) => (
            <div key={option}>
              <label>
                <input type="radio" 
                name={q.qid}
                checked={answer[q.qid] === option}
                onChange={() => setAnswer((prev) => ({
                  ...prev,[q.qid]: option,
                }))
              }
                disabled={submitted}/>
                {' '}{option}
              </label>
            </div>
          ))}
        </div>
      ))}

      {!submitted &&(
        <button onClick={handleSubmit}
      style={{margin:10}}
      className="btnstyle">
          Submit
      </button>
      )}

      {submitted && (
        <div>
          <p>You scored {score} out of {lesson.quiz.length}</p>

          <p>{pass ? "Passed!" :"Failed!" }</p>

          <button onClick={() => {
            setSubmitted(false);
            setAnswer({});
            setScore(0);
            setPass(false);
          }}
          style={{margin:10}}
          className="btnstyle">
            Retake Quiz
          </button>
        </div>
      )}
    </div>
  )
}