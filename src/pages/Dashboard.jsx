function Dashboard({
    applications,
    setCurrentPage
  }) {
    const totalCount =
      applications.length;
  
  
    const pendingCount =
      applications.filter(
        (application) =>
          application.status === "Beklemede"
      ).length;
  
  
    const reviewCount =
      applications.filter(
        (application) =>
          application.status === "İnceleniyor"
      ).length;
  
  
    const interviewCount =
      applications.filter(
        (application) =>
          application.status === "Mülakat"
      ).length;
  
  
    const approvedCount =
      applications.filter(
        (application) =>
          application.status === "Onaylandı"
      ).length;
  
  
    const rejectedCount =
      applications.filter(
        (application) =>
          application.status === "Reddedildi"
      ).length;
  
  
    function getPercentage(count) {
      if (totalCount === 0) {
        return 0;
      }
  
      return Math.round(
        (count / totalCount) * 100
      );
    }
  
  
    function formatDate(dateValue) {
      if (!dateValue) {
        return "";
      }
  
      const date =
        new Date(
          `${dateValue}T00:00:00`
        );
  
      return new Intl.DateTimeFormat(
        "tr-TR",
        {
          day: "2-digit",
          month: "short",
          year: "numeric"
        }
      ).format(date);
    }
  
  
    function getStatusClass(status) {
      const classes = {
        Beklemede: "status-pending",
        İnceleniyor: "status-review",
        Mülakat: "status-interview",
        Onaylandı: "status-approved",
        Reddedildi: "status-rejected"
      };
  
      return (
        classes[status] ||
        "status-pending"
      );
    }
  
  
    const recentApplications =
      [...applications]
        .sort(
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
        )
        .slice(0, 5);
  
  
    const distributionData = [
      {
        label: "Beklemede",
        count: pendingCount,
        className: "dashboard-bar-pending"
      },
      {
        label: "İnceleniyor",
        count: reviewCount,
        className: "dashboard-bar-review"
      },
      {
        label: "Mülakat",
        count: interviewCount,
        className: "dashboard-bar-interview"
      },
      {
        label: "Onaylandı",
        count: approvedCount,
        className: "dashboard-bar-approved"
      },
      {
        label: "Reddedildi",
        count: rejectedCount,
        className: "dashboard-bar-rejected"
      }
    ];
  
  
    return (
      <section className="dashboard-page">
  
        <div className="dashboard-container">
  
          <div className="dashboard-header">
  
            <div>
              <span className="section-label">
                GENEL BAKIŞ
              </span>
  
              <h1>
                Dashboard
              </h1>
  
              <p>
                Staj başvurularının genel
                durumunu buradan takip
                edebilirsin.
              </p>
            </div>
  
  
            <button
              type="button"
              className="dashboard-applications-button"
              onClick={() =>
                setCurrentPage(
                  "applications"
                )
              }
            >
              Başvuruları Gör
            </button>
  
          </div>
  
  
          <div className="dashboard-stats">
  
            <article className="dashboard-stat-card dashboard-stat-total">
  
              <div className="dashboard-stat-icon">
                📁
              </div>
  
              <div>
                <span>
                  Toplam Başvuru
                </span>
  
                <strong>
                  {totalCount}
                </strong>
  
                <small>
                  Tüm başvurular
                </small>
              </div>
  
            </article>
  
  
            <article className="dashboard-stat-card dashboard-stat-pending">
  
              <div className="dashboard-stat-icon">
                ⏳
              </div>
  
              <div>
                <span>
                  Bekleyen
                </span>
  
                <strong>
                  {pendingCount}
                </strong>
  
                <small>
                  Sonuç bekleniyor
                </small>
              </div>
  
            </article>
  
  
            <article className="dashboard-stat-card dashboard-stat-approved">
  
              <div className="dashboard-stat-icon">
                ✅
              </div>
  
              <div>
                <span>
                  Onaylanan
                </span>
  
                <strong>
                  {approvedCount}
                </strong>
  
                <small>
                  Olumlu sonuçlandı
                </small>
              </div>
  
            </article>
  
  
            <article className="dashboard-stat-card dashboard-stat-rejected">
  
              <div className="dashboard-stat-icon">
                ❌
              </div>
  
              <div>
                <span>
                  Reddedilen
                </span>
  
                <strong>
                  {rejectedCount}
                </strong>
  
                <small>
                  Olumsuz sonuçlandı
                </small>
              </div>
  
            </article>
  
          </div>
  
  
          <div className="dashboard-grid">
  
            <section className="dashboard-panel">
  
              <div className="dashboard-panel-header">
  
                <div>
                  <span className="section-label">
                    İSTATİSTİKLER
                  </span>
  
                  <h2>
                    Başvuru Dağılımı
                  </h2>
                </div>
  
                <span className="dashboard-total-badge">
                  {totalCount} başvuru
                </span>
  
              </div>
  
  
              <div className="dashboard-distribution">
  
                {distributionData.map(
                  (item) => {
  
                    const percentage =
                      getPercentage(
                        item.count
                      );
  
  
                    return (
                      <div
                        className="dashboard-distribution-item"
                        key={item.label}
                      >
  
                        <div className="dashboard-distribution-top">
  
                          <span>
                            {item.label}
                          </span>
  
                          <strong>
                            {item.count}
                            {" "}
                            <small>
                              ({percentage}%)
                            </small>
                          </strong>
  
                        </div>
  
  
                        <div className="dashboard-progress">
  
                          <div
                            className={
                              `dashboard-progress-fill ${item.className}`
                            }
                            style={{
                              width:
                                `${percentage}%`
                            }}
                          />
  
                        </div>
  
                      </div>
                    );
                  }
                )}
  
              </div>
  
            </section>
  
  
            <section className="dashboard-panel">
  
              <div className="dashboard-panel-header">
  
                <div>
                  <span className="section-label">
                    SON HAREKETLER
                  </span>
  
                  <h2>
                    Son Başvurular
                  </h2>
                </div>
  
              </div>
  
  
              {recentApplications.length >
              0 ? (
  
                <div className="recent-applications">
  
                  {recentApplications.map(
                    (application) => (
  
                      <div
                        className="recent-application"
                        key={
                          application.id
                        }
                      >
  
                        <div className="recent-application-main">
  
                          <strong>
                            {
                              application
                                .company
                            }
                          </strong>
  
                          <span>
                            {
                              application
                                .position
                            }
                          </span>
  
                          <small>
                            📅{" "}
                            {formatDate(
                              application
                                .applicationDate
                            )}
                          </small>
  
                        </div>
  
  
                        <span
                          className={
                            `status-badge ${getStatusClass(
                              application.status
                            )}`
                          }
                        >
                          {
                            application.status
                          }
                        </span>
  
                      </div>
  
                    )
                  )}
  
                </div>
  
              ) : (
  
                <div className="dashboard-empty">
  
                  <span>
                    📊
                  </span>
  
                  <h3>
                    Henüz veri yok
                  </h3>
  
                  <p>
                    Başvuru yaptığında
                    istatistiklerin burada
                    görünmeye başlayacak.
                  </p>
  
  
                  <button
                    type="button"
                    onClick={() =>
                      setCurrentPage(
                        "home"
                      )
                    }
                  >
                    İlanlara Git
                  </button>
  
                </div>
  
              )}
  
            </section>
  
          </div>
  
  
          {totalCount > 0 && (
            <section className="dashboard-info-box">
  
              <div className="dashboard-info-icon">
                💡
              </div>
  
              <div>
                <strong>
                  Başvurularını güncel tut
                </strong>
  
                <p>
                  Başvuru sonucunda değişiklik
                  olduğunda Başvurularım
                  sayfasından durumunu
                  güncelleyebilirsin.
                  Dashboard istatistikleri
                  otomatik olarak yenilenir.
                </p>
              </div>
  
            </section>
          )}
  
        </div>
  
      </section>
    );
  }
  
  
  export default Dashboard;