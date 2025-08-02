package com.lms.backend.service;

import com.lms.backend.model.Course;
import com.lms.backend.model.CourseContent;
import com.lms.backend.repository.CourseContentRepository;
import com.lms.backend.repository.CourseRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class CourseContentService {

    @Autowired
    private CourseContentRepository contentRepository;

    @Autowired
    private CourseRepository courseRepository;

    public CourseContent uploadContent(Long courseId, String title, String content) {
        Course course = courseRepository.findById(courseId).orElseThrow();
        CourseContent courseContent = new CourseContent();
        courseContent.setTitle(title);
        courseContent.setContent(content);
        courseContent.setCourse(course);
        return contentRepository.save(courseContent);
    }

    public List<CourseContent> getContentsByCourse(Long courseId) {
        return contentRepository.findByCourseId(courseId);
    }
}
