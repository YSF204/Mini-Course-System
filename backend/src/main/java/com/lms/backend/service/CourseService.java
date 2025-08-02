package com.lms.backend.service;

import com.lms.backend.model.Course;
import com.lms.backend.model.User;
import com.lms.backend.model.Enrollment;
import com.lms.backend.repository.CourseRepository;
import com.lms.backend.repository.UserRepository;
import com.lms.backend.repository.EnrollmentRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class CourseService {

    @Autowired
    private CourseRepository courseRepository;

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private EnrollmentRepository enrollmentRepository;

    public List<Course> getAllCourses() {
        return courseRepository.findAll();
    }

    public Optional<Course> getCourseById(Long id) {
        return courseRepository.findById(id);
    }

    public Course createCourse(Course course) {
        return courseRepository.save(course);
    }

    public void deleteCourse(Long id) {
        // First delete all enrollments for this course
        List<Enrollment> enrollments = enrollmentRepository.findByCourseId(id);
        enrollmentRepository.deleteAll(enrollments);
        
        // Then delete the course (CourseContent will be deleted automatically due to cascade)
        courseRepository.deleteById(id);
    }

    public List<Course> getCoursesByInstructorId(Long instructorId) {
        return courseRepository.findByInstructor_Id(instructorId);
    }

    public Course assignInstructorToCourse(Long courseId, Long instructorId) {
        Optional<Course> courseOpt = courseRepository.findById(courseId);
        Optional<User> instructorOpt = userRepository.findById(instructorId);

        if (courseOpt.isPresent() && instructorOpt.isPresent()) {
            Course course = courseOpt.get();
            User instructor = instructorOpt.get();

            course.setInstructor(instructor);
            course.setInstructorName(instructor.getName());

            return courseRepository.save(course);
        } else {
            throw new RuntimeException("Course or Instructor not found");
        }
    }
}
