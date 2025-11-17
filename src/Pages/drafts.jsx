import React, { useEffect, useState } from "react";
import { Modal, Button } from "react-bootstrap";
import "bootstrap/dist/css/bootstrap.min.css";

function Drafts() {
  const [instagramDraft, setInstagramDraft] = useState(null);
  const [twitterDraft, setTwitterDraft] = useState(null);
  const [facebookDraft, setFacebookDraft] = useState(null);

  const [showModal, setShowModal] = useState(false);
  const [selectedPlatform, setSelectedPlatform] = useState(null);


  useEffect(() => {
    const ig = localStorage.getItem("saved_draft_instagram");
    const tw = localStorage.getItem("saved_draft_twitter");
    const fb = localStorage.getItem("saved_draft_facebook");

    if (ig) setInstagramDraft(JSON.parse(ig));
    if (tw) setTwitterDraft(JSON.parse(tw));
    if (fb) setFacebookDraft(JSON.parse(fb));
  }, []);


  const handleRemoveDraft = (platform) => {
    setSelectedPlatform(platform);
    setShowModal(true);
  };


  const confirmDelete = () => {
    if (selectedPlatform) {
      localStorage.removeItem(`saved_draft_${selectedPlatform}`);
      if (selectedPlatform === "instagram") setInstagramDraft(null);
      if (selectedPlatform === "twitter") setTwitterDraft(null);
      if (selectedPlatform === "facebook") setFacebookDraft(null);
    }
    setShowModal(false);
    setSelectedPlatform(null);
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setSelectedPlatform(null);
  };


  const renderPostCard = (draft, color) => (
    <div
      key={draft.platform}
      className="card shadow-sm mb-4 d-flex flex-column justify-content-between"
      style={{
        borderRadius: "16px",
        overflow: "hidden",
        border: "1px solid #e0e0e0",
        height: "100%",
      }}
    >
      <div>
        <div className="d-flex align-items-center p-3">
          <div
            className="rounded-circle d-flex align-items-center justify-content-center me-2"
            style={{
              width: "40px",
              height: "40px",
              backgroundColor: color,
              color: "white",
              fontWeight: "bold",
            }}
          >
            {draft.platform[0].toUpperCase()}
          </div>
          <div>
            <strong>{draft.platform}</strong>
            <p className="mb-0 text-muted" style={{ fontSize: "0.9rem" }}>
              @{draft.platform}_ai
            </p>
          </div>
        </div>

        {draft.image && (
          <img
            src={draft.image}
            alt={`${draft.platform} visual`}
            className="img-fluid"
            style={{ width: "100%", objectFit: "cover" }}
          />
        )}

        <div className="p-3">
          <p style={{ whiteSpace: "pre-line" }}>{draft.text}</p>
        </div>
      </div>

      <div className="p-3 border-top text-center mt-auto">
        <button
          className="btn rounded-pill shadow-sm fw-semibold"
          style={{
            width: "100%",
            background: "linear-gradient(90deg, #b1ed9d, #283d3a)",
            border: "none",
            color: "#fff",
            padding: "10px 0",
            letterSpacing: "0.5px",
            transition: "transform 0.2s ease, box-shadow 0.2s ease",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = "scale(1.03)";
            e.currentTarget.style.boxShadow = "0 4px 10px rgba(0,0,0,0.2)";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = "scale(1)";
            e.currentTarget.style.boxShadow = "none";
          }}
          onClick={() => handleRemoveDraft(draft.platform)}
        >
          Remove
        </button>
      </div>
    </div>
  );

  const noDrafts = !instagramDraft && !twitterDraft && !facebookDraft;

  return (
    <div className="container-fuild">
      <section  className="py-5 px-3 px-md-5"
        style={{
          backgroundColor: "#f9f9f3",
          padding: "80px 100px",
        }}
      >
        <div className="container">
          <div className="row align-items-start">
      
            <div className="col-md-7 col-sm-12 mb-4">
              <p
                style={{
                  color: "#4B8B3B",
                  letterSpacing: "1px",
                  fontWeight: "600",
                  fontSize: "14px",
                }}
              >
                SAVED POST LIBRARY
              </p>
              <h1
                style={{
                  fontSize: "48px",
                  fontWeight: "700",
                  color: "#1A2C2B",
                  lineHeight: "1.2",
                  marginTop: "10px",
                }}
              >
                Your saved posts, ready <br /> whenever you are
              </h1>
            </div>


            <div className="col-md-5 col-sm-12">
              <p
                style={{
                  fontSize: "18px",
                  color: "#1A2C2B",
                  lineHeight: "1.6",
                  marginTop: "50px"
                }}
              >
                Access your stored social media posts anytime. Review, edit, and
                publish your content at your own pace. Making your workflow faster,
                smoother, and more creative.
              </p>
            </div>
          </div>
        </div>
      </section>


      {noDrafts ? (
        <div className="text-center text-muted">
          <p>No saved drafts found. Generate and save one first!</p>
        </div>
      ) : (
        <div className="row mx-0 mx-md-5 mx-lg-5 px-2 px-md-5" >
          {instagramDraft && (
            <div className="col-md-4">{renderPostCard(instagramDraft, "#E1306C")}</div>
          )}
          {twitterDraft && (
            <div className="col-md-4">{renderPostCard(twitterDraft, "#1DA1F2")}</div>
          )}
          {facebookDraft && (
            <div className="col-md-4">{renderPostCard(facebookDraft, "#1877F2")}</div>
          )}
        </div>
      )}


      <Modal show={showModal} onHide={handleCloseModal} centered>
        <Modal.Header closeButton>
          <Modal.Title>Delete Draft</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          Are you sure you want to delete your{" "}
          <strong>
            {selectedPlatform?.charAt(0).toUpperCase() + selectedPlatform?.slice(1)}
          </strong>{" "}
          draft?
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={handleCloseModal}>
            Cancel
          </Button>
          <Button style={{
            background: "linear-gradient(90deg, #72cfb2ff, #356d6aff)", border: "none",
          }} onClick={confirmDelete}>
            Delete
          </Button>
        </Modal.Footer>
      </Modal>
    </div>
  );
}

export default Drafts;
