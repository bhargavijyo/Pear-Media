import React, { useState, useRef } from "react";
import {
  fileToBase64,
  analyzeImage,
  generateImageVariations,
  getErrorMessage,
} from "../utils/apiHelpers";
import { UI_CONFIG } from "../utils/constants";
import "./WorkflowImage.css";

interface WorkflowImageProps {
  isLoading: boolean;
  onLoadingChange: (loading: boolean) => void;
  statusMessage: string;
  onStatusChange: (message: string) => void;
}

interface ImageAnalysis {
  main_objects?: string[];
  colors?: string[];
  style?: string;
  mood?: string;
  theme?: string;
  raw_analysis?: string;
}

export const WorkflowImage: React.FC<WorkflowImageProps> = ({
  isLoading,
  onLoadingChange,
  statusMessage,
  onStatusChange,
}) => {
  const [uploadedImage, setUploadedImage] = useState<string>("");
  const [analysis, setAnalysis] = useState<ImageAnalysis | null>(null);
  const [variations, setVariations] = useState<string[]>([]);
  const [step, setStep] = useState(1); // 1: upload, 2: analyzed, 3: variations
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleImageUpload = async (file: File) => {
    if (!file) return;

    // Validate file size
    if (file.size > UI_CONFIG.MAX_FILE_SIZE) {
      onStatusChange("File size exceeds 10MB limit");
      return;
    }

    // Validate file type
    if (!UI_CONFIG.ALLOWED_IMAGE_TYPES.includes(file.type)) {
      onStatusChange("Please upload a valid image file (JPEG, PNG, WebP, GIF)");
      return;
    }

    onLoadingChange(true);
    onStatusChange("Uploading and analyzing image...");

    try {
      const base64 = await fileToBase64(file);
      setUploadedImage(base64);

      // Analyze the image
      const analysisResult = await analyzeImage(base64);
      setAnalysis(analysisResult);
      setStep(2);
      onStatusChange("Image analyzed successfully!");
    } catch (error) {
      onStatusChange(`Error: ${getErrorMessage(error)}`);
      console.error(error);
    } finally {
      onLoadingChange(false);
    }
  };

  const handleFileInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      handleImageUpload(file);
    }
  };

  const handleGenerateVariations = async () => {
    if (!analysis) {
      onStatusChange("No analysis available");
      return;
    }

    onLoadingChange(true);
    onStatusChange("Generating image variations... This may take a moment.");

    try {
      const variationImages = await generateImageVariations(uploadedImage, analysis);
      setVariations(variationImages);
      setStep(3);
      onStatusChange("Variations generated successfully!");
    } catch (error) {
      onStatusChange(`Error: ${getErrorMessage(error)}`);
      console.error(error);
    } finally {
      onLoadingChange(false);
    }
  };

  const handleReset = () => {
    setUploadedImage("");
    setAnalysis(null);
    setVariations([]);
    setStep(1);
    onStatusChange("");
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    const file = e.dataTransfer.files?.[0];
    if (file) {
      handleImageUpload(file);
    }
  };

  return (
    <div className="workflow-image">
      <div className="workflow-content">
        {step === 1 && (
          <div className="workflow-step step-1">
            <h2>🖼️ Image Upload & Analysis</h2>
            <p className="step-description">
              Upload an image to analyze its objects, style, mood, and color palette.
            </p>

            <div
              className="upload-area"
              onDragOver={handleDragOver}
              onDrop={handleDrop}
              onClick={() => fileInputRef.current?.click()}
            >
              <div className="upload-icon">📸</div>
              <h3>Drag & drop your image here</h3>
              <p>or click to browse</p>
              <p className="file-info">
                Supported formats: JPEG, PNG, WebP, GIF (max 10MB)
              </p>
              <input
                ref={fileInputRef}
                type="file"
                accept={UI_CONFIG.ALLOWED_IMAGE_TYPES.join(",")}
                onChange={handleFileInputChange}
                disabled={isLoading}
                style={{ display: "none" }}
              />
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="workflow-step step-2">
            <h2>🔍 Image Analysis Results</h2>
            <p className="step-description">
              Here's what the AI detected in your image:
            </p>

            <div className="analysis-container">
              <div className="image-preview">
                <img src={uploadedImage} alt="Uploaded" className="preview-image" />
              </div>

              <div className="analysis-results">
                {analysis && (
                  <>
                    {analysis.main_objects && analysis.main_objects.length > 0 && (
                      <div className="analysis-item">
                        <h4>📌 Main Objects</h4>
                        <div className="tags">
                          {analysis.main_objects.map((obj, idx) => (
                            <span key={idx} className="tag">
                              {obj}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}

                    {analysis.colors && analysis.colors.length > 0 && (
                      <div className="analysis-item">
                        <h4>🎨 Colors</h4>
                        <div className="colors-grid">
                          {analysis.colors.map((color, idx) => (
                            <div key={idx} className="color-item">
                              <div
                                className="color-swatch"
                                title={color}
                                style={{
                                  backgroundColor: color.startsWith("#")
                                    ? color
                                    : getColorValue(color),
                                }}
                              />
                              <span>{color}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {analysis.style && (
                      <div className="analysis-item">
                        <h4>🎭 Artistic Style</h4>
                        <p className="analysis-value">{analysis.style}</p>
                      </div>
                    )}

                    {analysis.mood && (
                      <div className="analysis-item">
                        <h4>💭 Mood</h4>
                        <p className="analysis-value">{analysis.mood}</p>
                      </div>
                    )}

                    {analysis.theme && (
                      <div className="analysis-item">
                        <h4>🏷️ Theme</h4>
                        <p className="analysis-value">{analysis.theme}</p>
                      </div>
                    )}

                    {analysis.raw_analysis && (
                      <div className="analysis-item">
                        <h4>📝 Full Analysis</h4>
                        <p className="raw-analysis">{analysis.raw_analysis}</p>
                      </div>
                    )}
                  </>
                )}
              </div>
            </div>

            <div className="button-group">
              <button
                onClick={handleGenerateVariations}
                disabled={isLoading}
                className="btn btn-primary"
              >
                {isLoading ? "Generating..." : "Generate Variations"}
              </button>
              <button onClick={() => setStep(1)} disabled={isLoading} className="btn btn-secondary">
                Upload Different Image
              </button>
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="workflow-step step-3">
            <h2>✨ Image Variations</h2>
            <p className="step-description">
              AI-generated variations based on your image's style and characteristics:
            </p>

            <div className="variations-grid">
              {variations.map((variation, idx) => (
                <div key={idx} className="variation-card">
                  <img src={variation} alt={`Variation ${idx + 1}`} />
                  <p>Variation {idx + 1}</p>
                </div>
              ))}
            </div>

            <div className="button-group">
              <button onClick={handleReset} disabled={isLoading} className="btn btn-primary">
                Start Over
              </button>
              <button onClick={() => setStep(2)} disabled={isLoading} className="btn btn-secondary">
                Back to Analysis
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

// Helper function to get CSS color value from color names
function getColorValue(colorName: string): string {
  const colorMap: Record<string, string> = {
    red: "#FF0000",
    blue: "#0000FF",
    green: "#00FF00",
    yellow: "#FFFF00",
    black: "#000000",
    white: "#FFFFFF",
    gray: "#808080",
    orange: "#FFA500",
    purple: "#800080",
    pink: "#FFC0CB",
    brown: "#A52A2A",
    cyan: "#00FFFF",
    magenta: "#FF00FF",
  };

  const lower = colorName.toLowerCase();
  return colorMap[lower] || "#C0C0C0"; // Silver as default
}

export default WorkflowImage;
