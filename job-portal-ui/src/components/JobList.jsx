import JobCard from "./JobCard";

const JobList = ({ jobs, onJobClick }) => {
  if (!jobs || jobs.length === 0) {
    return (
      <p className="text-sm text-gray-500">
        No roles available at the moment.
      </p>
    );
  }

  return (
    <section className="grid gap-4 md:grid-cols-2">
      {jobs.map((job) => (
        <JobCard
          key={job.id}
          job={job}
          onClick={onJobClick}
        />
      ))}
    </section>
  );
};

export default JobList;
