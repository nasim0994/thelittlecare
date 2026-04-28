import '@/assets/css/pagination.css';
import React, { useEffect, useState } from 'react';
import { MdNavigateNext, MdArrowBackIos } from 'react-icons/md';
import { useSearchParams } from 'react-router-dom';

interface IPaginationProps {
  pages: number;
  currentPage: number;
  setCurrentPage: React.Dispatch<React.SetStateAction<number>>;
}

export default function Pagination({ pages, currentPage, setCurrentPage }: IPaginationProps) {
  const numberOfPages: number[] = [];
  for (let i = 1; i <= pages; i++) {
    numberOfPages.push(i);
  }

  const [arrOfCurrButtons, setArrOfCurrButtons] = useState<(number | string)[]>([]);
  const [, setSearchParams] = useSearchParams();

  useEffect(() => {
    let tempNumberOfPages: (number | string)[] = [];
    const dots = '...';

    if (numberOfPages.length < 6) {
      tempNumberOfPages = numberOfPages;
    } else if (currentPage >= 1 && currentPage <= 3) {
      tempNumberOfPages = [1, 2, 3, 4, dots, numberOfPages.length];
    } else if (currentPage === 4) {
      const sliced = numberOfPages.slice(0, 5);
      tempNumberOfPages = [...sliced, dots, numberOfPages.length];
    } else if (currentPage > 4 && currentPage < numberOfPages.length - 2) {
      const sliced1 = numberOfPages.slice(currentPage - 2, currentPage);
      const sliced2 = numberOfPages.slice(currentPage, currentPage + 1);
      tempNumberOfPages = [1, dots, ...sliced1, ...sliced2, dots, numberOfPages.length];
    } else if (currentPage >= numberOfPages.length - 2) {
      const sliced = numberOfPages.slice(numberOfPages.length - 4);
      tempNumberOfPages = [1, dots, ...sliced];
    }

    setArrOfCurrButtons(tempNumberOfPages);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentPage, pages]);

  // 👇 Pagination page change handler with URL update
  const handlePageChange = (page: number) => {
    setCurrentPage(page);

    setSearchParams((prev) => {
      const params = new URLSearchParams(prev.toString());
      params.set('page', String(page));
      return params;
    });
  };

  return (
    <div className="pagination-container sm:flex">
      {/* Previous Button */}
      <button
        className={`prevBtn ${currentPage === 1 ? 'disabled' : ''}`}
        onClick={() => handlePageChange(currentPage - 1)}
        disabled={currentPage === 1}
      >
        <MdArrowBackIos className="text-sm" />
      </button>

      {/* Page Numbers */}
      {arrOfCurrButtons?.map((item, index) => (
        <button
          key={index}
          className={`pageBtn ${typeof item === 'number' && currentPage === item ? 'active' : ''}`}
          onClick={() => (typeof item === 'number' ? handlePageChange(item) : undefined)}
          disabled={item === '...'}
        >
          {item}
        </button>
      ))}

      {/* Next Button */}
      <button
        className={`nextBtn ${currentPage === numberOfPages.length ? 'disabled' : ''}`}
        onClick={() => handlePageChange(currentPage + 1)}
        disabled={currentPage === numberOfPages.length}
      >
        <MdNavigateNext />
      </button>
    </div>
  );
}
