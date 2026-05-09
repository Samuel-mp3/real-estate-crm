import React, { useEffect, useState } from "react";

function App() {
  const [leads, setLeads] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(false);

  const role = "admin";

  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    status: "New"
  });

  // 🟢 FETCH
  const getLeads = () => {
    setLoading(true);
    fetch("http://127.0.0.1:8000/leads/")
      .then(res => res.json())
      .then(data => {
        setLeads(data);
        setLoading(false);
      });
  };

  useEffect(() => {
    getLeads();
  }, []);

  // 🟢 AUTO SEARCH
  useEffect(() => {
    if (search.trim() === "") {
      getLeads();
      return;
    }

    fetch(`http://127.0.0.1:8000/leads/search/?name=${search}`)
      .then(res => res.json())
      .then(data => setLeads(data));
  }, [search]);

  // 🟢 INPUT
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // 🟢 ADD
  const addLead = (e) => {
    e.preventDefault();

    fetch(`http://127.0.0.1:8000/leads/?name=${form.name}&phone=${form.phone}&email=${form.email}&status=${form.status}`, {
      method: "POST"
    }).then(() => {
      getLeads();
      setForm({ name: "", phone: "", email: "", status: "New" });
    });
  };

  // 🟢 DELETE
  const deleteLead = (id) => {
    fetch(`http://127.0.0.1:8000/leads/${id}`, {
      method: "DELETE"
    }).then(() => getLeads());
  };

  // 🟢 UPDATE
  const markContacted = (id) => {
    fetch(`http://127.0.0.1:8000/leads/${id}?status=Contacted`, {
      method: "PUT"
    }).then(() => getLeads());
  };

  // 🟢 STATUS STYLE
  const getStatusStyle = (status) => {
    if (status === "New") return { background: "#f1c40f", color: "black" };
    if (status === "Contacted") return { background: "#2ecc71", color: "white" };
    if (status === "Closed") return { background: "#9b59b6", color: "white" };
  };

  return (
    <div style={{
      padding: 30,
      fontFamily: "Arial",
      backgroundColor: "#f5f7fa",
      minHeight: "100vh"
    }}>

      <h1 style={{ color: "#2c3e50" }}>
        🏠 Real Estate CRM Dashboard
      </h1>

      {/* 🟢 FORM */}
      <div style={{
        background: "white",
        padding: 20,
        borderRadius: 10,
        boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
        marginBottom: 20
      }}>
        <form onSubmit={addLead}>
          <input name="name" placeholder="Name" value={form.name} onChange={handleChange} style={{ padding: 8 }} />
          <br /><br />

          <input name="phone" placeholder="Phone" value={form.phone} onChange={handleChange} style={{ padding: 8 }} />
          <br /><br />

          <input name="email" placeholder="Email" value={form.email} onChange={handleChange} style={{ padding: 8 }} />
          <br /><br />

          <select name="status" value={form.status} onChange={handleChange} style={{ padding: 8 }}>
            <option>New</option>
            <option>Contacted</option>
            <option>Closed</option>
          </select>

          <br /><br />

          <button type="submit" style={{
            backgroundColor: "#3498db",
            color: "white",
            padding: "8px 12px",
            border: "none",
            borderRadius: 5
          }}>
            Add Lead
          </button>
        </form>
      </div>

      {/* 🟢 SEARCH */}
      <input
        placeholder="Search..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{ padding: 8 }}
      />

      <hr />

      {/* 🟢 LOADING */}
      {loading && <p>Loading...</p>}
      {!loading && leads.length === 0 && <p>No leads found</p>}

      {/* 🟢 TABLE */}
      <table style={{
        width: "100%",
        borderCollapse: "collapse",
        background: "white",
        marginTop: 20
      }}>
        <thead style={{ background: "#2c3e50", color: "white" }}>
          <tr>
            <th style={{ padding: 10 }}>Name</th>
            <th style={{ padding: 10 }}>Phone</th>
            <th style={{ padding: 10 }}>Email</th>
            <th style={{ padding: 10 }}>Status</th>
            <th style={{ padding: 10 }}>Actions</th>
          </tr>
        </thead>

        <tbody>
          {leads.map((lead, index) => (
            <tr
              key={lead.id}
              style={{
                backgroundColor: index % 2 === 0 ? "#f9f9f9" : "white",
                transition: "0.2s"
              }}
              onMouseOver={(e) => e.currentTarget.style.background = "#eaf3ff"}
              onMouseOut={(e) => e.currentTarget.style.background =
                index % 2 === 0 ? "#f9f9f9" : "white"}
            >
              <td style={{ padding: 10 }}>{lead.name}</td>
              <td style={{ padding: 10 }}>{lead.phone}</td>
              <td style={{ padding: 10 }}>{lead.email}</td>

              <td style={{ padding: 10 }}>
                <span style={{
                  padding: "5px 10px",
                  borderRadius: 20,
                  ...getStatusStyle(lead.status)
                }}>
                  {lead.status}
                </span>
              </td>

              <td style={{ padding: 10 }}>
                <button
                  onClick={() => markContacted(lead.id)}
                  style={{
                    backgroundColor: "#2ecc71",
                    color: "white",
                    padding: "6px 10px",
                    border: "none",
                    borderRadius: 5,
                    transition: "0.2s"
                  }}
                  onMouseOver={(e) => e.target.style.transform = "scale(1.1)"}
                  onMouseOut={(e) => e.target.style.transform = "scale(1)"}
                >
                  Contacted
                </button>

                {role === "admin" && (
                  <button
                    onClick={() => {
                      if (window.confirm("Delete this lead?")) {
                        deleteLead(lead.id);
                      }
                    }}
                    style={{
                      backgroundColor: "#e74c3c",
                      color: "white",
                      padding: "6px 10px",
                      border: "none",
                      borderRadius: 5,
                      marginLeft: 10,
                      transition: "0.2s"
                    }}
                    onMouseOver={(e) => e.target.style.transform = "scale(1.1)"}
                    onMouseOut={(e) => e.target.style.transform = "scale(1)"}
                  >
                    Delete
                  </button>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>

    </div>
  );
}

export default App;