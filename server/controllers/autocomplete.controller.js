// Define arrays at the module root, not inside any function

const JobTitle = [
  { name: "Software Engineer" },
  { name: "Frontend Developer" },
  { name: "Product Manager" },
  { name: "Data Scientist" },
  { name: "Backend Developer" },
  { name: "DevOps Engineer" },
  { name: "Full Stack Developer" },
  { name: "UI/UX Designer" },
  { name: "QA Engineer" },
  { name: "Systems Analyst" },
  { name: "Cloud Architect" },
  { name: "Mobile Developer" },
  { name: "Database Administrator" },
  { name: "Network Engineer" },
  { name: "Security Analyst" },
  { name: "Business Analyst" },
  { name: "Technical Writer" },
  { name: "Scrum Master" },
  { name: "Project Manager" },
  { name: "Data Engineer" },
  { name: "Machine Learning Engineer" }
];

export const getJobTitleSuggestions = (req, res) => {
  const search = req.query.q?.toLowerCase() || "";
  try {
    const matches = JobTitle.filter(jt =>
      jt.name.toLowerCase().startsWith(search)
    ).slice(0, 10);
    res.json(matches);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch job title suggestions" });
  }
};

const Company = [
  { name: "Google" },
  { name: "Microsoft" },
  { name: "Amazon" },
  { name: "Facebook" },
  { name: "Apple" },
  { name: "IBM" },
  { name: "Oracle" },
  { name: "Salesforce" },
  { name: "Adobe" },
  { name: "Tesla" },
  { name: "NVIDIA" },
  { name: "Intel" },
  { name: "Samsung" },
  { name: "Cisco" },
  { name: "Qualcomm" },
  { name: "Spotify" },
  { name: "Netflix" },
  { name: "Twitter" },
  { name: "LinkedIn" },
  { name: "Zoom" }
];

export const getCompanySuggestions = (req, res) => {
  const search = req.query.q?.toLowerCase() || "";
  try {
    const matches = Company.filter(c =>
      c.name.toLowerCase().startsWith(search)
    ).slice(0, 10);
    res.json(matches);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch company suggestions" });
  }
};

const Role = [
  { name: "Software Engineer" },
  { name: "Data Scientist" },
  { name: "Product Manager" },
  { name: "DevOps Engineer" },
  { name: "UI/UX Designer" },
  { name: "QA Engineer" },
  { name: "Business Analyst" },
  { name: "Project Manager" },
  { name: "Systems Analyst" },
  { name: "Cloud Architect" },
  { name: "Mobile Developer" },
  { name: "Database Administrator" },
  { name: "Network Engineer" },
  { name: "Security Analyst" },
  { name: "Technical Writer" },
  { name: "Scrum Master" },
  { name: "Full Stack Developer" },
  { name: "Machine Learning Engineer" },
  { name: "Data Engineer" },
  { name: "Business Intelligence Analyst" }
];

export const getRoleSuggestions = (req, res) => {
  const search = req.query.q?.toLowerCase() || "";
  try {
    const matches = Role.filter(r =>
      r.name.toLowerCase().startsWith(search)
    ).slice(0, 10);
    res.json(matches);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch role suggestions" });
  }
};
export const autocompleteController = {
  getJobTitleSuggestions,
  getCompanySuggestions,
  getRoleSuggestions
};