// src/App.js
import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import PostJob from "./pages/PostJob";
import NavBar from "./components/Navbar"; 
import RecruiterRegister from "./pages/RecruiterRegister";
import RecruiterDashboard from "./pages/RecruiterDashboard";
import RecruiterInfo from "./pages/RecruiterInfo";
import RegisterCandidate from "./pages/RegisterCandidate";
import CandidateDashboard from "./pages/CandidateDashboard";
import MyApplications from "./pages/MyApplications";
import ViewCandidateProfile from "./pages/ViewCandidateProfile";
import ViewApplicants from './pages/ViewApplicants';
import RecruiterProfileForm from "./pages/RecruiterProfileForm";
import ViewCandidate from "./pages/ViewCandidate";
import CandidateDetails from "./pages/CandidateDetails";
import CandidateProfile from './pages/CandidateProfile';
import MyProfile from './pages/MyProfile';
import ForgotPassword from "./pages/ForgotPassword";
import Subscription from "./pages/Subscription";
import PaymentSuccess from "./pages/PaymentSuccess";
import PaymentCancel from "./pages/PaymentCancel";
import Internships from "./pages/Internships";
import SubscriptionPlans from "./pages/SubscriptionPlans";




function App() {
  return (
    <Router>
      <div>
        {/* ✅ Reusable Navigation Bar */}
        <NavBar />

        {/* ✅ Page Routes */}
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/post-job" element={<PostJob />} />
          <Route path="/recruiter" element={<RecruiterRegister />} />
          <Route path="/recruiter-info" element={<RecruiterInfo />} />
          <Route path="/recruiter-dashboard" element={<RecruiterDashboard />} />
          <Route path="/register-candidate" element={<RegisterCandidate />} />
          <Route path="/my-applications" element={<MyApplications />} />
          <Route path="/candidate/:candidateId" element={<ViewCandidateProfile />} />
          <Route path="/recruiter/jobs/:jobId/applicants" element={<ViewApplicants />} />
          <Route path="/recruiter/profile" element={<RecruiterProfileForm />} />
          <Route path="/candidate/:id" element={<CandidateDetails />} />
          <Route path="/candidate-profile" element={<CandidateProfile />} />
          <Route path="/my-profile" element={<MyProfile />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
          <Route path="/payment-success" element={<PaymentSuccess />} />
          <Route path="/payment-cancel" element={<PaymentCancel />} />
          <Route path="/subscription" element={<SubscriptionPlans />} />
          <Route path="/internships" element={<Internships />} />

          



        </Routes>
      </div>
    </Router>
  );
}

export default App;
