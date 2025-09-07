import CourseCard from "./CourseCard";

export default function CourseGrid({ courses }) {
  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
      {courses.map((c) => (
        <CourseCard key={c.id} course={c} />
      ))}
    </div>
  );
}
