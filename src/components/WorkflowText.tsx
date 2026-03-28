import React, { useState } from "react";
import { getEnhancedPrompt, generateImage, getErrorMessage } from "../utils/apiHelpers";
import { DEMO_PROMPTS } from "../utils/constants";
import "./WorkflowText.css";

interface WorkflowTextProps {
  isLoading: boolean;
  onLoadingChange: (loading: boolean) => void;
  statusMessage: string;
  onStatusChange: (message: string) => void;
}

export const WorkflowText: React.FC<WorkflowTextProps> = ({
  isLoading,
  onLoadingChange,
  statusMessage,
  onStatusChange,
}) => {
  const [userPrompt, setUserPrompt] = useState("");
  const [enhancedPrompt, setEnhancedPrompt] = useState("");
  const [generatedImage, setGeneratedImage] = useState("");
  const [step, setStep] = useState(1); // 1: input, 2: enhanced, 3: generated

  const handleEnhance = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!userPrompt.trim()) {
      onStatusChange("Please enter a prompt first");
      return;
    }

    onLoadingChange(true);
    onStatusChange("Enhancing your prompt with AI...");

    try {
      const enhanced = await getEnhancedPrompt(userPrompt);
      setEnhancedPrompt(enhanced);
      setStep(2);
      onStatusChange("Prompt enhanced! Review and approve it.");
    } catch (error) {
      onStatusChange(`Error: ${getErrorMessage(error)}`);
      console.error(error);
    } finally {
      onLoadingChange(false);
    }
  };

  const handleGenerateImage = async () => {
    if (!enhancedPrompt.trim()) {
      onStatusChange("No enhanced prompt available");
      return;
    }

    onLoadingChange(true);
    onStatusChange("Generating image... This may take a moment.");

    try {
      const imageUrl = await generateImage(enhancedPrompt);
      setGeneratedImage(imageUrl);
      setStep(3);
      onStatusChange("Image generated successfully!");
    } catch (error) {
      onStatusChange(`Error: ${getErrorMessage(error)}`);
      console.error(error);
    } finally {
      onLoadingChange(false);
    }
  };

  const handleReset = () => {
    setUserPrompt("");
    setEnhancedPrompt("");
    setGeneratedImage("");
    setStep(1);
    onStatusChange("");
  };

  const applyDemoPrompt = (prompt: string) => {
    setUserPrompt(prompt);
    setStep(1);
    onStatusChange("");
  };

  return (
    <div className="workflow-text">
      <div className="workflow-content">
        {step === 1 && (
          <div className="workflow-step step-1">
            <h2>✨ Text Enhancement Workflow</h2>
            <p className="step-description">
              Enter a simple text prompt and let AI enhance it into a detailed image-generation prompt.
            </p>

            <form onSubmit={handleEnhance} className="prompt-form">
              <div className="form-group">
                <label htmlFor="userPrompt">Your Prompt</label>
                <textarea
                  id="userPrompt"
                  value={userPrompt}
                  onChange={(e) => setUserPrompt(e.target.value)}
                  placeholder="e.g., 'A cat in space'"
                  rows={5}
                  disabled={isLoading}
                />
              </div>

              <button
                type="submit"
                disabled={isLoading || !userPrompt.trim()}
                className="btn btn-primary"
              >
                {isLoading ? "Enhancing..." : "Enhance Prompt"}
              </button>
            </form>

            <div className="demo-section">
              <p className="demo-label">Try a demo prompt:</p>
              <div className="demo-buttons">
                {DEMO_PROMPTS.map((prompt, idx) => (
                  <button
                    key={idx}
                    className="btn btn-demo"
                    onClick={() => applyDemoPrompt(prompt)}
                    disabled={isLoading}
                  >
                    {prompt}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="workflow-step step-2">
            <h2>✅ Review & Approve</h2>
            <p className="step-description">
              Your prompt has been enhanced. Review it below and approve to generate an image.
            </p>

            <div className="comparison-box">
              <div className="comparison-item">
                <h3>Original Prompt</h3>
                <div className="text-display">{userPrompt}</div>
              </div>

              <div className="arrow">→</div>

              <div className="comparison-item">
                <h3>Enhanced Prompt</h3>
                <textarea
                  value={enhancedPrompt}
                  onChange={(e) => setEnhancedPrompt(e.target.value)}
                  className="editable-text"
                  disabled={isLoading}
                />
              </div>
            </div>

            <div className="button-group">
              <button
                onClick={handleGenerateImage}
                disabled={isLoading}
                className="btn btn-primary"
              >
                {isLoading ? "Generating..." : "Generate Image"}
              </button>
              <button
                onClick={() => setStep(1)}
                disabled={isLoading}
                className="btn btn-secondary"
              >
                Back to Input
              </button>
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="workflow-step step-3">
            <h2>🎨 Generated Image</h2>
            <p className="step-description">Your AI-generated image:</p>

            <div className="image-container">
              {generatedImage && (
                <>
                  <img src={generatedImage} alt="Generated" className="generated-image" />
                  <div className="image-meta">
                    <p>
                      <strong>Prompt Used:</strong>
                    </p>
                    <p className="prompt-text">{enhancedPrompt}</p>
                  </div>
                </>
              )}
            </div>

            <div className="button-group">
              <button onClick={handleReset} disabled={isLoading} className="btn btn-primary">
                Start Over
              </button>
              <button onClick={() => setStep(2)} disabled={isLoading} className="btn btn-secondary">
                Back to Approval
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default WorkflowText;
