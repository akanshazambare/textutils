import React, { useState } from "react";
import { FaPlus, FaMinus } from "react-icons/fa"; // FontAwesome icons

const features = [
  {
    title: "Uppercase & Lowercase",
    description: "Quickly convert all your text to uppercase or lowercase to standardize your content or emphasize certain parts.",
    details: "Use these buttons to instantly change the case of your text. Useful for headings, emphasis, or formatting documents."
  },
  {
    title: "Capitalize Words & Sentence Case",
    description: "Capitalize the first letter of every word or every sentence to make your text readable and professional.",
    details: "Sentence case capitalizes the first letter of each sentence. Capitalize Words capitalizes the first letter of each word."
  },
  {
    title: "Remove Extra Spaces",
    description: "Automatically clean up unnecessary spaces in your text to improve formatting and readability.",
    details: "Extra spaces can appear due to copy-pasting or typing errors. This feature trims them all efficiently."
  },
  {
    title: "Copy, Download, Speak",
    description: "Easily copy text to clipboard, download it as a .txt file, or listen to your text using text-to-speech.",
    details: "Copy saves text to clipboard, Download generates a .txt file, and Speak reads your text aloud using your browser's TTS."
  },

  {
    title: "Find & Replace",
    description: "Find any word or phrase and replace it instantly throughout your text for efficient editing.",
    details: "Quickly replace multiple occurrences of a word. Useful for editing large paragraphs or correcting repeated mistakes."
  },
  {
    title: "Dark / Light Mode",
    description: "Switch between light and dark mode for comfortable reading and editing at any time of day.",
    details: "Toggle dark mode for nighttime reading or light mode for daylight. Improves accessibility and comfort."
  }
];

function About({ darkMode }) {
  const [expandedIndex, setExpandedIndex] = useState(null);

  const toggleExpand = (index) => {
    setExpandedIndex(expandedIndex === index ? null : index);
  };

  return (
    <div className={`about-page ${darkMode ? "dark" : "light"}`}>
      <h1 className="about-heading">About TextUtils</h1>
      <p className="about-description">
        TextUtils is a powerful text utility web app designed to make text manipulation easy and efficient. Explore its features below:
      </p>

      <div className="features-grid">
        {features.map((feature, index) => (
          <div
            key={index}
            className={`feature-card ${expandedIndex === index ? "expanded" : ""}`}
            onClick={() => toggleExpand(index)}
          >
            <div className="feature-header">
              <h3 className="feature-title">{feature.title}</h3>
              <span className="feature-icon">
                {expandedIndex === index ? <FaMinus /> : <FaPlus />}
              </span>
            </div>
            <p className="feature-description">{feature.description}</p>
            <div className={`feature-details-wrapper ${expandedIndex === index ? "show" : ""}`}>
              <p className="feature-details">{feature.details}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default About;
