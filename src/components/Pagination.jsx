
import { FaAngleLeft, FaAngleRight } from "react-icons/fa";


const PaginationComponent = ({ currentPage, totalPages, onPageChange }) => {
  const pages = [];

  for (let i = 1; i <= totalPages; i++) {
    pages.push(i);
  }

  const handlePrev = () => {
    if (currentPage > 1) onPageChange(currentPage - 1);
  };

  const handleNext = () => {
    if (currentPage < totalPages) onPageChange(currentPage + 1);
  };

  return (
    <div className="adminPagination_container">
      <button
        className="adminPagination_navBtn"
        onClick={handlePrev}
        disabled={currentPage === 1}
      >
        <FaAngleLeft />
      </button>

      <div className="adminPagination_pages">
        {pages.map((num) => (
          <button
            key={num}
            onClick={() => onPageChange(num)}
            className={`adminPagination_pageBtn ${
              num === currentPage ? "active" : ""
            }`}
          >
            {num}
          </button>
        ))}
      </div>

      <button
        className="adminPagination_navBtn"
        onClick={handleNext}
        disabled={currentPage === totalPages}
      >
        <FaAngleRight />
      </button>
    </div>
  );
};

export default PaginationComponent;
