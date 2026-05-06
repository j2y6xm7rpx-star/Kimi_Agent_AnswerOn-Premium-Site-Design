import { Routes, Route } from 'react-router'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import Home from '@/pages/Home'
import StudentDashboard from '@/pages/StudentDashboard'
import SchoolDashboard from '@/pages/SchoolDashboard'
import Pricing from '@/pages/Pricing'
import HowItWorks from '@/pages/HowItWorks'
import FAQ from '@/pages/FAQ'
import Profile from '@/pages/Profile'
import Analytics from '@/pages/Analytics'
import ClassDetail from '@/pages/ClassDetail'
import StudentDetail from '@/pages/StudentDetail'
import HomeworkDetail from '@/pages/HomeworkDetail'
import Onboarding from '@/pages/Onboarding'
import NotFound from '@/pages/NotFound'

export default function App() {
  return (
    <div className="min-h-screen bg-ivory">
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/student" element={<StudentDashboard />} />
          <Route path="/school" element={<SchoolDashboard />} />
          <Route path="/pricing" element={<Pricing />} />
          <Route path="/how-it-works" element={<HowItWorks />} />
          <Route path="/faq" element={<FAQ />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/settings" element={<Profile />} />
          <Route path="/analytics" element={<Analytics />} />
          <Route path="/class-detail" element={<ClassDetail />} />
          <Route path="/student-detail" element={<StudentDetail />} />
          <Route path="/homework-detail" element={<HomeworkDetail />} />
          <Route path="/onboarding" element={<Onboarding />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </div>
  )
}
