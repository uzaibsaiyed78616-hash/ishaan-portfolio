import Navbar from './components/Navbar';
import Header from './components/Header';
import EducationPage from './components/EducationPage';
import SkillsPage from './components/SkillsPage';
import DesignPatentPage from './components/DesignPatentPage';
import AchievementsPage from './components/AchievementsPage';
import ResearchPage from './components/ResearchPage';
import Experience from './components/Experience';
import ContactPage from './components/ContactPage';
import BooksPage from './components/BooksPage';
import AboutPage from './components/AboutPage';


function App() {
  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />
      <Header /> 
      <div id="about"><AboutPage /></div>
      {/* Header mein hi photo aur Intro rahega */}
      
      <div id="education"><EducationPage /></div>
      <div id="skills"><SkillsPage /></div>
      <div id="experience"><Experience /></div>
      <div id="patents"><DesignPatentPage /></div>
      <div id="research"><ResearchPage /></div>
      <div id="achievements"><AchievementsPage /></div>
      <div id="book"><BooksPage /></div>
      <div id="contact"><ContactPage /></div>
    </div>
  );
}
export default App;