import React, { useEffect, useState } from "react";
import axios from "axios";

const CourseContentList = ({ courseId }) => {
  const [contents, setContents] = useState([]);

  useEffect(() => {
    const fetchContents = async () => {
      try {
        const response = await axios.get(
          `http://localhost:8080/api/course-contents/course/${courseId}`
        );
        setContents(response.data);
      } catch (error) {
        console.error("Error loading contents:", error);
      }
    };

    fetchContents();
  }, [courseId]);

  return (
    <div className="bg-white rounded-lg p-6 border border-gray-200 shadow-sm">
      <h3 className="text-xl font-semibold text-gray-800 mb-4">Course Materials</h3>
      
      {contents.length > 0 ? (
        <div className="space-y-6">
          {contents.map((content) => (
            <div key={content.id} className="bg-gray-50 rounded-lg p-6 border border-gray-200">
              <h2 className="text-xl font-semibold text-gray-800 mb-3">
                {content.title}
              </h2>
              <p className="text-gray-600 leading-relaxed whitespace-pre-wrap">
                {content.fileUrl}
              </p>
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-8">
          <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <svg className="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
          </div>
          <p className="text-gray-500">No content available for this course yet.</p>
        </div>
      )}
    </div>
  );
};

export default CourseContentList;
