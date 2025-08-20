// src/App.js

import React, { useState } from 'react';
import './App.css'; // This will contain the CSS from the <style> block and links

// FloatingEmoji Component
const FloatingEmoji = ({ emoji, delay, top, left, right, bottom }) => {
  const style = {
    animationDelay: delay,
    top,
    left,
    right,
    bottom,
  };
  return (
    <div
      className="fixed text-4xl floating-emoji"
      style={style}
    >
      {emoji}
    </div>
  );
};

// FormSection Component
const FormSection = ({ title, description, icon, iconBg, children }) => (
  <div className="form-card bg-white rounded-xl p-6 sm:p-8 shadow-md">
    <div className="flex items-start">
      <div className={`${iconBg} p-2 rounded-lg mr-4`}>
        <span className="text-2xl">{icon}</span>
      </div>
      <div>
        <h3 className="text-xl font-bold text-gray-800">{title}</h3>
        <p className="text-sm text-gray-500">{description}</p>
      </div>
    </div>
    <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-6">
      {children}
    </div>
  </div>
);

// InputField Component
const InputField = ({ label, type, id, placeholder, required = false, emoji, spanClass, inputClass, min, max }) => (
  <div className="sm:col-span-3">
    <label htmlFor={id} className="block text-sm font-medium text-gray-700">
      {label}{required && '*'}
    </label>
    <div className="mt-1 relative">
      <input
        required={required}
        type={type}
        id={id}
        min={min}
        max={max}
        className={`input-focus w-full rounded-lg border-2 p-3 ${inputClass}`}
        placeholder={placeholder}
      />
      {emoji && <span className={`absolute right-3 top-3 ${spanClass}`}>{emoji}</span>}
    </div>
  </div>
);

// SelectField Component
const SelectField = ({ label, id, required = false, inputClass, options }) => (
  <div className="sm:col-span-3">
    <label htmlFor={id} className="block text-sm font-medium text-gray-700">
      {label}{required && '*'}
    </label>
    <div className="mt-1">
      <select
        required={required}
        id={id}
        className={`input-focus w-full rounded-lg border-2 p-3 ${inputClass}`}
      >
        <option value="">Select</option>
        {options.map((option, index) => (
          <option key={index} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </div>
  </div>
);

// TextareaField Component
const TextareaField = ({ label, id, rows, placeholder, required = false, emoji, spanClass, inputClass }) => (
  <div className="sm:col-span-6">
    <label htmlFor={id} className="block text-sm font-medium text-gray-700">
      {label}{required && '*'}
    </label>
    <div className="mt-1 relative">
      <textarea
        required={required}
        id={id}
        rows={rows}
        className={`input-focus w-full rounded-lg border-2 p-3 ${inputClass}`}
        placeholder={placeholder}
      ></textarea>
      {emoji && <span className={`absolute right-3 top-3 ${spanClass}`}>{emoji}</span>}
    </div>
  </div>
);

// App Component
function App() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isValid, setIsValid] = useState(true);

  const handleSubmit = (e) => {
    e.preventDefault();

    // In a real app, you would handle form state with React hooks
    // and perform validation more robustly.
    const form = e.target;
    const isFormValid = form.checkValidity();
    setIsValid(isFormValid);

    if (isFormValid) {
      setIsSubmitting(true);
      setTimeout(() => {
        alert('🎉 Application submitted to Cheayto Coaching!\nOur team will review your information shortly.');
        form.reset();
        setIsSubmitting(false);
      }, 1500);
    }
  };

  return (
    <div className="min-h-screen">
      {/* Floating Coach Elements */}
      <FloatingEmoji emoji="👩‍🏫" delay="0.2s" top="2.5rem" left="2.5rem" />
      <FloatingEmoji emoji="📈" delay="0.5s" bottom="25%" right="5rem" />
      <FloatingEmoji emoji="💡" delay="0.7s" top="33.333333%" left="25%" />

      <div className="container mx-auto py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto">
          {/* Header with Cheayto Branding */}
          <div className="text-center mb-12 animate__animated animate__fadeInDown">
            <div className="mx-auto mb-6">
              <h1 className="text-5xl font-bold cheayto-gradient inline-block">
                Cheayto<span className="text-gray-800">Coaching</span>
              </h1>
            </div>
            <h2 className="text-3xl font-bold text-gray-800">
              Future Stars Registration
            </h2>
            <p className="mt-2 text-lg text-gray-600">
              Where potential meets guidance!
            </p>
            <div className="mt-4 flex justify-center">
              <div className="w-24 h-1 bg-gradient-to-r from-orange-400 to-pink-500 rounded-full"></div>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-8">
            {/* Personal Info Section */}
            <FormSection
              title="Your Superstar Profile"
              description="Let's get to know the real you!"
              icon="👤"
              iconBg="bg-pink-100"
            >
              <InputField
                label="Full Name"
                type="text"
                id="name"
                required
                placeholder="Your full name"
                emoji="✏️"
                spanClass="text-orange-400"
                inputClass="border-orange-100 focus:border-orange-300"
                smColSpan="3"
              />
              <InputField
                label="Age"
                type="number"
                id="age"
                required
                placeholder="Years of awesomeness"
                emoji="🎂"
                spanClass="text-blue-400"
                inputClass="border-blue-100 focus:border-blue-300"
                min="16"
                max="40"
                smColSpan="3"
              />
              <InputField
                label="Email"
                type="email"
                id="email"
                required
                placeholder="you@example.com"
                emoji="✉️"
                spanClass="text-green-400"
                inputClass="border-green-100 focus:border-green-300"
                smColSpan="4"
              />
              <SelectField
                label="Gender"
                id="gender"
                required
                inputClass="border-purple-100 focus:border-purple-300"
                options={[
                  { value: 'male', label: 'Male' },
                  { value: 'female', label: 'Female' },
                  { value: 'other', label: 'Other' },
                ]}
                smColSpan="2"
              />
            </FormSection>

            {/* Education Section */}
            <FormSection
              title="Learning Journey"
              description="Where have you been sharpening your skills?"
              icon="🎓"
              iconBg="bg-blue-100"
            >
              <InputField
                label="University Name"
                type="text"
                id="university"
                required
                placeholder="Your alma mater"
                emoji="🏛️"
                spanClass="text-indigo-400"
                inputClass="border-indigo-100 focus:border-indigo-300"
                smColSpan="4"
              />
              <SelectField
                label="Graduation Status"
                id="graduation"
                required
                inputClass="border-yellow-100 focus:border-yellow-300"
                options={[
                  { value: 'graduated', label: 'Graduated' },
                  { value: 'final-year', label: 'Final Year' },
                  { value: 'pre-final-year', label: 'Pre-Final Year' },
                ]}
                smColSpan="2"
              />
            </FormSection>

            {/* Professional Section */}
            <FormSection
              title="Career Aspirations"
              description="Let's shape your future together!"
              icon="💼"
              iconBg="bg-purple-100"
            >
              <SelectField
                label="Desired Role"
                id="position"
                required
                inputClass="border-pink-100 focus:border-pink-300"
                options={[
                  { value: 'intern', label: 'Intern' },
                  { value: 'junior', label: 'Junior Position' },
                  { value: 'mid-level', label: 'Mid-Level' },
                ]}
                smColSpan="3"
              />
              <InputField
                label="Experience (Years)"
                type="number"
                id="experience"
                required
                placeholder="0"
                emoji="⏳"
                spanClass="text-teal-400"
                inputClass="border-teal-100 focus:border-teal-300"
                min="0"
                max="10"
                smColSpan="3"
              />
              <TextareaField
                label="Your Superpowers"
                id="skills"
                rows="3"
                required
                placeholder="Programming, Design, Leadership..."
                emoji="🦸"
                spanClass="text-red-400"
                inputClass="border-red-100 focus:border-red-300"
              />
              <TextareaField
                label="Your Story"
                id="description"
                rows="4"
                required
                placeholder="Tell us about your journey and goals..."
                emoji="📖"
                spanClass="text-orange-400"
                inputClass="border-orange-100 focus:border-orange-300"
              />
              {/* CV Upload */}
              <div className="sm:col-span-6">
                <label htmlFor="cv" className="block text-sm font-medium text-gray-700">
                  Upload Your CV*
                </label>
                <div className="mt-2">
                  <label className="w-full flex flex-col items-center px-4 py-6 bg-white text-blue-500 rounded-lg border-2 border-dashed border-blue-200 cursor-pointer hover:bg-blue-50 transition-all">
                    <svg
                      className="w-8 h-8 mb-2"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"
                      ></path>
                    </svg>
                    <span className="font-medium">Click to upload</span>
                    <span className="text-xs text-gray-500">PDF, DOCX (Max 5MB)</span>
                    <input id="cv" type="file" className="hidden" accept=".pdf,.doc,.docx" required />
                  </label>
                </div>
              </div>
            </FormSection>

            {/* Social Section */}
            <FormSection
              title="Digital Footprint"
              description="Where can we find more about you?"
              icon="🌐"
              iconBg="bg-yellow-100"
            >
              <div className="sm:col-span-3">
                <label htmlFor="github" className="block text-sm font-medium text-gray-700">GitHub</label>
                <div className="mt-1 flex rounded-lg shadow-sm">
                  <span className="inline-flex items-center px-3 rounded-l-lg border border-r-0 border-gray-300 bg-gray-50 text-gray-500">github.com/</span>
                  <input type="text" id="github" className="input-focus flex-1 rounded-r-lg border-2 border-l-0 border-gray-200 p-3" />
                </div>
              </div>
              <div className="sm:col-span-3">
                <label htmlFor="linkedin" className="block text-sm font-medium text-gray-700">LinkedIn</label>
                <div className="mt-1 flex rounded-lg shadow-sm">
                  <span className="inline-flex items-center px-3 rounded-l-lg border border-r-0 border-gray-300 bg-gray-50 text-gray-500">linkedin.com/in/</span>
                  <input type="text" id="linkedin" className="input-focus flex-1 rounded-r-lg border-2 border-l-0 border-gray-200 p-3" />
                </div>
              </div>
            </FormSection>

            {/* Form Actions */}
            <div className="flex flex-col sm:flex-row justify-end gap-3 pt-6">
              <button
                type="reset"
                className="px-6 py-3 border-2 border-gray-300 rounded-lg font-medium text-gray-700 hover:bg-gray-50 transition-all"
              >
                Start Over
              </button>
              <button
                type="submit"
                className={`px-6 py-3 bg-gradient-to-r from-orange-500 to-pink-500 rounded-lg font-medium text-white transition-all transform hover:scale-105 shadow-lg
                  ${!isValid ? 'animate__animated animate__shakeX' : ''}
                  ${isSubmitting ? 'animate__animated animate__tada' : ''}
                `}
              >
                {isSubmitting ? 'Submitting...' : 'Submit Application'}
              </button>
            </div>
          </form>

          {/* Brand Footer */}
          <div className="mt-16 text-center">
            <div className="text-sm text-gray-500 mb-2">Proudly powered by</div>
            <div className="text-2xl font-bold cheayto-gradient">
              Cheayto<span className="text-gray-800">Coaching</span>
            </div>
            <div className="mt-2 text-xs text-gray-400">
              Unlocking potential since 2023
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;