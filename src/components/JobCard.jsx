function JobCard({
    job,
    onApply,
    hasApplied
  }) {
  
    return (
  
      <article className="job-card">
  
        <div>
  
          <div className="job-card-top">
  
            <div>
  
              <span className="company-name">
                {job.company}
              </span>
  
              <h3>
                {job.position}
              </h3>
  
            </div>
  
  
            <span className="work-type">
              {job.workType}
            </span>
  
          </div>
  
  
          <div className="job-details">
  
            <span>
              📍 {job.city}
            </span>
  
            <span>
              📅 {job.publishedDate}
            </span>
  
          </div>
  
  
          <p className="job-description">
            {job.description}
          </p>
  
        </div>
  
  
        <button
          type="button"
          className={
            hasApplied
              ? "apply-button applied-button"
              : "apply-button"
          }
          onClick={onApply}
          disabled={hasApplied}
        >
  
          {hasApplied
            ? "✓ Başvuruldu"
            : "İlana Başvur"
          }
  
        </button>
  
      </article>
  
    );
  }
  
  
  export default JobCard;