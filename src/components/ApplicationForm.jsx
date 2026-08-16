import { useState } from "react";


function ApplicationForm({
  job,
  onClose,
  onSubmit,
  initialApplication = null,
  profile = {}
}) {
  const [formData, setFormData] =
    useState({
      fullName:
        initialApplication?.fullName ||
        profile.name ||
        "",

      email:
        initialApplication?.email ||
        profile.email ||
        "",

      phone:
        initialApplication?.phone ||
        profile.phone ||
        "",

      note:
        initialApplication?.note ||
        "",

      cvSent:
        initialApplication?.cvSent ||
        false,

      coverLetterSent:
        initialApplication
          ?.coverLetterSent ||
        false
    });


  function handleChange(event) {
    const {
      name,
      value,
      type,
      checked
    } = event.target;


    setFormData(
      (previousData) => ({
        ...previousData,

        [name]:
          type === "checkbox"
            ? checked
            : value
      })
    );
  }


  function handleSubmit(event) {
    event.preventDefault();


    const today =
      new Date()
        .toISOString()
        .split("T")[0];


    const application = {
      id:
        initialApplication?.id ||
        Date.now(),

      jobId:
        job.id,

      company:
        job.company,

      position:
        job.position,

      city:
        job.city,

      workType:
        job.workType,

      fullName:
        formData.fullName.trim(),

      email:
        formData.email.trim(),

      phone:
        formData.phone.trim(),

      note:
        formData.note.trim(),

      cvSent:
        formData.cvSent,

      coverLetterSent:
        formData.coverLetterSent,

      status:
        initialApplication?.status ||
        "Beklemede",

      applicationDate:
        initialApplication
          ?.applicationDate ||
        today
    };


    onSubmit(
      application
    );
  }


  return (
    <div className="modal-overlay">

      <div className="application-modal">

        <div className="modal-header">

          <div>

            <span className="section-label">
              {initialApplication
                ? "BAŞVURU DÜZENLEME"
                : "STAJ BAŞVURUSU"
              }
            </span>

            <h2>
              {job.position}
            </h2>

            <p>
              {job.company}
            </p>

          </div>


          <button
            type="button"
            className="close-button"
            onClick={onClose}
          >
            ×
          </button>

        </div>


        <form
          className="application-form"
          onSubmit={handleSubmit}
        >

          <div className="form-group">

            <label htmlFor="fullName">
              Ad Soyad *
            </label>

            <input
              id="fullName"
              name="fullName"
              type="text"
              value={formData.fullName}
              onChange={handleChange}
              placeholder="Adınızı ve soyadınızı girin"
              required
            />

          </div>


          <div className="form-group">

            <label htmlFor="email">
              E-posta *
            </label>

            <input
              id="email"
              name="email"
              type="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="ornek@mail.com"
              required
            />

          </div>


          <div className="form-group">

            <label htmlFor="phone">
              Telefon
            </label>

            <input
              id="phone"
              name="phone"
              type="tel"
              value={formData.phone}
              onChange={handleChange}
              placeholder="05xx xxx xx xx"
            />

          </div>


          <div className="form-group">

            <label htmlFor="note">
              Başvuru Notu
            </label>

            <textarea
              id="note"
              name="note"
              value={formData.note}
              onChange={handleChange}
              placeholder="Başvuruyla ilgili notunuzu yazabilirsiniz..."
              rows="4"
            />

          </div>


          <div className="application-checkboxes">

            <label className="checkbox-label">

              <input
                name="cvSent"
                type="checkbox"
                checked={formData.cvSent}
                onChange={handleChange}
              />

              <span>
                📎 CV gönderildi
              </span>

            </label>


            <label className="checkbox-label">

              <input
                name="coverLetterSent"
                type="checkbox"
                checked={
                  formData.coverLetterSent
                }
                onChange={handleChange}
              />

              <span>
                ✉️ Ön yazı gönderildi
              </span>

            </label>

          </div>


          <div className="form-buttons">

            <button
              type="button"
              className="cancel-button"
              onClick={onClose}
            >
              Vazgeç
            </button>


            <button
              type="submit"
              className="submit-button"
            >
              {initialApplication
                ? "Değişiklikleri Kaydet"
                : "Başvuruyu Kaydet"
              }
            </button>

          </div>

        </form>

      </div>

    </div>
  );
}


export default ApplicationForm;