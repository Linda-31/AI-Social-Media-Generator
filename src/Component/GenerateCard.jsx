import React from "react";
import "../Styles/App.css";

function GenerateCard({ handleGenerate, loading, topic, setTopic }) {
  return (
    <div className="generate-section">
      <div className="hero-section text-center">
        <p className="new-badge">TRY OUR NEW AI SOCIAL MEDIA POST GENERATOR</p>
        <h1 className="hero-title">
          Create your next social <br></br>media post with{" "}
          <span className="highlight">one click ✨</span>
        </h1>

        <div className="steps-container">
          <div className="step">
            <div className="step-number1">1</div>
            <h5>Ideate</h5>
            <p>Tell us what you’d like your post to be about and who you want to reach.</p>
          </div>
          <div className="step">
            <div className="step-number2">2</div>
            <h5>Generate</h5>
            <p>With one click, generate engaging, platform-specific posts ready to share.</p>
          </div>
          <div className="step">
            <div className="step-number3">3</div>
            <h5>Publish</h5>
            <p>Schedule and publish to multiple social channels easily.</p>
          </div>
        </div>

        <h4 className="write-title mt-5">What do you want to write about?</h4>

        <div className="generate-card shadow-lg p-4 mt-3 mx-auto">
          <div className="mb-3">
            <textarea
              className="form-control input-box"
              rows="3"
              placeholder='e.g. “Create an Instagram caption about staying motivated during workouts with a friendly tone.”'
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
            ></textarea>
          </div>

          <button
            className="generate-btn w-100"
            onClick={handleGenerate}
            disabled={loading}
          >
            {loading ? "Generating..." : "Generate Content ✨"}
          </button>
        </div>
      </div>
    </div>
  );
}

export default GenerateCard;
