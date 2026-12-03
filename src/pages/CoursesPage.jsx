import { useState, useMemo, useEffect } from "react";
import LearningPortal, { PORTAL_HASH } from "../components/Courses/LearningPortal";
import CourseSearch from "../components/Courses/CourseSearch";
import CourseFilters from "../components/Courses/CourseFilters";
import CourseGrid from "../components/Courses/CourseGrid";
import CourseDetailModal from "../components/Courses/CourseDetailModal";
import LearningSection from "../components/Courses/LearningSection";
import PartnersSection from "../components/Courses/PartnersSection";
import CoursesCTA from "../components/Courses/CoursesCTA";
import { coursesList } from "../data/coursesData";
import "./CoursesPage.css";

// Pre-fill the catalog search from links such as /courses?search=python
const getInitialSearch = () => {
  if (typeof window === "undefined") return "";
  return (new URLSearchParams(window.location.search).get("search") || "").slice(0, 100);
};

export default function CoursesPage({ onNavigate }) {
  const [searchQuery, setSearchQuery] = useState(getInitialSearch);
  const [selectedCategory, setSelectedCategory] = useState("ALL");
  const [selectedCourseForModal, setSelectedCourseForModal] = useState(null);

  const scrollToSection = (sectionId) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleSelectCourse = (course) => {
    const targetUrl = `/courses/${course.slug || course.id}`;
    if (onNavigate) {
      onNavigate(targetUrl);
    } else {
      window.location.pathname = targetUrl;
    }
  };

  // Site-search links (?search=… or #track-name) land on the course catalog
  useEffect(() => {
    const { hash, search } = window.location;
    // portal pages (#learn, #course …) open inside the learning portal instead
    const hashTarget = hash ? document.getElementById(hash.slice(1)) : null;
    if ((hash && !hashTarget && !PORTAL_HASH.test(hash)) || new URLSearchParams(search).has("search")) {
      requestAnimationFrame(() => scrollToSection("course-grid"));
    }
  }, []);

  // Compute dynamic counts per category from the master courses list
  const categoryCounts = useMemo(() => {
    const counts = { ALL: coursesList.length };
    coursesList.forEach((course) => {
      counts[course.category] = (counts[course.category] || 0) + 1;
    });
    return counts;
  }, []);

  // Filtered course catalog
  const filteredCourses = useMemo(() => {
    return coursesList.filter((course) => {
      // 1. Category Filter
      if (selectedCategory !== "ALL" && course.category !== selectedCategory) {
        return false;
      }

      // 2. Search Keyword Filter
      if (searchQuery.trim()) {
        const query = searchQuery.toLowerCase().trim();
        const inTitle = course.title.toLowerCase().includes(query);
        const inCat = (course.categoryLabel || "").toLowerCase().includes(query);
        const inDesc = (course.description || "").toLowerCase().includes(query);
        const inOverview = (course.overview || "").toLowerCase().includes(query);
        const inSkills = (course.skills || []).some((s) => s.toLowerCase().includes(query));
        const inProjects = (course.projectsSummary || course.projects || "").toLowerCase().includes(query);

        if (!inTitle && !inCat && !inDesc && !inOverview && !inSkills && !inProjects) {
          return false;
        }
      }

      return true;
    });
  }, [searchQuery, selectedCategory]);

  const handleResetFilters = () => {
    setSearchQuery("");
    setSelectedCategory("ALL");
  };

  const handleInquirePartner = (partner) => {
    // If user clicks request syllabus on a partner card, open modal with relevant partner info or default course
    const relevantCourse = coursesList.find((c) =>
      c.title.toLowerCase().includes(partner.name.toLowerCase())
    ) || coursesList[0];
    setSelectedCourseForModal(relevantCourse);
  };

  return (
    <div className="courses-page-root">
      {/* 1. Spacious Editorial Hero */}
      {/* Learning portal (skillingwithingage.com): landing, courses, course details, student login,
          My Learning, Admin, internships & jobs and the AI chatbot */}
      <LearningPortal />

      {/* 2. Course Search Interface */}
      <CourseSearch
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        selectedCategory={selectedCategory}
        onCategoryChange={setSelectedCategory}
        onReset={handleResetFilters}
        totalResultsCount={filteredCourses.length}
      />

      {/* 3. Sticky Horizontal Category Filter Bar */}
      <CourseFilters
        activeCategory={selectedCategory}
        onSelectCategory={setSelectedCategory}
        categoryCounts={categoryCounts}
      />

      {/* 4. Responsive Course Cards Grid */}
      <CourseGrid
        courses={filteredCourses}
        onSelectCourse={handleSelectCourse}
        onResetFilters={handleResetFilters}
        totalCount={coursesList.length}
      />

      {/* 5. Editorial Learning Experience Section (01 LEARN, 02 BUILD, 03 CERTIFY) */}
      <LearningSection />

      {/* 6. Verified Enterprise Partners Section (Oracle, IBM, Google, NVIDIA) */}
      <PartnersSection onInquirePartner={handleInquirePartner} />

      {/* 7. Admissions & Academic Inquiry CTA */}
      <CoursesCTA onExploreTracks={() => scrollToSection("course-grid")} />

      {/* 8. Interactive Course Detail & Syllabus Modal */}
      <CourseDetailModal
        course={selectedCourseForModal}
        isOpen={!!selectedCourseForModal}
        onClose={() => setSelectedCourseForModal(null)}
      />
    </div>
  );
}
