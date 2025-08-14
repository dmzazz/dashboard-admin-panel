// components/PaginationComponents.tsx
import type { FC } from "react";
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "../ui/pagination";

interface PaginationComponentsProps {
  currentPage: number;
  limit: number;
  totalItems: number;
  handlePreviousPagination: (e: React.MouseEvent<HTMLAnchorElement>) => void;
  handleNextPagination: (e: React.MouseEvent<HTMLAnchorElement>) => void;
}

const PaginationComponents: FC<PaginationComponentsProps> = ({
  currentPage,
  limit,
  totalItems,
  handlePreviousPagination,
  handleNextPagination,
}) => {
  return (
    <Pagination className="mt-4 flex justify-end">
      <PaginationContent>
        {/* Previous Page*/}
        <PaginationItem>
          <PaginationPrevious
            onClick={handlePreviousPagination}
            className="cursor-pointer"
          />
        </PaginationItem>

        {currentPage > 1 && (
          <PaginationItem>
            <PaginationLink
              onClick={handlePreviousPagination}
              isActive={currentPage === currentPage - 1}
              className="bg-gray-300"
            >
              {currentPage - 1}
            </PaginationLink>
          </PaginationItem>
        )}

        {/* Current Page */}
        <PaginationItem>
          <PaginationLink isActive>{currentPage}</PaginationLink>
        </PaginationItem>

        {/* Next Page */}
        {totalItems === limit && (
          <PaginationItem>
            <PaginationLink
              onClick={handleNextPagination}
              isActive={currentPage === currentPage + 1}
              className="cursor-pointer bg-gray-300"
            >
              {currentPage + 1}
            </PaginationLink>
          </PaginationItem>
        )}

        <PaginationItem>
          <PaginationNext
            onClick={handleNextPagination}
            className="cursor-pointer"
          />
        </PaginationItem>
      </PaginationContent>
    </Pagination>
  );
};

export default PaginationComponents;
