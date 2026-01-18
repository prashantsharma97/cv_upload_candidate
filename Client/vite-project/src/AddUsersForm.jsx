import React, { useState } from 'react';
import axios from 'axios';

const AddUsersForm = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone_number, setPhoneNumber] = useState('');
  const [job_title, setJobTitle] = useState('');
  const [city, setCity] = useState('');
  const [pdfFile, setPdfFile] = useState(null);
  const [pdfPreview, setPdfPreview] = useState(null);

  const handlePdfChange = (e) => {
    const file = e.target.files[0];
    if (file && file.type === 'application/pdf') {
      setPdfFile(file);
      setPdfPreview(URL.createObjectURL(file)); // preview
    } else {
      alert('Please upload a PDF only');
    }
  };

  const clearForm = () => {
    setName('');
    setEmail('');
    setPhoneNumber('');
    setJobTitle('');
    setCity('');
    setPdfFile(null);
    setPdfPreview(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const formData = new FormData();
    formData.append('name', name);
    formData.append('email', email);
    formData.append('phone_number', phone_number);
    formData.append('job_title', job_title);
    formData.append('city', city);
    formData.append('pdf', pdfFile);

    try {
      const res = await axios.post(
        'http://localhost:5000/api/add-users',
        formData
      );
      alert('User created successfully ✅');
      clearForm();
      console.log(res.data);
    } catch (err) {
      console.error(err);
      alert('Error ❌');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-100 to-blue-200 flex items-center justify-center p-4">
      <div className="bg-white max-w-md w-full p-8 rounded-2xl shadow-xl">

        <h2 className="text-2xl font-bold text-center mb-6">
          Add User with PDF
        </h2>

        <form onSubmit={handleSubmit} className="space-y-4">

          <input
            className="input"
            placeholder="Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />

          <input
            className="input"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <input
            className="input"
            placeholder="Phone Number"
            value={phone_number}
            onChange={(e) => setPhoneNumber(e.target.value)}
            required
          />

          <input
            className="input"
            placeholder="Job Title"
            value={job_title}
            onChange={(e) => setJobTitle(e.target.value)}
            required
          />

          <input
            className="input"
            placeholder="City"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            required
          />

          {/* PDF Upload */}
          <div className="border-2 border-dashed rounded-lg p-4 text-center">
            <input
              type="file"
              accept="application/pdf"
              onChange={handlePdfChange}
              className="w-full"
              required
            />
            <p className="text-sm text-gray-500 mt-2">
              Upload PDF only
            </p>
          </div>

          {/* PDF Preview */}
          {pdfPreview && (
            <div className="bg-gray-100 p-3 rounded-lg text-center">
              <p className="text-sm font-semibold mb-1">
                PDF Preview:
              </p>
              <a
                href={pdfPreview}
                target="_blank"
                rel="noreferrer"
                className="text-blue-600 underline"
              >
                View PDF
              </a>
            </div>
          )}

          <button
            type="submit"
            className="w-full bg-indigo-600 text-white py-2 rounded-lg hover:bg-indigo-700 transition"
          >
            Submit
          </button>
        </form>
      </div>
    </div>
  );
};

export default AddUsersForm;
