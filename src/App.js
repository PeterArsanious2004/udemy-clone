import React, { useState } from "react";
import "./App.css";

function App() {
  // Dummy Data
  const categoriesData = [
    "Development",
    "Business",
    "IT & Software",
    "Design",
    "Marketing",
    "Personal Development"
  ];

  const allCourses = [
  {
    id: 1,
    title: "The Complete JavaScript Course",
    author: "Jonas Schmedtmann",
    rating: 4.7,
    price: 19.99,
    category: "Development",
    image: "https://upload.wikimedia.org/wikipedia/commons/6/6a/JavaScript-logo.png"
  },
  {
    id: 2,
    title: "React - The Complete Guide",
    author: "Maximilian Schwarzmüller",
    rating: 4.6,
    price: 17.99,
    category: "Development",
    image: "https://upload.wikimedia.org/wikipedia/commons/a/a7/React-icon.svg"
  },
  {
    id: 3,
    title: "Business Strategy Masterclass",
    author: "Harvard Instructor",
    rating: 4.8,
    price: 14.99,
    category: "Business",
    image: "https://images.pexels.com/photos/3184298/pexels-photo-3184298.jpeg"
  }
];



  const topicsData = [
    { name: "Python", courses: 2500 },
    { name: "React", courses: 1800 },
    { name: "Excel", courses: 900 },
    { name: "Graphic Design", courses: 500 }
  ];

  const companiesData = [
  { name: "Apple", logo: "https://upload.wikimedia.org/wikipedia/commons/f/fa/Apple_logo_black.svg" },
  { name: "Netflix", logo: "https://upload.wikimedia.org/wikipedia/commons/0/08/Netflix_2015_logo.svg" },
  { name: "Atlassian", logo: "https://cdn.worldvectorlogo.com/logos/atlassian.svg" },
  { name: "Volkswagen", logo: "https://cdn.worldvectorlogo.com/logos/volkswagen-9.svg" }
];


  // State
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  // Filter courses
  const filteredCourses = allCourses.filter(course => {
    return (
      (selectedCategory === "All" || course.category === selectedCategory) &&
      (searchTerm === "" ||
        course.title.toLowerCase().includes(searchTerm.toLowerCase()))
    );
  });

  return (
    <div>
      <Navbar searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
      <SearchBanner setSearchTerm={setSearchTerm} />
      <CategoriesBar
        categories={categoriesData}
        selected={selectedCategory}
        onSelect={setSelectedCategory}
      />
      <FeaturedCourses courses={filteredCourses} />
      <TopicSection topics={topicsData} />
      <TrustedCompanies companies={companiesData} />
    </div>
  );
}

//////////////////////////////////////////////////
// COMPONENTS
//////////////////////////////////////////////////

// NAVBAR
// NAVBAR
function Navbar({ searchTerm, setSearchTerm }) {
  return (
    <nav className="nav">
      <h2 className="logo">Udemy</h2> {/* Add this class */}

      <input
        type="text"
        placeholder="Search for anything"
        className="search"
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />

      <button className="nav-btn login-btn">Login</button> {/* Add classes */}
      <button className="nav-btn signup-btn">Sign Up</button> {/* Add classes */}
    </nav>
  );
}


// BANNER
function SearchBanner({ setSearchTerm }) {
  const [localInput, setLocalInput] = useState("");

  return (
    <section className="banner">
      <h1>Unlock your potential</h1>

      <input
        type="text"
        placeholder="What do you want to learn?"
        className="banner-input"
        value={localInput}
        onChange={(e) => setLocalInput(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Enter") setSearchTerm(localInput);
        }}
      />
    </section>
  );
}

// CATEGORIES
function CategoriesBar({ categories, selected, onSelect }) {
  return (
    <div className="categories">
      <span
        className={selected === "All" ? "category-selected" : "category-item"}
        onClick={() => onSelect("All")}
      >
        All
      </span>

      {categories.map((cat) => (
        <span
          key={cat}
          className={selected === cat ? "category-selected" : "category-item"}
          onClick={() => onSelect(cat)}
        >
          {cat}
        </span>
      ))}
    </div>
  );
}

// FEATURED COURSES
function FeaturedCourses({ courses }) {
  return (
    <section className="section">
      <h2>Featured Courses</h2>

      <div className="course-list">
        {courses.length > 0 ? (
          courses.map((c) => <CourseCard key={c.id} course={c} />)
        ) : (
          <p>No courses found.</p>
        )}
      </div>
    </section>
  );
}

// COURSE CARD
function CourseCard({ course }) {
  return (
    <div className="card">
      <img src={course.image} alt={course.title} className="card-img" />
      <h3>{course.title}</h3>
      <p>{course.author}</p>
      <p>⭐ {course.rating}</p>
      <b>${course.price}</b>
    </div>
  );
}

// TOPICS
function TopicSection({ topics }) {
  return (
    <section className="section">
      <h2>Topics Recommended for You</h2>

      <div className="topic-list">
        {topics.map((t) => (
          <div key={t.name} className="topic-card">
            <h3>{t.name}</h3>
            <p>{t.courses} courses</p>
          </div>
        ))}
      </div>
    </section>
  );
}

// TRUSTED COMPANIES
function TrustedCompanies({ companies }) {
  return (
    <section className="section">
      <h2>Trusted by Companies</h2>

      <div className="company-list">
        {companies.map((c) => (
          <img key={c.name} src={c.logo} alt={c.name} className="company-logo" />
        ))}
      </div>
    </section>
  );
}

export default App;
