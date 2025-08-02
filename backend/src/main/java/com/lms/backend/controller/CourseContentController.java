package com.lms.backend.controller;

import com.lms.backend.model.CourseContent;
import com.lms.backend.service.CourseContentService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api")
@CrossOrigin(origins = {"http://localhost:5173", "http://localhost:5174", "http://localhost:3000"}, allowCredentials = "true")
public class CourseContentController {

    @Autowired
    private CourseContentService courseContentService;

    // Handle text content upload
    @PostMapping("/contents/upload")
    public ResponseEntity<CourseContent> uploadContent(
            @RequestParam Long courseId,
            @RequestParam String title,
            @RequestParam String url) { // url parameter contains the content text
        try {
            CourseContent content = courseContentService.uploadContent(courseId, title, url);
            return ResponseEntity.ok(content);
        } catch (Exception e) {
            return ResponseEntity.badRequest().build();
        }
    }

    // Get course content
    @GetMapping("/contents/course/{courseId}")
    public ResponseEntity<List<CourseContent>> getCourseContent(@PathVariable Long courseId) {
        try {
            List<CourseContent> contents = courseContentService.getContentsByCourse(courseId);
            return ResponseEntity.ok(contents);
        } catch (Exception e) {
            return ResponseEntity.badRequest().build();
        }
    }

    // Alternative endpoint for course content (used by courses.jsx)
    @GetMapping("/courses/{courseId}/content")
    public ResponseEntity<List<CourseContent>> getCourseContentAlternative(@PathVariable Long courseId) {
        try {
            List<CourseContent> contents = courseContentService.getContentsByCourse(courseId);
            return ResponseEntity.ok(contents);
        } catch (Exception e) {
            return ResponseEntity.badRequest().build();
        }
    }

    // Legacy endpoint for compatibility
    @GetMapping("/course-contents/course/{courseId}")
    public ResponseEntity<List<CourseContent>> getCourseContentLegacy(@PathVariable Long courseId) {
        try {
            List<CourseContent> contents = courseContentService.getContentsByCourse(courseId);
            return ResponseEntity.ok(contents);
        } catch (Exception e) {
            return ResponseEntity.badRequest().build();
        }
    }
}