import { useEffect, useState } from "react";

import Header from "./components/Header";
import Home from "./pages/Home";
import Applications from "./pages/Applications";
import Profile from "./pages/Profile";
import Dashboard from "./pages/Dashboard";

import "./App.css";


function App() {
  const [currentPage, setCurrentPage] =
    useState("home");


  const [applications, setApplications] =
    useState(() => {
      const savedApplications =
        localStorage.getItem(
          "internTrackApplications"
        );

      if (savedApplications) {
        try {
          return JSON.parse(
            savedApplications
          );
        } catch {
          return [];
        }
      }

      return [];
    });


  const [profile, setProfile] =
    useState(() => {
      const savedProfile =
        localStorage.getItem(
          "internTrackProfile"
        );

      if (savedProfile) {
        try {
          return JSON.parse(
            savedProfile
          );
        } catch {
          return {
            name: "",
            email: "",
            phone: "",
            university: "",
            department: "",
            github: ""
          };
        }
      }

      return {
        name: "",
        email: "",
        phone: "",
        university: "",
        department: "",
        github: ""
      };
    });


  useEffect(() => {
    localStorage.setItem(
      "internTrackApplications",
      JSON.stringify(applications)
    );
  }, [applications]);


  useEffect(() => {
    localStorage.setItem(
      "internTrackProfile",
      JSON.stringify(profile)
    );
  }, [profile]);


  function addApplication(
    newApplication
  ) {
    setApplications(
      (previousApplications) => [
        ...previousApplications,
        newApplication
      ]
    );
  }


  function updateApplication(
    updatedApplication
  ) {
    setApplications(
      (previousApplications) =>
        previousApplications.map(
          (application) =>
            application.id ===
            updatedApplication.id
              ? updatedApplication
              : application
        )
    );
  }


  function updateApplicationStatus(
    applicationId,
    newStatus
  ) {
    setApplications(
      (previousApplications) =>
        previousApplications.map(
          (application) => {
            if (
              application.id ===
              applicationId
            ) {
              return {
                ...application,
                status: newStatus
              };
            }

            return application;
          }
        )
    );
  }


  function deleteApplication(
    applicationId
  ) {
    setApplications(
      (previousApplications) =>
        previousApplications.filter(
          (application) =>
            application.id !==
            applicationId
        )
    );
  }


  function saveProfile(
    updatedProfile
  ) {
    setProfile(
      updatedProfile
    );
  }


  function resetProfile() {
    setProfile({
      name: "",
      email: "",
      phone: "",
      university: "",
      department: "",
      github: ""
    });
  }


  return (
    <>
      <Header
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
        applicationCount={
          applications.length
        }
      />


      <main>

        {currentPage === "home" && (
          <Home
            applications={applications}
            addApplication={addApplication}
            setCurrentPage={setCurrentPage}
            profile={profile}
          />
        )}


        {currentPage ===
          "applications" && (
          <Applications
            applications={applications}
            setCurrentPage={setCurrentPage}
            updateApplication={
              updateApplication
            }
            updateApplicationStatus={
              updateApplicationStatus
            }
            deleteApplication={
              deleteApplication
            }
          />
        )}


        {currentPage ===
          "dashboard" && (
          <Dashboard
            applications={applications}
            setCurrentPage={setCurrentPage}
          />
        )}


        {currentPage ===
          "profile" && (
          <Profile
            profile={profile}
            saveProfile={saveProfile}
            resetProfile={resetProfile}
            setCurrentPage={setCurrentPage}
          />
        )}

      </main>
    </>
  );
}


export default App;