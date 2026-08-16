import { useState } from "react";


function Profile({
  profile,
  saveProfile,
  resetProfile,
  setCurrentPage
}) {
  const [formData, setFormData] =
    useState({
      name:
        profile.name || "",

      email:
        profile.email || "",

      phone:
        profile.phone || "",

      university:
        profile.university || "",

      department:
        profile.department || "",

      github:
        profile.github || ""
    });


  const [successMessage,
    setSuccessMessage] =
    useState("");


  function handleChange(event) {
    const {
      name,
      value
    } = event.target;


    setFormData(
      (previousData) => ({
        ...previousData,
        [name]: value
      })
    );
  }


  function handleSubmit(event) {
    event.preventDefault();


    const updatedProfile = {
      name:
        formData.name.trim(),

      email:
        formData.email.trim(),

      phone:
        formData.phone.trim(),

      university:
        formData.university.trim(),

      department:
        formData.department.trim(),

      github:
        formData.github.trim()
    };


    saveProfile(
      updatedProfile
    );


    setSuccessMessage(
      "Profil bilgileriniz kaydedildi."
    );


    setTimeout(
      () => {
        setSuccessMessage("");
      },
      3000
    );
  }


  function handleReset() {
    const shouldReset =
      window.confirm(
        "Profil bilgilerinizi sıfırlamak istediğinize emin misiniz?"
      );


    if (!shouldReset) {
      return;
    }


    resetProfile();


    setFormData({
      name: "",
      email: "",
      phone: "",
      university: "",
      department: "",
      github: ""
    });


    setSuccessMessage(
      "Profil bilgileriniz sıfırlandı."
    );


    setTimeout(
      () => {
        setSuccessMessage("");
      },
      3000
    );
  }


  return (
    <section className="profile-page">

      {successMessage && (
        <div className="success-toast">
          ✅ {successMessage}
        </div>
      )}


      <div className="profile-container">

        <div className="profile-page-header">

          <div>

            <span className="section-label">
              KİŞİSEL BİLGİLER
            </span>

            <h1>
              Profil
            </h1>

            <p>
              Profil bilgilerinizi kaydedebilir
              ve başvuru formlarında otomatik
              kullanabilirsiniz.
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


        <div className="profile-layout">

          <aside className="profile-summary">

            <div className="profile-avatar">
              👤
            </div>


            <h2>
              {
                profile.name ||
                "Profiliniz"
              }
            </h2>


            <p className="profile-department">
              {
                profile.department ||
                "Bölüm belirtilmedi"
              }
            </p>


            <div className="profile-info-line">

              <span>
                📧
              </span>

              <span>
                {
                  profile.email ||
                  "E-posta belirtilmedi"
                }
              </span>

            </div>


            <div className="profile-info-line">

              <span>
                📱
              </span>

              <span>
                {
                  profile.phone ||
                  "Telefon belirtilmedi"
                }
              </span>

            </div>


            <div className="profile-info-line">

              <span>
                🏫
              </span>

              <span>
                {
                  profile.university ||
                  "Üniversite belirtilmedi"
                }
              </span>

            </div>


            <div className="profile-info-line">

              <span>
                💻
              </span>

              <span>
                {
                  profile.github ||
                  "GitHub belirtilmedi"
                }
              </span>

            </div>

          </aside>


          <form
            className="profile-form"
            onSubmit={handleSubmit}
          >

            <div className="form-group">

              <label htmlFor="profileName">
                Ad Soyad
              </label>

              <input
                id="profileName"
                name="name"
                type="text"
                value={formData.name}
                onChange={handleChange}
                placeholder="Adınızı ve soyadınızı girin"
              />

            </div>


            <div className="form-group">

              <label htmlFor="profileEmail">
                E-posta
              </label>

              <input
                id="profileEmail"
                name="email"
                type="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="ornek@mail.com"
              />

            </div>


            <div className="form-group">

              <label htmlFor="profilePhone">
                Telefon
              </label>

              <input
                id="profilePhone"
                name="phone"
                type="tel"
                value={formData.phone}
                onChange={handleChange}
                placeholder="05xx xxx xx xx"
              />

            </div>


            <div className="form-group">

              <label htmlFor="profileUniversity">
                Üniversite
              </label>

              <input
                id="profileUniversity"
                name="university"
                type="text"
                value={formData.university}
                onChange={handleChange}
                placeholder="Üniversitenizin adı"
              />

            </div>


            <div className="form-group">

              <label htmlFor="profileDepartment">
                Bölüm
              </label>

              <input
                id="profileDepartment"
                name="department"
                type="text"
                value={formData.department}
                onChange={handleChange}
                placeholder="Bölümünüz"
              />

            </div>


            <div className="form-group">

              <label htmlFor="profileGithub">
                GitHub Adresi
              </label>

              <input
                id="profileGithub"
                name="github"
                type="url"
                value={formData.github}
                onChange={handleChange}
                placeholder="https://github.com/kullanici"
              />

            </div>


            <div className="profile-form-actions">

              <button
                type="button"
                className="reset-profile-button"
                onClick={handleReset}
              >
                🗑️ Profili Sıfırla
              </button>


              <button
                type="submit"
                className="save-profile-button"
              >
                Profili Kaydet
              </button>

            </div>

          </form>

        </div>

      </div>

    </section>
  );
}


export default Profile;