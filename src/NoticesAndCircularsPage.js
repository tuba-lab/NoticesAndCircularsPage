import React, { useState, useEffect } from "react";

// The Header component, self-contained within this file.
const Header = () => {
  const [showDropdown, setShowDropdown] = useState(false);
  const dropdownItems = [
    { label: "Thrust Area", key: "thrust-area", href: "#" },
    {
      label: "On Going Research Projects",
      key: "ongoing-research-projects",
      href: "#",
    },
    {
      label: "Completed Research Projects",
      key: "completed-research-projects",
      href: "#",
    },
    { label: "Joint Project", key: "joint-project", href: "#" },
    {
      label: "Important Laboratories",
      key: "important-laboratories",
      href: "/laboratories",
    },
    {
      label: "Departmental Committees",
      key: "departmental-committees",
      href: "#",
    },
    {
      label: "Alumni Relations",
      key: "alumni-relations",
      href: "/alumni-relations",
    },
  ];

  // Hook to handle closing the dropdown when a user clicks outside of it
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (
        !e.target.closest(".dropdown-toggle") &&
        !e.target.closest(".dropdown-menu")
      ) {
        setShowDropdown(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <>
      <style>{`
        /* --- HEADER STYLES --- */
        .amu-header-horizontal {
          display: flex;
          justify-content: space-between;
          align-items: center;
          background: #ffffff;
          border-radius: 12px;
          border: 1px solid #e0e0e0;
          padding: 12px 20px;
          box-shadow: 0 2px 6px rgba(0, 0, 0, 0.05);
          flex-wrap: wrap; /* Allows items to wrap on smaller screens */
        }

        .amu-left {
          display: flex;
          align-items: center;
          gap: 10px;
        }

        .amu-left img {
          height: 45px;
          flex-shrink: 0; /* Prevents the logo from shrinking */
        }

        .amu-title {
          font-weight: bold;
          font-size: 1.2em;
          color: #004d40;
          white-space: nowrap; /* Prevents the title from wrapping prematurely */
        }

        .amu-nav {
          display: flex;
          gap: 16px;
          align-items: center;
          flex-wrap: wrap;
        }

        .amu-nav-link, .dropdown-toggle {
          text-decoration: none;
          color: #004d40;
          font-weight: 600;
          font-size: 0.95em;
          cursor: pointer;
          transition: color 0.2s ease-in-out;
          padding: 8px 0; /* Add padding for better touch targets */
        }

        .amu-nav-link:hover, .dropdown-toggle:hover {
          color: #00796b;
        }

        .dropdown-wrapper {
          position: relative;
        }

        .dropdown-menu {
          position: absolute;
          background: white;
          border: 1px solid #ccc;
          border-radius: 8px;
          box-shadow: 0 4px 10px rgba(0,0,0,0.1);
          padding: 10px;
          top: 100%;
          right: 0;
          z-index: 999;
          min-width: 250px;
          display: flex;
          flex-direction: column;
          gap: 5px;
        }

        .dropdown-menu-item {
          display: block;
          padding: 8px;
          color: #004d40;
          text-decoration: none;
          font-size: 14px;
          transition: background-color 0.2s ease-in-out;
        }

        .dropdown-menu-item:hover {
          background: #e0f2f1;
          border-radius: 4px;
        }

        /* Responsive adjustments for the header on tablets and mobile devices */
        @media (max-width: 768px) {
          .amu-header-horizontal {
            flex-direction: column;
            align-items: center;
            padding: 15px;
          }
          .amu-left {
            margin-bottom: 15px;
            flex-direction: column;
            text-align: center;
          }
          .amu-nav {
            flex-direction: column;
            align-items: stretch;
            gap: 10px;
            width: 100%;
          }
          .amu-nav-link, .dropdown-toggle {
            width: 100%;
            text-align: center;
            padding: 12px 0; /* Larger touch targets */
            border-bottom: 1px solid #eee; /* Visual separation for menu items */
          }
          .amu-nav-link:last-child {
            border-bottom: none;
          }
          .dropdown-wrapper {
            width: 100%;
          }
          .dropdown-menu {
            position: static; /* Stack dropdown items vertically */
            width: 100%;
            box-shadow: none;
            border: none;
            padding: 0;
            margin-top: 5px;
            background: #f8f8f8;
          }
          .dropdown-menu-item {
            padding-left: 15px;
            text-align: center;
          }
        }

        /* Further adjustments for very small mobile devices */
        @media (max-width: 480px) {
          .amu-title {
            font-size: 1em;
            text-align: center;
          }
          .amu-left img {
            height: 35px;
          }
        }
      `}</style>
      <header className="amu-header-horizontal">
        <div className="amu-left">
          <img
            src="https://amubuddy.com/wp-content/uploads/2023/06/amu-logo.jpg"
            alt="AMU Logo"
            className="amu-logo"
          />
          <span className="amu-title">Aligarh Muslim University</span>
        </div>
        <nav className="amu-nav">
          <a href="/" className="amu-nav-link">
            Home
          </a>
          <a href="/about" className="amu-nav-link">
            About
          </a>
          <a href="/programs" className="amu-nav-link">
            Programs
          </a>
          <a href="/faculty" className="amu-nav-link">
            Faculty
          </a>
          <a href="/contact" className="amu-nav-link">
            Contact
          </a>
          <div className="dropdown-wrapper">
            <span
              className="dropdown-toggle"
              onClick={() => setShowDropdown(!showDropdown)}
            >
              Links ▼
            </span>
            {showDropdown && (
              <div className="dropdown-menu">
                {dropdownItems.map((item) => (
                  <a
                    href={item.href}
                    key={item.key}
                    className="dropdown-menu-item"
                  >
                    {item.label}
                  </a>
                ))}
              </div>
            )}
          </div>
        </nav>
      </header>
      <div className="amu-underline"></div>
    </>
  );
};

// The Footer component, self-contained within this file.
const Footer = () => {
  return (
    <>
      <style>{`
        /* --- FOOTER STYLES --- */
        .amu-footer {
          background-color: #ffffff;
          color: #004d40;
          padding: 20px 0;
          margin-top: auto;
          border-top-left-radius: 12px;
          border-top-right-radius: 12px;
          border-top: 1px solid #e0e0e0;
          box-shadow: 0 2px 6px rgba(0, 0, 0, 0.05);
        }

        .footer-container {
          max-width: 1100px;
          margin: 0 auto;
          padding: 0 20px;
          display: flex;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: 20px;
          align-items: center; /* Vertically center items */
        }

        .footer-left {
          display: flex;
          align-items: center;
          gap: 15px;
        }

        .footer-logo {
          height: 50px;
        }

        .footer-text {
          font-size: 0.9em;
          line-height: 1.6;
          color: #004d40;
        }

        .footer-right {
          text-align: right;
          font-size: 0.85em;
          color: #004d40;
        }

        /* Responsive adjustments for the footer on tablets and mobile devices */
        @media (max-width: 768px) {
          .amu-footer {
            padding: 15px 0;
          }
          .footer-container {
            flex-direction: column;
            align-items: center;
            text-align: center;
            padding: 0 15px;
          }
          .footer-left {
            flex-direction: column;
            gap: 10px;
            margin-bottom: 10px;
          }
          .footer-logo {
            margin-bottom: 5px;
          }
        }
      `}</style>
      <footer className="amu-footer">
        <div className="footer-container">
          <div className="footer-left">
            <p className="footer-text">
              &copy; {new Date().getFullYear()} Aligarh Muslim University. All
              Rights Reserved.
            </p>
          </div>
          <div className="footer-right">
            <p>Designed and Developed by Department of Computer Science</p>
            <p>Contact: info@amu.ac.in</p>
          </div>
        </div>
      </footer>
    </>
  );
};

const Layout = ({ children }) => {
  return (
    <>
      <style>{`
        /* Global Styles (apply to the entire page body) */
        body {
          margin: 0;
          font-family: 'Segoe UI', sans-serif;
          background: #f7f8f6;
          min-height: 100vh;
          display: flex;
          flex-direction: column;
        }

        /* Main content area styling */
        .main-content-wrapper {
          flex-grow: 1;
          max-width: 1100px;
          margin: 20px auto;
          padding: 0 20px;
          width: 100%;
        }
        
        .amu-underline {
          height: 4px;
          background: #004d40;
          width: 100%;
          border-bottom-left-radius: 4px;
          border-bottom-right-radius: 4px;
          margin-bottom: 20px;
        }

        /* Responsive adjustment for main content */
        @media (max-width: 768px) {
            .main-content-wrapper {
                margin: 15px auto;
                padding: 0 15px;
            }
        }
      `}</style>
      <Header />
      <main className="main-content-wrapper">{children}</main>
      <Footer />
    </>
  );
};

// New component for the Notices & Circulars section
const NoticesAndCircularsPage = () => {
  // All the notices and circulars provided by the user.
  // The 'download' attribute on the <a> tag will trigger a download.
  const notices = [
    {
      id: 1,
      title:
        "Date Extended for Post Doctoral Fellowship Applications under Visveswaraya Ph.D. Scheme 2025-26",
      date: "08/08/2025",
      link: "#",
      isNew: true,
    },
    {
      id: 2,
      title:
        "Post Doctoral Fellowship applications under Visveswaraya Ph.D. Scheme",
      date: "28/07/2025",
      link: "#",
      isNew: true,
    },
    {
      id: 3,
      title:
        "Notification invites Application Forms for Ph.D. Admission under Visveswaraya Ph.D. Scheme 2025-26",
      date: "28/07/2025",
      link: "#",
      isNew: true,
    },
    {
      id: 4,
      title:
        "Result of Select Candidates of M.Sc. (CS & DF) Admission Test 2025-26",
      date: "23/06/2025",
      link: "#",
      isNew: false,
    },
    {
      id: 5,
      title: "Lab/Practical Examination of B.Sc. (CA) Old Course 2024-25",
      date: "23/05/2025",
      link: "#",
      isNew: false,
    },
    {
      id: 6,
      title:
        "AMUHACKS 4.0 Organized by the Department of Computer Science from 12-17 April 2025",
      date: "07/04/2025",
      link: "#",
      isNew: false,
    },
    {
      id: 7,
      title:
        "Notice regarding SWAYAM Courses are being offered in current semester",
      date: "24/01/2025",
      link: "#",
      isNew: false,
    },
    {
      id: 8,
      title: "Schedule of LSC for the post of Guest Teacher 2024-25",
      date: "08/10/2024",
      link: "#",
      isNew: false,
    },
    {
      id: 9,
      title:
        "Local Advertisement No. 04/2024-25 Dated: 24.09.2024 for the post of Guest Teacher",
      date: "24/09/2024",
      link: "#",
      isNew: false,
    },
    {
      id: 10,
      title:
        "3 Local Advertisement for the Post of Guest Teacher (under 'OH' category of PwD) 2024-25",
      date: "27/08/2024",
      link: "#",
      isNew: false,
    },
    {
      id: 11,
      title:
        "List of Eligible & Not Eligible Candidates for the Post of Assistant Professor (Contractual), Guest Teacher & Instructor Session 2024-25",
      date: "17/08/2024",
      link: "#",
      isNew: false,
    },
    {
      id: 12,
      title:
        "Time Schedule for Local Selection Commitee for the Post of Assistant Professor (Contractual), Guest Teacher & Instructor Session 2024-25",
      date: "17/08/2024",
      link: "#",
      isNew: false,
    },
    {
      id: 13,
      title:
        "2 Local Advertisement for the post of Guest Teachers (under 'OH' category of PwD) 2024-25",
      date: "17/08/2024",
      link: "#",
      isNew: false,
    },
    {
      id: 14,
      title:
        "Newly admitted batches of MCA/M.Sc. & B.Sc. I Semester 2024-25 shall starts w.e.f. 06.08.2024",
      date: "03/08/2024",
      link: "#",
      isNew: false,
    },
    {
      id: 15,
      title: "Advertisement for the Post of Instructors 2024-25",
      date: "26/07/2024",
      link: "#",
      isNew: false,
    },
    {
      id: 16,
      title:
        "Local Advertisement for the post of Guest Teachers (Computer Science) 2024-25",
      date: "26/07/2024",
      link: "#",
      isNew: false,
    },
    {
      id: 17,
      title:
        "Anti-Ragging Week organized by the Department of Computer Science, AMU, Aligarh from 12-18 Sep, 2023",
      date: "23/09/2023",
      link: "#",
      isNew: false,
    },
    {
      id: 18,
      title:
        "Induction Programme for newly admitted PG Students (Session 2023-2024) of the Department of Computer Science, AMU, Aligarh from 8-10 Sep, 2023",
      date: "23/09/2023",
      link: "#",
      isNew: false,
    },
    {
      id: 19,
      title:
        "Induction Programme for newly admitted UG Students (Session 2023-2024) of the Department of Computer Science, AMU, Aligarh from 11-13 Sep, 2023",
      date: "23/09/2023",
      link: "#",
      isNew: false,
    },
    {
      id: 20,
      title:
        "List of under Nomination Category for Admission to M.Sc. (Cyber Security & Digital Forensics) 2022-23",
      date: "01/09/2022",
      link: "#",
      isNew: false,
    },
    {
      id: 21,
      title:
        "CORRIGENDUM-II Local Advertisement No. 01/2022-23 dated: 18.08.2022 for the post of Guest Teacher (Computer Science)",
      date: "23/08/2022",
      link: "#",
      isNew: false,
    },
    {
      id: 22,
      title:
        "Local Advertisement No. 01/22-23 dated 18.08.2022 for the Post of Guest Teachers (Computer Science)",
      date: "18/08/2022",
      link: "#",
      isNew: false,
    },
    {
      id: 23,
      title: "Screening Committee for the post of Instructor",
      date: "18/08/2022",
      link: "#",
      isNew: false,
    },
    {
      id: 24,
      title:
        "Answer Key of PG Diploma in Computer Programming (PGDCP) Admission Test 2022-23",
      date: "08/08/2022",
      link: "#",
      isNew: false,
    },
    {
      id: 25,
      title:
        "Answer Key of M.Sc. (Cyber Security & Digital Forensics) Admission Test 2022-23",
      date: "22/07/2022",
      link: "#",
      isNew: false,
    },
    {
      id: 26,
      title: "Number of Post Graduate & Ph.D. Students for the session 2021-22",
      date: "16/03/2022",
      link: "#",
      isNew: false,
    },
    {
      id: 27,
      title:
        "Notice related to the key for Admission Test of M.Sc. (Cyber Security & Digital Forensics) 2021-22",
      date: "07/10/2021",
      link: "#",
      isNew: false,
    },
    {
      id: 28,
      title:
        "Answer Key for M.Sc. (Cyber Security & Digital Forensics) Admission Test 2021-22",
      date: "07/10/2021",
      link: "#",
      isNew: false,
    },
    {
      id: 29,
      title: "Answer Key for P.G.D.C.P. Admission Test 2021-22",
      date: "20/09/2021",
      link: "#",
      isNew: false,
    },
    {
      id: 30,
      title: "Screening Committee on the post of Instructor",
      date: "09/09/2021",
      link: "#",
      isNew: false,
    },
    {
      id: 31,
      title: "Local Advertisement for the post of Guest Teacher",
      date: "08/09/2021",
      link: "#",
      isNew: false,
    },
    {
      id: 32,
      title:
        "List of Candidates Provisionally offered Chance Memos for Admission to PGDCP 2020-21",
      date: "12/01/2021",
      link: "#",
      isNew: false,
    },
    {
      id: 33,
      title:
        "List of Candidates Provisionally called for Counselling under Special Category for Admission to PGDCP 2020-21",
      date: "12/01/2021",
      link: "#",
      isNew: false,
    },
    {
      id: 34,
      title:
        "List of Candidates Provisionally Selected for PGDCP Admission 2020-21",
      date: "12/01/2021",
      link: "#",
      isNew: false,
    },
    {
      id: 35,
      title: "CAREER COUNSELING COMMITTEE",
      date: "22/12/2020",
      link: "#",
      isNew: false,
    },
    {
      id: 36,
      title: "Alumni Relation Committee",
      date: "22/12/2020",
      link: "#",
      isNew: false,
    },
    {
      id: 37,
      title:
        "The Presentation-Cum-Interview for admission to Ph.D. Programme 2019-20, to be held on 22.12.2020 from 08:30 am now commence from 02:00 pm onwards",
      date: "19/12/2020",
      link: "#",
      isNew: false,
    },
    {
      id: 38,
      title: "Answer Key of P.G.D.C.P. Admission Test 2020-2021",
      date: "07/12/2020",
      link: "#",
      isNew: false,
    },
    {
      id: 39,
      title:
        "Guidelines to enhance the quality of Ph.D. work in Computer Science (Effective from session 2019-2020)",
      date: "21/09/2020",
      link: "#",
      isNew: false,
    },
    {
      id: 40,
      title: "Department YouTube Channel Committee",
      date: "21/09/2020",
      link: "#",
      isNew: false,
    },
    {
      id: 41,
      title:
        "Department New Academic Programs Planning and Implementation Committee",
      date: "21/09/2020",
      link: "#",
      isNew: false,
    },
    {
      id: 42,
      title: "Department Innovation Committee",
      date: "21/09/2020",
      link: "#",
      isNew: false,
    },
    {
      id: 43,
      title: "Department Research Project Planning and Submission Committee",
      date: "21/09/2020",
      link: "#",
      isNew: false,
    },
    {
      id: 44,
      title: "Time Table of MCA-I, III & V Semester for the session 2020-21",
      date: "05/08/2020",
      link: "#",
      isNew: false,
    },
    {
      id: 45,
      title: "Time Table of BCA-I, III & V Semester for the session 2020-21",
      date: "05/08/2020",
      link: "#",
      isNew: false,
    },
    {
      id: 46,
      title: "Students Grievance Redressal Committee",
      date: "09/07/2020",
      link: "#",
      isNew: false,
    },
    {
      id: 47,
      title: "Department Discipline Committee",
      date: "09/07/2020",
      link: "#",
      isNew: false,
    },
    {
      id: 48,
      title: "Right to Information (R.T.I.) Committee",
      date: "09/07/2020",
      link: "#",
      isNew: false,
    },
    {
      id: 49,
      title: "Department Training & Placement Cell",
      date: "01/07/2020",
      link: "#",
      isNew: false,
    },
    {
      id: 50,
      title:
        "An Appeal to the Alumni of the Department from Chairperson, Department of Computer Science, AMU",
      date: "01/07/2020",
      link: "#",
      isNew: false,
    },
    {
      id: 51,
      title: "Syllabus Review Committee",
      date: "29/06/2020",
      link: "#",
      isNew: false,
    },
    {
      id: 52,
      title: "Lab Manuals Up-gradation Committee",
      date: "29/06/2020",
      link: "#",
      isNew: false,
    },
    {
      id: 53,
      title: "Departmental Purchase Advisory Committee",
      date: "29/06/2020",
      link: "#",
      isNew: false,
    },
    {
      id: 54,
      title: "Online Teaching & Examination Facilitation Committee",
      date: "29/06/2020",
      link: "#",
      isNew: false,
    },
    {
      id: 55,
      title: "Training & Placement Cell",
      date: "07/05/2020",
      link: "#",
      isNew: false,
    },
    {
      id: 56,
      title: "Minutes Meetings of the Board of Studies 2015 & 2017",
      date: "06/03/2020",
      link: "#",
      isNew: false,
    },
    {
      id: 57,
      title:
        "Minutes Meeting of the Board of Studies 2015 related to CBCS System",
      date: "06/03/2020",
      link: "#",
      isNew: false,
    },
    {
      id: 58,
      title:
        "Project/Internship Certificate for B.Sc. (Hons.) Computer Application-2018",
      date: "06/03/2020",
      link: "#",
      isNew: false,
    },
    {
      id: 59,
      title: "Project/Internship Certificate for MCA-2018",
      date: "06/03/2020",
      link: "#",
      isNew: false,
    },
    {
      id: 60,
      title: "LIST",
      date: "06/03/2020",
      link: "#",
      isNew: false,
    },
    {
      id: 61,
      title:
        "Admission List of Chance Memo Candidates for PGDCP Course Session 2016-17",
      date: "15/07/2016",
      link: "#",
      isNew: false,
    },
    {
      id: 62,
      title: "Answer Key of PGDCP Course Admission Test for Session 2016-2017",
      date: "24/06/2016",
      link: "#",
      isNew: false,
    },
    {
      id: 63,
      title: "Revised Date of Admission Test PGDCP 2016-2017",
      date: "25/05/2016",
      link: "#",
      isNew: false,
    },
    {
      id: 64,
      title: "List of Ph.D. Admission Test 2015-16",
      date: "18/08/2015",
      link: "#",
      isNew: false,
    },
    {
      id: 65,
      title: "Answer Keys for Ph.D. Admission Test 2015-2016",
      date: "10/08/2015",
      link: "#",
      isNew: false,
    },
    {
      id: 66,
      title:
        "Selected List of Candidates for PGDCP Entrance Test session 2015-16",
      date: "15/07/2015",
      link: "#",
      isNew: false,
    },
    {
      id: 67,
      title:
        "Chance Memo List of Candidates for PGDCP Entrance Test session 2015-16",
      date: "15/07/2015",
      link: "#",
      isNew: false,
    },
    {
      id: 68,
      title: "Final Result of Ph.D. Admission Test 2014-2015",
      date: "20/11/2014",
      link: "#",
      isNew: false,
    },
    {
      id: 69,
      title: "M.PHIL/PH.D. ADMISSION TEST RESULT 2014-15",
      date: "25/10/2014",
      link: "#",
      isNew: false,
    },
    {
      id: 70,
      title: "5 MCA Students selected in a leading IT MNC, ARICENT",
      date: "20/03/2014",
      link: "#",
      isNew: false,
    },
    {
      id: 71,
      title: "Winter Vacation in the University from 03.01.2014 to 12.01.2014",
      date: "23/11/2013",
      link: "#",
      isNew: false,
    },
    {
      id: 72,
      title:
        "AMCAT Employability/ Project test for MCA (Final Year) Students from 30.09.2013",
      date: "26/09/2013",
      link: "#",
      isNew: false,
    },
    {
      id: 73,
      title: "T.C.S. is visiting the campus from 25th to 27th Sept, 2013",
      date: "23/09/2013",
      link: "#",
      isNew: false,
    },
    {
      id: 74,
      title: "BCA Final Year Supervisor List Session 2013-2014",
      date: "20/09/2013",
      link: "#",
      isNew: false,
    },
    {
      id: 75,
      title: "MCA VI Sem. Supervisor List Session 2013-2014",
      date: "20/09/2013",
      link: "#",
      isNew: false,
    },
    {
      id: 76,
      title: "Time Table BCA Ist Sem. IInd Year & Final Year Session 2013-2014",
      date: "18/09/2013",
      link: "#",
      isNew: false,
    },
    {
      id: 77,
      title: "Time Table MCA Vth Semester Session 2013-2014",
      date: "18/09/2013",
      link: "#",
      isNew: false,
    },
    {
      id: 78,
      title: "Time Table MCA IIIrd Semester Session 2013-2014",
      date: "18/09/2013",
      link: "#",
      isNew: false,
    },
    {
      id: 79,
      title: "Time Table BCA IInd Year Session 2013-2014",
      date: "18/09/2013",
      link: "#",
      isNew: false,
    },
    {
      id: 80,
      title: "Time Table PGEDP Course Session 2013-2014",
      date: "18/09/2013",
      link: "#",
      isNew: false,
    },
    {
      id: 81,
      title: "Time Table BCA Final Year Session 2013-2014",
      date: "18/09/2013",
      link: "#",
      isNew: false,
    },
    {
      id: 82,
      title: "Time Table PGDCP Course Session 2013-2014",
      date: "18/09/2013",
      link: "#",
      isNew: false,
    },
    {
      id: 83,
      title: "Time Table MCA Ist Semester Session 2013-2014",
      date: "18/09/2013",
      link: "#",
      isNew: false,
    },
    {
      id: 84,
      title:
        "MCA Ist sem. IIIrd Sem. and Vth Sem. Time Table Session 2013-2014",
      date: "18/09/2013",
      link: "#",
      isNew: false,
    },
    {
      id: 85,
      title: "Time Table BCA Ist Semester Session 2013-2014",
      date: "18/09/2013",
      link: "#",
      isNew: false,
    },
    {
      id: 86,
      title: "General Time Table PGDCP & PGEDP Courses Session 2013-2014",
      date: "18/09/2013",
      link: "#",
      isNew: false,
    },
    {
      id: 87,
      title: "Re-admission (Admission Section)",
      date: "12/09/2013",
      link: "#",
      isNew: false,
    },
    {
      id: 88,
      title: "extended the closing date of admission B.A/ B.Sc./ B.Com",
      date: "12/09/2013",
      link: "#",
      isNew: false,
    },
    {
      id: 89,
      title: "minutes of the meeting of Dean's of faculties",
      date: "12/09/2013",
      link: "#",
      isNew: false,
    },
    {
      id: 90,
      title: "Prof.K .A.N izami centre for quranic studies",
      date: "06/06/2013",
      link: "#",
      isNew: false,
    },
    {
      id: 91,
      title: "Finance & Accounts Department",
      date: "06/06/2013",
      link: "#",
      isNew: false,
    },
    {
      id: 92,
      title: "Vice Chancellor as approved the re-introduction of (ADEE) Course",
      date: "06/06/2013",
      link: "#",
      isNew: false,
    },
    {
      id: 93,
      title:
        "Only one teacher whould be allowed to attend conference/seminar from project fund",
      date: "06/06/2013",
      link: "#",
      isNew: false,
    },
    {
      id: 94,
      title: "Minutes of the meeting of the Deans of the faculties & members",
      date: "06/06/2013",
      link: "#",
      isNew: false,
    },
    {
      id: 95,
      title: "BCA Ist, IInd & IIIrd Year Time Table For Session 2012-2013",
      date: "05/06/2013",
      link: "#",
      isNew: false,
    },
    {
      id: 96,
      title: "MCA II & IV Semester Time Table session 2012-2013",
      date: "05/06/2013",
      link: "#",
      isNew: false,
    },
    {
      id: 97,
      title: "PGEDP & PGDCP Courses Time Table for Session 2012-2013",
      date: "05/06/2013",
      link: "#",
      isNew: false,
    },
    {
      id: 98,
      title: "Teachers Performa for NAAC",
      date: "21/05/2013",
      link: "#",
      isNew: false,
    },
    {
      id: 99,
      title: "office of the Registrar (Council Section)",
      date: "26/03/2013",
      link: "#",
      isNew: false,
    },
    {
      id: 100,
      title: "Notice",
      date: "23/01/2013",
      link: "#",
      isNew: false,
    },
    {
      id: 101,
      title: "Visits by Faculty Member: India & Abroad",
      date: "18/01/2013",
      link: "#",
      isNew: false,
    },
    {
      id: 102,
      title: "HAS",
      date: "16/01/2013",
      link: "#",
      isNew: false,
    },
    {
      id: 103,
      title: "Residential Coaching Academy",
      date: "16/01/2013",
      link: "#",
      isNew: false,
    },
    {
      id: 104,
      title: "Date of Interview for the post of Guest Teacher 2023-24",
      date: "17/09/2023",
      link: "#",
      isNew: false,
    },
    {
      id: 105,
      title:
        "Local Advertisement No. 05/2023-24 Dated: 09.09.2023 for the post of Guest Teacher 2023-24",
      date: "09/09/2023",
      link: "#",
      isNew: false,
    },
    {
      id: 106,
      title:
        "Schedule of Screening Committee for the post of Instructors 2023-24",
      date: "24/08/2023",
      link: "#",
      isNew: false,
    },
    {
      id: 107,
      title:
        "Corrigendum Screening Committee for the Post of Instructor for the Academic Session 2023-24",
      date: "19/08/2023",
      link: "#",
      isNew: false,
    },
    {
      id: 108,
      title:
        "Local Advertisement for the post of Guest Teachers (Computer Science) 2023-24",
      date: "17/08/2023",
      link: "#",
      isNew: false,
    },
    {
      id: 109,
      title:
        "Local Advertisement for the Post of Guest Teacher under 'OH' category of PwD 2023-24",
      date: "16/08/2023",
      link: "#",
      isNew: false,
    },
    {
      id: 110,
      title:
        "Screening Committee for the Post of Instructor for the session 2023-24",
      date: "09/08/2023",
      link: "#",
      isNew: false,
    },
    {
      id: 111,
      title:
        "Local Advertisement of Guest Teacher under 'OH' category of PwD 2023-24",
      date: "02/08/2023",
      link: "#",
      isNew: false,
    },
    {
      id: 112,
      title: "Circular Attendance of students",
      date: "24/07/2023",
      link: "#",
      isNew: false,
    },
    {
      id: 113,
      title:
        "Interview schedule of Assistant Professor Contractual & Guest Teachers 2023-24",
      date: "22/07/2023",
      link: "#",
      isNew: false,
    },
    {
      id: 114,
      title:
        "Local Advertisement for the post of Guest Teachers (Computer Science) 2023-24",
      date: "17/07/2023",
      link: "#",
      isNew: false,
    },
    {
      id: 115,
      title: "Press Release of Inaugration Ceremony",
      date: "10/05/2023",
      link: "#",
      isNew: false,
    },
    {
      id: 116,
      title: "Interaction Session on 11.01.2023",
      date: "13/01/2023",
      link: "#",
      isNew: false,
    },
    {
      id: 117,
      title: "1.3.2. Syllabus Open Elective for MCA & BCA",
      date: "12/11/2022",
      link: "#",
      isNew: false,
    },
    {
      id: 118,
      title:
        "Selected List under PH Category for Admission to M.Sc. (Cyber Security & Digital Forensics) 2022-23",
      date: "11/11/2022",
      link: "#",
      isNew: false,
    },
    {
      id: 119,
      title: "List of Under Special Category for PGDCP Admission Test-2022-23",
      date: "28/09/2022",
      link: "#",
      isNew: false,
    },
    {
      id: 120,
      title: "List of Chance Memo Candidates for PGDCP Admission Test-2022-23",
      date: "28/09/2022",
      link: "#",
      isNew: false,
    },
    {
      id: 121,
      title: "List of Selected Candidates for PGDCP Admission Test-2022-23",
      date: "28/09/2022",
      link: "#",
      isNew: false,
    },
    {
      id: 122,
      title: "Corrigendum for the Post of Instructor",
      date: "05/09/2022",
      link: "#",
      isNew: false,
    },
    {
      id: 123,
      title:
        "List of Selected Candidates of M.Sc. (Cyber Security & Digital Forensics) Admission Test 2022-23",
      date: "01/09/2022",
      link: "#",
      isNew: false,
    },
    {
      id: 124,
      title:
        "List of Chance Memo Candidates of M.Sc. (Cyber Security & Digital Forensics) Admission Test 2022-22",
      date: "01/09/2022",
      link: "#",
      isNew: false,
    },
  ];

  const NewBadge = () => (
    <span className="ml-2 px-2 py-1 text-xs font-bold text-white bg-red-500 rounded-full">
      NEW
    </span>
  );

  return (
    <Layout>
      <style>{`
        /* --- NOTICES PAGE STYLES --- */
        .notices-container {
          padding: 20px;
          background-color: #ffffff;
          border-radius: 12px;
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
          display: flex;
          flex-direction: column;
          gap: 20px;
        }
        .page-title {
          font-size: 2.2rem;
          font-weight: bold;
          color: #004d40;
          text-align: center;
          margin-bottom: 1.5rem;
        }
        .notices-list {
          display: flex;
          flex-direction: column;
          gap: 15px;
          padding: 0;
          margin: 0;
          list-style: none;
        }
        .notice-item {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 15px;
          background-color: #f0f8ff;
          border-radius: 8px;
          border: 1px solid #e0e0e0;
          box-shadow: 0 2px 6px rgba(0, 0, 0, 0.05);
          transition: transform 0.2s ease-in-out, box-shadow 0.2s ease-in-out;
        }
        .notice-item:hover {
          transform: translateY(-3px);
          box-shadow: 0 4px 10px rgba(0, 0, 0, 0.1);
        }
        .notice-content {
          display: flex;
          flex-direction: column;
          flex-grow: 1;
        }
        .notice-title {
          font-size: 1.1rem;
          font-weight: 600;
          color: #004d40;
          margin: 0;
        }
        .notice-date {
          font-size: 0.9rem;
          font-weight: 400;
          color: #00796b;
          font-style: italic;
          margin-top: 5px;
        }
        .download-button {
          background-color: #004d40;
          color: white;
          padding: 10px 15px;
          border-radius: 6px;
          text-decoration: none;
          font-weight: 600;
          margin-left: 20px;
          white-space: nowrap;
          transition: background-color 0.2s ease-in-out;
        }
        .download-button:hover {
          background-color: #00695c;
        }
        
        /* Responsive adjustments for notices list */
        @media (max-width: 600px) {
            .page-title {
                font-size: 1.8rem;
            }
            .notice-item {
                flex-direction: column;
                align-items: flex-start;
            }
            .download-button {
                margin-top: 10px;
                margin-left: 0;
                width: 100%;
                text-align: center;
            }
        }
      `}</style>
      <div className="notices-container">
        <h1 className="page-title">Notices & Circulars</h1>
        <ul className="notices-list">
          {notices.map((notice) => (
            <li key={notice.id} className="notice-item">
              <div className="notice-content">
                <h2 className="notice-title">
                  {notice.title}
                  {notice.isNew && <NewBadge />}
                </h2>
                <p className="notice-date">Posted Date: {notice.date}</p>
              </div>

              <a href={notice.link} download className="download-button">
                Download
              </a>
            </li>
          ))}
        </ul>
      </div>
    </Layout>
  );
};

const App = () => {
  return <NoticesAndCircularsPage />;
};

export default App;
