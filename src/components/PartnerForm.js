import React, { useState } from "react";
import axios from "axios";

const PartnerForm = () => {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [mobile, setMobile] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [company, setCompany] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    const payload = {
      first_name: firstName,
      last_name: lastName,
      email: email,
      mobile: mobile,
      password: password,
      confirm_password: confirmPassword,
    };
    if (company) payload.company = company;

    try {
      const response = await axios.post(
        "https://bo.sarhul.com/api/partner-store",
        payload
      );
      if (response.status === 200) setMessage(response.data.message);
    } catch (error) {
      if (error.response && error.response.status === 422) {
        setMessage(JSON.stringify(error.response.data.errors));
      } else {
        setMessage("Something went wrong. Please try again.");
      }
    }
  };

  return (
    <div style={{ maxWidth: "500px", margin: "auto" }}>
      <h2>Partner Application Form</h2>
      <form onSubmit={handleSubmit}>
        <input type="text" placeholder="First Name" value={firstName} onChange={e=>setFirstName(e.target.value)} required />
        <input type="text" placeholder="Last Name" value={lastName} onChange={e=>setLastName(e.target.value)} required />
        <input type="email" placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} required />
        <input type="text" placeholder="Mobile" value={mobile} onChange={e=>setMobile(e.target.value)} required />
        <input type="password" placeholder="Password" value={password} onChange={e=>setPassword(e.target.value)} required />
        <input type="password" placeholder="Confirm Password" value={confirmPassword} onChange={e=>setConfirmPassword(e.target.value)} required />
        <input type="text" placeholder="Company (Optional)" value={company} onChange={e=>setCompany(e.target.value)} />
        <button type="submit">Submit Partner Request</button>
      </form>
      {message && <p>{message}</p>}
    </div>
  );
};

export default PartnerForm;