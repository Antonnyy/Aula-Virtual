/* eslint-disable react/prop-types */
import CourseCard from "./CourseCard";

export default function CourseGrid({ courses = [], onOpenCourse, onOpenCert }) {
  return (
    <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
      {courses.map((c) => (
        <CourseCard
          key={c.id}
          image={c.image}
          title={c.title}
          description={c.description}
          onViewCourse={() => onOpenCourse?.(c)}
          onViewCertificate={() => onOpenCert?.(c)}
        />
      ))}
    </div>
  );
}
