import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import GenerateCard from "../Component/GenerateCard";
import FAQs from "../Component/FAQs";
import { ToastContainer, toast } from "react-toastify";
import "../Styles/App.css";

function Generate() {
  const [topic, setTopic] = useState("");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const savedResult = localStorage.getItem("ai_generated_post");
    if (savedResult) {
      setResult(JSON.parse(savedResult));
    }
  }, []);
  const logos = {
    instagram: "/images/logo (2).png",
    twitter: "/images/logo (1).png",
    facebook: "/images/logo (3).png",
  };
  const handleGenerate = async () => {
    if (!topic.trim()) {
      alert("Please enter a topic");
      return;
    }

    setLoading(true);
    try {
      const response = await fetch("http://localhost:5000/generate", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ topic }),
      });

      const data = await response.json();
      setResult(data);

      localStorage.setItem("ai_generated_post", JSON.stringify(data));
    } catch (error) {
      console.error("Error:", error);
      alert("Failed to fetch content. Check backend.");
    }
    setLoading(false);
  };
  const handleGetStarted = () => {
    navigate("/login");
  };
  const handleSaveDraft = (platform) => {
    if (!result?.platform_post?.[platform]) {
      return alert(`No ${platform} post to save!`);
    }

    const singlePost = {
      image: result.images?.[platform] || null,
      text: result.platform_post?.[platform],
      platform,
    };

    localStorage.setItem(`saved_draft_${platform}`, JSON.stringify(singlePost));
   toast.success(`${platform.charAt(0).toUpperCase() + platform.slice(1)} post saved to drafts!`, {
  icon: "✅",
});
  };
  const handleClearStorage = () => {
    localStorage.removeItem("ai_generated_post");
    setResult(null);
  };

  const renderPostCard = (platform, image, text, username, logoColor) => (
    <div
      key={platform}
      className="card shadow-sm mb-4 card-container"
      style={{
        borderRadius: "16px",
        overflow: "hidden",
        border: "1px solid #e0e0e0",
      }}
    >

      <div className="d-flex align-items-center p-3">

        <div
          className="rounded-circle d-flex align-items-center justify-content-center me-2"
          style={{
            width: "45px",
            height: "45px",
            backgroundColor: logoColor,
            color: "white",
            fontWeight: "bold",
          }}
        >

          <img
            src={logos[platform]}
            alt={`${platform} logo`}
            style={{
              width: "25px",
              height: "25px",
              objectFit: "contain",
              filter: "brightness(0) invert(1)",

            }}

          />

        </div>


        <div>
          <strong>{username}</strong>
          <p className="mb-0 text-muted" style={{ fontSize: "0.9rem" }}>
            @{platform}_ai
          </p>
        </div>
      </div>


      {image && (
        <img
          src={image}
          alt={`${platform} visual`}
          className="img-fluid"
          style={{ width: "100%", objectFit: "cover" }}
        />
      )}


      <div className="p-3">
        <p style={{ whiteSpace: "pre-line" }}>{text}</p>
      </div>
      <div className="mt-auto p-3 text-center border-top">
      <button
          className="btn rounded-pill shadow-sm fw-semibold"
          style={{
            width: "100%",
            backgroundColor: "#283d3a",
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
          onClick={() => handleSaveDraft(platform)}
        >
          Save Draft
        </button>

      </div>
    </div>
  );

  return (
    <>
    <ToastContainer position="top-right" autoClose={3000} />
    <div className="container-fluid mt-4">
      <GenerateCard
        handleGenerate={handleGenerate}
        loading={loading}
        topic={topic}
        setTopic={setTopic}
      />

      {result && (
        <div className="row">
          <div className="col-md-4">
            {renderPostCard(
              "instagram",
              result.images?.instagram,
              result.platform_post?.instagram,
              "Instagram",
              "#E1306C"
            )}
          </div>
          <div className="col-md-4">
            {renderPostCard(
              "twitter",
              result.images?.twitter,
              result.platform_post?.twitter,
              "Twitter",
              "#1DA1F2"
            )}
          </div>
          <div className="col-md-4">
            {renderPostCard(
              "facebook",
              result.images?.facebook,
              result.platform_post?.facebook,
              "Facebook",
              "#1877F2"
            )}
          </div>

        </div>

      )}<br></br>

      {result && (
        <button
          className="btn clear-btn w-100"
          onClick={handleClearStorage}
        >
          Clear Posts
        </button>
      )}
      <FAQs />
      <div className="last-section text-center my-5">
        <h1 className="fw-bold mb-3">Grow your social presence <br></br>with confidence</h1>
        <button className="btn btn-dark btn-lg px-4 rounded-pill mb-2" onClick={handleGetStarted}>
          Get started for free
        </button>
        <p className="text-muted">No credit card needed. Free forever.</p>
      </div>
    </div>
    </>
  );
}

export default Generate;
