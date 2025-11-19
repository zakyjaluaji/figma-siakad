import { createContext, useContext, useState, ReactNode } from "react";

interface FilterContextType {
  selectedProdi: string;
  selectedTahun: string;
  setSelectedProdi: (prodi: string) => void;
  setSelectedTahun: (tahun: string) => void;
}

const FilterContext = createContext<FilterContextType | undefined>(undefined);

export function FilterProvider({ children }: { children: ReactNode }) {
  const [selectedProdi, setSelectedProdi] = useState("");
  const [selectedTahun, setSelectedTahun] = useState("");

  return (
    <FilterContext.Provider
      value={{
        selectedProdi,
        selectedTahun,
        setSelectedProdi,
        setSelectedTahun,
      }}
    >
      {children}
    </FilterContext.Provider>
  );
}

export function useFilter() {
  const context = useContext(FilterContext);
  if (context === undefined) {
    throw new Error("useFilter must be used within a FilterProvider");
  }
  return context;
}
