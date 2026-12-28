import { useState, useEffect } from 'react'
import './App.css'
const API_URL = "https://placement-preparation-tracker-zhu1.onrender.com";

function App() {
  const [companyName, setCompanyName] = useState('')
  const [roleName, setRoleName] = useState('')
  const [savedApplications, setSavedApplications] = useState([]);
  // DSA Tracker states
  const [problemName, setProblemName] = useState('')
  const [platform, setPlatform] = useState('LeetCode')
  const [topic, setTopic] = useState('Arrays')
  const [difficulty, setDifficulty] = useState('Easy')
  const [dsaProblems, setDsaProblems] = useState([])
  // Learning Tracker states
  const [subject, setSubject] = useState("DBMS");
  const [topicName, setTopicName] = useState("");
  const [learningTopics, setLearningTopics] = useState([]);
  // Load applications from backend when website opens
  useEffect(() => {
    const fetchApplications = async () => {
      try {
        const response = await fetch(`${API_URL}/applications`);

        if (!response.ok) {
          throw new Error("Failed to fetch applications");
        }

        const data = await response.json();
        setSavedApplications(
          data.map((app) => ({
            ...app,
            status:
              app.status.charAt(0).toUpperCase() +
              app.status.slice(1).toLowerCase(),
          }))
        );

      } catch (error) {
        console.error("Error loading applications:", error);
      }
    };

    fetchApplications();
  }, []);
  // Load DSA problems from backend
  useEffect(() => {
    const fetchDSAProblems = async () => {
      try {
        const response = await fetch(`${API_URL}/dsa-problems`);

        if (!response.ok) {
          throw new Error("Failed to fetch DSA problems");
        }

        const data = await response.json();
        setDsaProblems(data);

      } catch (error) {
        console.error("Error loading DSA problems:", error);
      }
    };

    fetchDSAProblems();
  }, []);

  // Load learning topics from backend
  useEffect(() => {
    const fetchLearningTopics = async () => {
      try {
        const response = await fetch(`${API_URL}/learning-topics`);

        if (!response.ok) {
          throw new Error("Failed to fetch learning topics");
        }

        const data = await response.json();
        setLearningTopics(data);
      } catch (error) {
        console.error("Error loading learning topics:", error);
      }
    };

    fetchLearningTopics();
  }, []);

  const saveApplication = async () => {
    if (!companyName.trim() || !roleName.trim()) {
      alert("Please enter both company and role");
      return;
    }

    try {
      const response = await fetch(`${API_URL}/applications`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          company: companyName,
          role: roleName,
          status: "Applied",
        }),
      });

      if (!response.ok) {
        throw new Error("Failed to save application");
      }

      const newApplication = await response.json();

      setSavedApplications((previous) => [
        ...previous,
        newApplication,
      ]);

      setCompanyName("");
      setRoleName("");

    } catch (error) {
      console.error("Error saving application:", error);
      alert("Could not save application. Please try again.");
    }
  };

  const addDSAProblem = async () => {
    if (!problemName.trim()) {
      alert("Please enter a problem name");
      return;
    }

    try {
      const response = await fetch(`${API_URL}/dsa-problems`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          problem_name: problemName,
          platform: platform,
          topic: topic,
          difficulty: difficulty,
          status: "Pending",
        }),
      });

      if (!response.ok) {
        throw new Error("Failed to add DSA problem");
      }

      const newProblem = await response.json();

      setDsaProblems((previous) => [
        ...previous,
        newProblem,
      ]);

      setProblemName("");
      setPlatform("LeetCode");
      setTopic("Arrays");
      setDifficulty("Easy");

    } catch (error) {
      console.error("Error adding DSA problem:", error);
      alert("Could not add DSA problem. Please try again.");
    }
  };

  const updateDSAStatus = async (problemId, newStatus) => {
    try {
      const response = await fetch(
        `${API_URL}/dsa-problems/${problemId}?status=${encodeURIComponent(newStatus)}`,
        { method: "PUT" }
      );

      if (!response.ok) {
        throw new Error("Failed to update DSA status");
      }

      setDsaProblems((previous) =>
        previous.map((problem) =>
          problem.id === problemId
            ? { ...problem, status: newStatus }
            : problem
        )
      );
    } catch (error) {
      console.error("Error updating DSA status:", error);
      alert("Could not update DSA status.");
    }
  };

  const deleteDSAProblem = async (problemId) => {
    try {
      const response = await fetch(
        `${API_URL}/dsa-problems/${problemId}`,
        { method: "DELETE" }
      );

      if (!response.ok) {
        throw new Error("Failed to delete DSA problem");
      }

      setDsaProblems((previous) =>
        previous.filter((problem) => problem.id !== problemId)
      );
    } catch (error) {
      console.error("Error deleting DSA problem:", error);
      alert("Could not delete DSA problem.");
    }
  };
  const addLearningTopic = async () => {
    if (!topicName.trim()) {
      alert("Please enter a topic name");
      return;
    }

    try {
      const response = await fetch(`${API_URL}/learning-topics`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          subject,
          topic_name: topicName,
          status: "Not Started",
        }),
      });

      if (!response.ok) {
        throw new Error("Failed to add topic");
      }

      const newTopic = await response.json();

      setLearningTopics((previous) => [...previous, newTopic]);
      setTopicName("");
    } catch (error) {
      console.error("Error adding topic:", error);
      alert("Could not add topic.");
    }
  };

  const updateLearningStatus = async (topicId, newStatus) => {
    try {
      const response = await fetch(
        `${API_URL}/learning-topics/${topicId}?status=${encodeURIComponent(newStatus)}`,
        { method: "PUT" }
      );

      if (!response.ok) {
        throw new Error("Failed to update topic");
      }

      setLearningTopics((previous) =>
        previous.map((topic) =>
          topic.id === topicId
            ? { ...topic, status: newStatus }
            : topic
        )
      );
    } catch (error) {
      console.error("Error updating topic:", error);
      alert("Could not update topic status.");
    }
  };

  const deleteLearningTopic = async (topicId) => {
    try {
      const response = await fetch(
        `${API_URL}/learning-topics/${topicId}`,
        { method: "DELETE" }
      );

      if (!response.ok) {
        throw new Error("Failed to delete topic");
      }

      setLearningTopics((previous) =>
        previous.filter((topic) => topic.id !== topicId)
      );
    } catch (error) {
      console.error("Error deleting topic:", error);
      alert("Could not delete topic.");
    }
  };

  const updateStatus = async (applicationId, newStatus) => {
    try {
      const response = await fetch(
        `${API_URL}/applications/${applicationId}?status=${encodeURIComponent(newStatus)}`,
        {
          method: "PUT",
        }
      );

      if (!response.ok) {
        throw new Error("Failed to update status");
      }

      setSavedApplications((previous) =>
        previous.map((app) =>
          app.id === applicationId
            ? { ...app, status: newStatus }
            : app
        )
      );

    } catch (error) {
      console.error("Error updating status:", error);
      alert("Could not update application status.");
    }
  };
  const deleteApplication = async (applicationId) => {
    try {
      const response = await fetch(
        `${API_URL}/applications/${applicationId}`,
        {
          method: "DELETE",
        }
      );

      if (!response.ok) {
        throw new Error("Failed to delete application");
      }

      setSavedApplications((previous) =>
        previous.filter((app) => app.id !== applicationId)
      );

    } catch (error) {
      console.error("Error deleting application:", error);
      alert("Could not delete application.");
    }
  };

  const interviewCount = savedApplications.filter(
    app => app.status === 'Interview'
  ).length

  // Calculate DSA progress
  const solvedCount = dsaProblems.filter(
    (problem) => problem.status === "Solved"
  ).length;

  const completedTopicCount = learningTopics.filter(
    (topic) => topic.status === "Completed"
  ).length;

  return (
    <div className="app">
      <h1>Placement Tracker</h1>
      <p>Welcome! Track your placement preparation here.</p>

      <div className="dashboard">
        <div className="card">
          <h3>Total Applications</h3>
          <h2>{savedApplications.length}</h2>
        </div>

        <div className="card">
          <h3>Interviews</h3>
          <h2>{interviewCount}</h2>
        </div>

        <div className="card">
          <h3>DSA Problems Solved</h3>
          <h2>{solvedCount}</h2>
        </div>

        <div className="card">
          <h3>Topics Completed</h3>
          <h2>{completedTopicCount}</h2>
        </div>
      </div>

      <div className="form-section">
        <h2>Add a Company</h2>

        <input
          type="text"
          placeholder="Enter company name"
          value={companyName}
          onChange={(e) => setCompanyName(e.target.value)}
        />

        <input
          type="text"
          placeholder="Enter job role"
          value={roleName}
          onChange={(e) => setRoleName(e.target.value)}
        />

        <button onClick={saveApplication}>
          Save Application
        </button>

        <div className="applications-section">
          <div className="section-header">
            <div>
              <h2>My Applications</h2>
              <p>Track and manage your job applications</p>
            </div>
            <span className="application-count">
              {savedApplications.length} Applications
            </span>

          </div>

          <div className="application-list">
            {savedApplications.length === 0 ? (
              <p className="empty-message">No applications yet. Add your first company!</p>
            ) : (
              savedApplications.map((app, index) => (
                <div className="application-card" key={index}>
                  <div className="company-info">
                    <div className="company-icon">
                      {app.company.charAt(0).toUpperCase()}
                    </div>

                    <div>
                      <h3>{app.company}</h3>
                      <p>{app.role}</p>
                    </div>
                  </div>

                  <div className="status-area">
                    <label>Application Status</label>

                    <select
                      className={`status-select ${app.status.toLowerCase()}`}
                      value={app.status}
                      onChange={(e) => updateStatus(app.id, e.target.value)}
                    >
                      <option value="Applied">Applied</option>
                      <option value="Interview">Interview</option>
                      <option value="Selected">Selected</option>
                      <option value="Rejected">Rejected</option>
                    </select>
                  </div>
                  <button
                    className="delete-button"
                    onClick={() => deleteApplication(app.id)}
                  >
                    Delete
                  </button>
                </div>
              ))
            )}
          </div>
        </div>

        {/* DSA Progress Tracker */}
        <div className="dsa-section">
          <h2>DSA Progress Tracker</h2>
          <p>Track your coding practice and progress.</p>

          <div className="dsa-form">
            <input
              type="text"
              placeholder="Enter problem name"
              value={problemName}
              onChange={(e) => setProblemName(e.target.value)}
            />

            <select value={platform} onChange={(e) => setPlatform(e.target.value)}>
              <option value="LeetCode">LeetCode</option>
              <option value="HackerRank">HackerRank</option>
              <option value="GeeksforGeeks">GeeksforGeeks</option>
              <option value="CodeChef">CodeChef</option>
            </select>

            <select value={topic} onChange={(e) => setTopic(e.target.value)}>
              <option value="Arrays">Arrays</option>
              <option value="Strings">Strings</option>
              <option value="Linked Lists">Linked Lists</option>
              <option value="Stacks">Stacks</option>
              <option value="Queues">Queues</option>
              <option value="Trees">Trees</option>
              <option value="Graphs">Graphs</option>
              <option value="Dynamic Programming">Dynamic Programming</option>
              <option value="Sorting">Sorting</option>
              <option value="Searching">Searching</option>
            </select>

            <select value={difficulty} onChange={(e) => setDifficulty(e.target.value)}>
              <option value="Easy">Easy</option>
              <option value="Medium">Medium</option>
              <option value="Hard">Hard</option>
            </select>

            <button onClick={addDSAProblem}>Add Problem</button>
          </div>

          <div className="dsa-list">
            {dsaProblems.length === 0 ? (
              <p>No DSA problems added yet.</p>
            ) : (
              dsaProblems.map((problem) => (
                <div className="dsa-card" key={problem.id}>
                  <div>
                    <h3>{problem.problem_name}</h3>
                    <p>
                      {problem.platform} | {problem.topic} | {problem.difficulty}
                    </p>
                  </div>

                  <select
                    value={problem.status}
                    onChange={(e) =>
                      updateDSAStatus(problem.id, e.target.value)
                    }
                  >
                    <option value="Pending">Pending</option>
                    <option value="Solved">Solved</option>
                  </select>

                  <button onClick={() => deleteDSAProblem(problem.id)}>
                    Delete
                  </button>
                </div>
              ))
            )}
          </div>
        </div>
        {/* Learning Tracker */}
        <div className="learning-section">
          <h2>Topics & Learning Tracker</h2>
          <p>Track your core CS subjects and preparation progress.</p>

          <div className="learning-form">
            <select
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
            >
              <option value="DBMS">DBMS</option>
              <option value="OOP">OOP</option>
              <option value="Operating Systems">Operating Systems</option>
              <option value="Computer Networks">Computer Networks</option>
              <option value="DSA">DSA</option>
              <option value="SQL">SQL</option>
              <option value="Aptitude">Aptitude</option>
            </select>

            <input
              type="text"
              placeholder="Enter topic name"
              value={topicName}
              onChange={(e) => setTopicName(e.target.value)}
            />

            <button onClick={addLearningTopic}>Add Topic</button>
          </div>

          <div className="learning-list">
            {learningTopics.length === 0 ? (
              <p>No topics added yet.</p>
            ) : (
              learningTopics.map((topic) => (
                <div className="learning-card" key={topic.id}>
                  <div>
                    <h3>{topic.topic_name}</h3>
                    <p>{topic.subject}</p>
                  </div>

                  <select
                    value={topic.status}
                    onChange={(e) =>
                      updateLearningStatus(topic.id, e.target.value)
                    }
                  >
                    <option value="Not Started">Not Started</option>
                    <option value="In Progress">In Progress</option>
                    <option value="Completed">Completed</option>
                  </select>

                  <button onClick={() => deleteLearningTopic(topic.id)}>
                    Delete
                  </button>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default App
