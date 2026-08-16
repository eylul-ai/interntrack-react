import { useState } from "react";

import internshipJobs
  from "../data/jobs";

import ApplicationForm
  from "../components/ApplicationForm";


function Applications({
  applications,
  setCurrentPage,
  updateApplication,
  updateApplicationStatus,
  deleteApplication
}) {
  const [editingApplication,
    setEditingApplication] =
    useState(null);


  const [successMessage,
    setSuccessMessage] =
    useState("");


  function formatDate(
    dateValue
  ) {
    const date =
      new Date(
        `${dateValue}T00:00:00`
      );


    return new Intl.DateTimeFormat(
      "tr-TR",
      {
        day: "2-digit",
        month: "long",
        year: "numeric"
      }
    ).format(date);
  }


  function getStatusData(
    status
  ) {
    const statusMap = {
      Beklemede: {
        className:
          "status-pending",

        cardClass:
          "application-pending",

        icon:
          "⏳"
      },

      İnceleniyor: {
        className:
          "status-review",

        cardClass:
          "application-review",

        icon:
          "🔎"
      },

      Mülakat: {
        className:
          "status-interview",

        cardClass:
          "application-interview",

        icon:
          "💬"
      },

      Onaylandı: {
        className:
          "status-approved",

        cardClass:
          "application-approved",

        icon:
          "✅"
      },

      Reddedildi: {
        className:
          "status-rejected",

        cardClass:
          "application-rejected",

        icon:
          "❌"
      }
    };


    return (
      statusMap[status] ||
      statusMap.Beklemede
    );
  }


  function handleDelete(
    application
  ) {
    const shouldDelete =
      window.confirm(
        `${application.company} şirketindeki ${application.position} başvurusu silinsin mi?`
      );


    if (!shouldDelete) {
      return;
    }


    deleteApplication(
      application.id
    );


    showSuccessMessage(
      "Başvuru başarıyla silindi."
    );
  }


  function handleEdit(
    application
  ) {
    setEditingApplication(
      application
    );
  }


  function handleEditSubmit(
    updatedApplication
  ) {
    updateApplication(
      updatedApplication
    );


    setEditingApplication(
      null
    );


    showSuccessMessage(
      "Başvuru başarıyla güncellendi."
    );
  }


  function showSuccessMessage(
    message
  ) {
    setSuccessMessage(
      message
    );


    setTimeout(
      () => {
        setSuccessMessage("");
      },
      3000
    );
  }


  function getEditingJob() {
    if (!editingApplication) {
      return null;
    }


    const job =
      internshipJobs.find(
        (item) =>
          item.id ===
          editingApplication.jobId
      );


    if (job) {
      return job;
    }


    return {
      id:
        editingApplication.jobId,

      company:
        editingApplication.company,

      position:
        editingApplication.position,

      city:
        editingApplication.city || "",

      workType:
        editingApplication.workType || ""
    };
  }


  const pendingCount =
    applications.filter(
      (application) =>
        application.status ===
          "Beklemede" ||
        application.status ===
          "İnceleniyor" ||
        application.status ===
          "Mülakat"
    ).length;


  const approvedCount =
    applications.filter(
      (application) =>
        application.status ===
        "Onaylandı"
    ).length;


  const rejectedCount =
    applications.filter(
      (application) =>
        application.status ===
        "Reddedildi"
    ).length;


  const sortedApplications =
    [...applications].sort(
      (
        firstApplication,
        secondApplication
      ) =>
        new Date(
          secondApplication
            .applicationDate
        ) -
        new Date(
          firstApplication
            .applicationDate
        )
    );


  const editingJob =
    getEditingJob();


  return (
    <section className="applications-page">

      {successMessage && (
        <div className="success-toast">
          ✅ {successMessage}
        </div>
      )}


      <div className="applications-container">

        <div className="applications-page-header">

          <div>

            <span className="section-label">
              BAŞVURU TAKİBİ
            </span>

            <h1>
              Başvurularım
            </h1>

            <p>
              Gönderdiğin staj
              başvurularını takip edebilir,
              düzenleyebilir ve
              durumlarını değiştirebilirsin.
            </p>

          </div>


          <button
            type="button"
            className="back-button"
            onClick={() =>
              setCurrentPage("home")
            }
          >
            İlanlara Dön
          </button>

        </div>


        <div className="application-summary">

          <article className="summary-card summary-total">

            <span className="summary-icon">
              📁
            </span>

            <div>

              <strong>
                {applications.length}
              </strong>

              <span>
                Toplam Başvuru
              </span>

            </div>

          </article>


          <article className="summary-card summary-pending">

            <span className="summary-icon">
              ⏳
            </span>

            <div>

              <strong>
                {pendingCount}
              </strong>

              <span>
                Bekleyen
              </span>

            </div>

          </article>


          <article className="summary-card summary-approved">

            <span className="summary-icon">
              ✅
            </span>

            <div>

              <strong>
                {approvedCount}
              </strong>

              <span>
                Onaylanan
              </span>

            </div>

          </article>


          <article className="summary-card summary-rejected">

            <span className="summary-icon">
              ❌
            </span>

            <div>

              <strong>
                {rejectedCount}
              </strong>

              <span>
                Reddedilen
              </span>

            </div>

          </article>

        </div>


        {applications.length > 0 ? (

          <div className="application-list">

            {sortedApplications.map(
              (application) => {

                const statusData =
                  getStatusData(
                    application.status
                  );


                return (
                  <article
                    key={
                      application.id
                    }
                    className={
                      `application-card ${statusData.cardClass}`
                    }
                  >

                    <div className="application-main">

                      <span className="company-name">
                        {application.company}
                      </span>


                      <h3>
                        {application.position}
                      </h3>


                      <div className="application-details">

                        <span
                          className={
                            `status-badge ${statusData.className}`
                          }
                        >
                          {statusData.icon}

                          {application.status}
                        </span>


                        <span className="application-date">
                          📅{" "}
                          {formatDate(
                            application
                              .applicationDate
                          )}
                        </span>


                        {application.cvSent && (
                          <span className="application-extra">
                            📎 CV gönderildi
                          </span>
                        )}


                        {application.coverLetterSent && (
                          <span className="application-extra">
                            ✉️ Ön yazı gönderildi
                          </span>
                        )}

                      </div>


                      <p className="application-note">
                        {
                          application.note ||
                          "Başvuruyla ilgili not bulunmuyor."
                        }
                      </p>

                    </div>


                    <div className="application-actions">

                      <div className="status-control">

                        <label
                          htmlFor={
                            `status-${application.id}`
                          }
                        >
                          Başvuru Durumu
                        </label>


                        <select
                          id={
                            `status-${application.id}`
                          }
                          value={
                            application.status
                          }
                          onChange={
                            (event) =>
                              updateApplicationStatus(
                                application.id,
                                event.target.value
                              )
                          }
                        >

                          <option value="Beklemede">
                            Beklemede
                          </option>

                          <option value="İnceleniyor">
                            İnceleniyor
                          </option>

                          <option value="Mülakat">
                            Mülakat
                          </option>

                          <option value="Onaylandı">
                            Onaylandı
                          </option>

                          <option value="Reddedildi">
                            Reddedildi
                          </option>

                        </select>

                      </div>


                      <div className="application-action-buttons">

                        <button
                          type="button"
                          className="edit-application-button"
                          onClick={() =>
                            handleEdit(
                              application
                            )
                          }
                        >
                          ✏️ Düzenle
                        </button>


                        <button
                          type="button"
                          className="delete-application-button"
                          onClick={() =>
                            handleDelete(
                              application
                            )
                          }
                        >
                          🗑️ Sil
                        </button>

                      </div>

                    </div>

                  </article>
                );
              }
            )}

          </div>

        ) : (

          <div className="empty-state">

            <span>
              📄
            </span>

            <h3>
              Henüz başvuru bulunmuyor
            </h3>

            <p>
              Staj ilanlarından birine
              başvurarak ilk kaydını
              oluşturabilirsin.
            </p>


            <button
              type="button"
              className="empty-state-button"
              onClick={() =>
                setCurrentPage("home")
              }
            >
              İlanları Gör
            </button>

          </div>

        )}

      </div>


      {editingApplication &&
        editingJob && (
          <ApplicationForm
            job={editingJob}
            initialApplication={
              editingApplication
            }
            onClose={() =>
              setEditingApplication(
                null
              )
            }
            onSubmit={
              handleEditSubmit
            }
          />
        )}

    </section>
  );
}


export default Applications;