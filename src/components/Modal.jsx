import React from "react";

export default function Modal({ resource, onClose }) {
  if (!resource) return null;

  const hasFile = resource.fileURL && resource.fileName;

  // Detect file type
  const isPDF = resource.fileType === "PDF Document";
  const isImage = resource.fileType === "Image File";
  const isPPT =
    resource.fileName?.toLowerCase().endsWith(".ppt") ||
    resource.fileName?.toLowerCase().endsWith(".pptx");

  // Viewer URL for PPT / DOC / DOCX
  const googleViewerURL = `https://docs.google.com/gview?embedded=true&url=${encodeURIComponent(
    resource.fileURL
  )}`;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>

        <button className="modal-close" onClick={onClose}>×</button>

        <div className="modal-header">
          <h3>{resource.title}</h3>
          <span className="resource-type">{resource.type}</span>
        </div>

        <div className="modal-content">

          {hasFile ? (
            <>
              <p><strong>📄 File:</strong> {resource.fileName}</p>
              <p><strong>Type:</strong> {resource.fileType}</p>

              {/* 📘 PDF VIEW */}
              {isPDF && (
                <iframe
                  src={resource.fileURL}
                  title="PDF Preview"
                  style={{
                    width: "100%",
                    height: "400px",
                    borderRadius: "10px",
                    marginTop: "10px"
                  }}
                ></iframe>
              )}

              {/* 🖼️ IMAGE VIEW */}
              {isImage && (
                <img
                  src={resource.fileURL}
                  alt="uploaded"
                  style={{
                    width: "100%",
                    height: "300px",
                    objectFit: "cover",
                    borderRadius: "10px",
                    marginTop: "10px"
                  }}
                />
              )}

              {/* 📊 PPT / PPTX VIEW */}
              {isPPT && (
                <iframe
                  src={googleViewerURL}
                  title="PPT Viewer"
                  style={{
                    width: "100%",
                    height: "400px",
                    borderRadius: "10px",
                    marginTop: "10px"
                  }}
                ></iframe>
              )}
            </>
          ) : (
            <div className="resource-image">
              <img src={resource.image} alt={resource.title} />
            </div>
          )}

          <p className="description">{resource.description}</p>

          <div className="resource-meta">
            <div className="meta-item">
              <span className="meta-label">Category:</span>
              <span className="meta-value">{resource.type}</span>
            </div>

            <div className="meta-item">
              <span className="meta-label">Status:</span>
              <span className="meta-value status-approved">Approved</span>
            </div>
          </div>
        </div>

        <div className="modal-actions">

          {/* VIEW BUTTON */}
          {hasFile && (
            <a
              href={isPPT ? googleViewerURL : resource.fileURL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary"
            >
              🔍 View File
            </a>
          )}

          {/* DOWNLOAD BUTTON */}
          {hasFile && (
            <a
              href={resource.fileURL}
              download={resource.fileName}
              className="btn-outline"
            >
              ⬇ Download
            </a>
          )}

          <button className="btn-outline" onClick={onClose}>Close</button>

        </div>

      </div>
    </div>
  );
}
