import React, { useState, useRef, useEffect } from "react";
import { Search, X, ArrowRight } from "lucide-react";
import { useSearch } from "../../context/SearchContext";
import SearchDropdown from "./SearchDropdown";
import "./NavbarSearch.css";

export default function NavbarSearch({ currentPath = "/", onNavigate }) {
  const {
    searchQuery,
    setSearchQuery,
    searchResults,
    groupedResults,
    isDropdownOpen,
    setIsDropdownOpen,
    setActiveSource,
    triggerScrollToMainSearch,
    executeResultClick,
  } = useSearch();

  const [isExpanded, setIsExpanded] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState(-1);
  const containerRef = useRef(null);
  const inputRef = useRef(null);

  // Close dropdown and collapse if empty on outside click
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setIsDropdownOpen(false);
        if (!searchQuery.trim()) {
          setIsExpanded(false);
        }
      }
    };
    document.addEventListener("pointerdown", handleClickOutside);
    return () => document.removeEventListener("pointerdown", handleClickOutside);
  }, [searchQuery, setIsDropdownOpen]);

  // Keyboard navigation through search suggestions
  const handleKeyDown = (e) => {
    if (e.key === "Escape") {
      setIsDropdownOpen(false);
      inputRef.current?.blur();
      return;
    }

    if (!isDropdownOpen || searchResults.length === 0) return;

    if (e.key === "ArrowDown") {
      e.preventDefault();
      setSelectedIndex((prev) => (prev < searchResults.length - 1 ? prev + 1 : 0));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setSelectedIndex((prev) => (prev > 0 ? prev - 1 : searchResults.length - 1));
    } else if (e.key === "Enter") {
      e.preventDefault();
      if (selectedIndex >= 0 && searchResults[selectedIndex]) {
        executeResultClick(searchResults[selectedIndex], onNavigate);
      } else if (searchResults.length > 0) {
        executeResultClick(searchResults[0], onNavigate);
      }
    }
  };

  const handleInputFocus = () => {
    setActiveSource("navbar");
    setIsExpanded(true);
    if (searchQuery.trim().length > 0) {
      setIsDropdownOpen(true);
    }
  };

  const handleIconClick = (e) => {
    e.preventDefault();
    if (!isExpanded) {
      setIsExpanded(true);
      setTimeout(() => inputRef.current?.focus(), 50);
    } else if (searchQuery.trim().length === 0) {
      // If expanded but empty, scroll smoothly to the main search bar on the homepage!
      triggerScrollToMainSearch({ focus: true, onNavigate, currentPath });
    } else if (searchResults.length > 0) {
      executeResultClick(searchResults[0], onNavigate);
    }
  };

  const handleClear = (e) => {
    e.stopPropagation();
    setSearchQuery("");
    setIsDropdownOpen(false);
    inputRef.current?.focus();
  };

  const handleSelectResult = (item) => {
    executeResultClick(item, onNavigate);
  };

  const handleSuggestionClick = (query) => {
    setSearchQuery(query);
    inputRef.current?.focus();
  };

  return (
    <div
      ref={containerRef}
      className={`navbar-search-wrapper ${isExpanded ? "search-expanded" : ""} ${isDropdownOpen && searchQuery.trim() ? "has-open-dropdown" : ""}`}
    >
      <div className="navbar-search-capsule" onClick={() => !isExpanded && setIsExpanded(true)}>
        <button
          type="button"
          className="navbar-search-btn"
          onClick={handleIconClick}
          aria-label="Search InGage EduTech"
          title="Search courses, careers, projects..."
        >
          <Search size={16} className="navbar-search-icon" />
        </button>

        <input
          ref={inputRef}
          type="text"
          className="navbar-search-input"
          placeholder="Search courses, careers..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          onFocus={handleInputFocus}
          onKeyDown={handleKeyDown}
          aria-label="Search courses, careers, projects"
          autoComplete="off"
        />

        {searchQuery.trim().length > 0 && (
          <button
            type="button"
            className="navbar-search-clear-btn"
            onClick={handleClear}
            aria-label="Clear search"
          >
            <X size={13} />
          </button>
        )}
      </div>

      {/* Navbar Search Suggestions Dropdown */}
      <SearchDropdown
        isOpen={isDropdownOpen && isExpanded}
        searchResults={searchResults}
        groupedResults={groupedResults}
        searchQuery={searchQuery}
        selectedIndex={selectedIndex}
        onSelectResult={handleSelectResult}
        onSuggestionClick={handleSuggestionClick}
        variant="navbar"
      />
    </div>
  );
}
