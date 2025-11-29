import React, { useState } from "react";

export default function AdminPanel({ addResource, requests = [], approve, deny }) {
  const [form, setForm] = useState({
    title: "",
    description: "",
    type: "",
    file: null,
    fileURL: "",
  });

  // File upload
  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const url = URL.createObjectURL(file);

    setForm({ ...form, file, fileURL: url });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.title || !form.description || !form.type || !form.file) {
      alert("Please fill all fields and upload a file!");
      return;
    }

    addResource({
      ...form,
      fileURL: form.fileURL, // admin can view only
      fileName: form.file.name,
    });

    setForm({
      title: "",
      description: "",
      type: "",
      file: null,
      fileURL: "",
    });
  };

  return (
    <section className="admin">
      <div className="admin-header">
        <h2>👑 Admin Panel</h2>
        <p>Manage resources and approve user requests</p>
      </div>

      {/* Upload New Resource */}
      <div className="admin-section">
        <h3>Add New Resource</h3>

        <form onSubmit={handleSubmit} className="admin-form">
          <div className="form-group">
            <input
              type="text"
              placeholder="Resource Title"
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
            />
          </div>

          <div className="form-group">
            <input
              type="text"
              placeholder="Description"
              value={form.description}
              onChange={(e) =>
                setForm({ ...form, description: e.target.value })
              }
            />
          </div>

          <div className="form-group">
            <select
              value={form.type}
              onChange={(e) => setForm({ ...form, type: e.target.value })}
            >
              <option value="">Select Resource Type</option>
              <option value="Textbook">Textbook</option>
              <option value="Research Paper">Research Paper</option>
              <option value="Study Guide">Study Guide</option>
              <option value="Lecture Notes">Lecture Notes</option>
              <option value="Video Lecture">Video Lecture</option>
              <option value="Practice Test">Practice Test</option>
            </select>
          </div>

          {/* File Upload */}
          <div className="form-group">
            <label>Upload File</label>
            <input type="file" onChange={handleFileChange} />
          </div>

          {/* FILE PREVIEW — only viewing, no download */}
          {form.fileURL && (
            <div className="file-preview">
              <h4>Preview:</h4>

              {form.file.type.includes("pdf") ? (
                <iframe
                  src={form.fileURL}
                  width="100%"
                  height="300px"
                  style={{ borderRadius: "10px", border: "1px solid #ccc" }}
                ></iframe>
              ) : (
                <p>{form.file.name}</p>
              )}
            </div>
          )}

          <button type="submit" className="btn-primary">
            Add Resource
          </button>
        </form>
      </div>

      {/* Pending Requests stays same */}
      {/* ------------------------------ */}
      <div className="admin-section">
        <h3>📥 Pending User Requests</h3>

        {requests.length > 0 ? (
          <div className="requests-grid">
            {requests.map((r) => (
              <div key={r.id} className="request-card">
                <div className="request-header">
                  <h4>{r.title}</h4>
                  <span className="request-type">{r.type}</span>
                </div>
                <p className="request-description">{r.description}</p>

                {r.requestedBy && (
                  <p className="requested-by">Requested by: {r.requestedBy}</p>
                )}

                <div className="request-actions">
                  <button className="btn-success" onClick={() => approve(r.id)}>
                    ✅ Approve
                  </button>
                  <button className="btn-danger" onClick={() => deny(r.id)}>
                    ❌ Deny
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="no-requests">
            <p>🎉 No pending requests. All caught up!</p>
          </div>
        )}
      </div>
    </section>
  );
}
