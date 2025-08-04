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

 
    @PostMapping("/contents/upload")
    public ResponseEntity<CourseContent> uploadContent(
            @RequestParam Long courseId,
            @RequestParam String title,
            @RequestParam String url) { 
        try {
            CourseContent content = courseContentService.uploadContent(courseId, title, url);
            return ResponseEntity.ok(content);
        } catch (Exception e) {
            return ResponseEntity.badRequest().build();
        }
    }

    @GetMapping("/contents/course/{courseId}")
    public ResponseEntity<List<CourseContent>> getCourseContent(@PathVariable Long courseId) {
        try {
            List<CourseContent> contents = courseContentService.getContentsByCourse(courseId);
            return ResponseEntity.ok(contents);
        } catch (Exception e) {
            return ResponseEntity.badRequest().build();
        }
    }

    @GetMapping("/courses/{courseId}/content")
    public ResponseEntity<List<CourseContent>> getCourseContentAlternative(@PathVariable Long courseId) {
        try {
            List<CourseContent> contents = courseContentService.getContentsByCourse(courseId);
            return ResponseEntity.ok(contents);
        } catch (Exception e) {
            return ResponseEntity.badRequest().build();
        }
    }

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