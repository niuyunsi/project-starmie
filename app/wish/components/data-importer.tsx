"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { WishData } from "../types";
import { parseWishData, validateWishData } from "../utils/parse-data";
import sampleData from "../sr.json";

interface DataImporterProps {
  onDataLoaded: (data: WishData) => void;
}

export default function DataImporter({ onDataLoaded }: DataImporterProps) {
  const [inputValue, setInputValue] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  
  const handleImport = () => {
    setError("");
    setIsLoading(true);
    
    try {
      const data = parseWishData(inputValue);
      
      if (!data || !validateWishData(data)) {
        setError("Invalid data format. Please paste valid wish data JSON.");
        setIsLoading(false);
        return;
      }
      
      onDataLoaded(data);
      setInputValue("");
    } catch (err) {
      setError("Failed to parse data. Please check the format.");
    } finally {
      setIsLoading(false);
    }
  };
  
  const handleLoadSample = () => {
    setIsLoading(true);
    setError("");
    
    try {
      if (validateWishData(sampleData)) {
        onDataLoaded(sampleData as WishData);
      } else {
        setError("Sample data is invalid");
      }
    } catch (err) {
      setError("Failed to load sample data");
    } finally {
      setIsLoading(false);
    }
  };
  
  return (
    <div className="bg-white rounded-lg shadow-md p-6 mb-6">
      <h2 className="text-2xl font-bold mb-4">Import Wish Data</h2>
      
      <Textarea
        placeholder="Paste your wish data JSON here..."
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
        className="min-h-[150px] mb-4 font-mono text-sm"
      />
      
      {error && (
        <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-md text-red-700 text-sm">
          {error}
        </div>
      )}
      
      <div className="flex gap-3">
        <Button 
          onClick={handleImport} 
          disabled={!inputValue.trim() || isLoading}
          className="flex-1"
        >
          {isLoading ? "Loading..." : "Import Data"}
        </Button>
        
        <Button 
          onClick={handleLoadSample} 
          variant="outline"
          disabled={isLoading}
        >
          Load Sample Data
        </Button>
      </div>
      
      <div className="mt-4 text-sm text-gray-500">
        <p>Paste your wish data in JSON format or load the sample data to see an example.</p>
      </div>
    </div>
  );
}
