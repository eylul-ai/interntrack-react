import { useState } from "react";

import internshipJobs
  from "../data/jobs";

import JobCard
  from "../components/JobCard";

import ApplicationForm
  from "../components/ApplicationForm";


function Home({
  applications,
  addApplication,
  setCurrentPage,
  profile
}) {
  const [searchText, setSearchText] =
    useState("");


  const [selectedJob, setSelectedJob] =
    useState(null);


  const [successMessage, setSuccessMessage] =
    useState("");


  const filteredJobs =
    internshipJobs.filter(
      (job) => {
        const search =
          searchText
            .trim()
            .toLocaleLowerCase(
              "tr-TR"
            );


        const company =
          job.company
            .toLocaleLowerCase(
              "tr-TR"
            );


        const position =
          job.position
            .toLocaleLowerCase(
              "tr-TR"
            );


        const city =
          job.city
            .toLocaleLowerCase(
              "tr-TR"
            );


        return (
          company.includes(search) ||
          position.includes(search) ||
          city.includes(search)
        );
      }
    );


  function handleApplicationSubmit(
    application
  ) {
    addApplication(
      application
    );


    setSelectedJob(
      null
    );


    setSuccessMessage(
      `${application.company} başvurunuz başarıyla kaydedildi.`
    );


    setTimeout(
      () => {
        setSuccessMessage("");
      },
      3500
    );
  }


  function hasApplied(
    jobId
  ) {
    return applications.some(
      (application) =>
        application.jobId ===
        jobId
    );
  }


  return (
    <section className="home-page">

      {successMessage && (
        <div className="success-toast">

          ✅ {successMessage}

          <button
            type="button"
            onClick={() =>
              setCurrentPage(
                "applications"
              )
            }
          >
            Başvuruları Gör
          </button>

        </div>
      )}


      <section className="hero">

        <span className="section-label">
          KARİYERİNE İLK ADIMI AT
        </span>


        <h1>
          Sana uygun staj fırsatını bul
        </h1>


        <p>
          Şirket, pozisyon veya şehir adına göre
          arama yap, ilanı incele ve staj
          başvurunu kolayca tamamla.
        </p>


        <div className="search-box">

          <input
            type="text"
            placeholder="Şirket, pozisyon veya şehir ara..."
            value={searchText}
            onChange={
              (event) =>
                setSearchText(
                  event.target.value
                )
            }
          />


          <button
            type="button"
          >
            Ara
          </button>

        </div>

      </section>


      <section className="jobs-section">

        <div className="jobs-heading">

          <div>

            <span className="section-label">
              AÇIK POZİSYONLAR
            </span>

            <h2>
              Staj İlanları
            </h2>

          </div>


          <span className="job-count">
            {filteredJobs.length} ilan
          </span>

        </div>


        {filteredJobs.length > 0 ? (

          <div className="jobs-grid">

            {filteredJobs.map(
              (job) => (

                <JobCard
                  key={job.id}
                  job={job}
                  onApply={() =>
                    setSelectedJob(job)
                  }
                  hasApplied={
                    hasApplied(job.id)
                  }
                />

              )
            )}

          </div>

        ) : (

          <div className="empty-state">

            <span>
              🔍
            </span>

            <h3>
              İlan bulunamadı
            </h3>

            <p>
              Farklı bir şirket, pozisyon
              veya şehir adıyla tekrar deneyin.
            </p>

          </div>

        )}

      </section>


      {selectedJob && (
        <ApplicationForm
          job={selectedJob}
          profile={profile}
          onClose={() =>
            setSelectedJob(null)
          }
          onSubmit={
            handleApplicationSubmit
          }
        />
      )}

    </section>
  );
}


export default Home;