package com.lms.backend.controller;

import com.lms.backend.model.User;
import com.lms.backend.model.Role;
import com.lms.backend.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.Optional;

@RestController
@RequestMapping("/api/auth")
public class AuthencatinController {

    @Autowired
    private UserRepository userRepository;

    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody LoginData loginData) {
        Optional<User> userOpt = userRepository.findByEmail(loginData.email);

        if (userOpt.isPresent()) {
            User user = userOpt.get();

            // Direct password comparison (plain text)
            if (loginData.password.equals(user.getPassword())) {
                return ResponseEntity.ok(new LoginResponse(user));
            }
        }
        return ResponseEntity.status(401).body("Invalid email or password");
    }

    @PostMapping("/register")
    public ResponseEntity<?> register(@RequestBody RegisterData registerData) {
        if (userRepository.findByEmail(registerData.email).isPresent()) {
            return ResponseEntity.badRequest().body("Email already exists");
        }

        User user = new User();
        user.setName(registerData.name);
        user.setEmail(registerData.email);
        user.setPassword(registerData.password);
        user.setRole(Role.USER);
        user.setUsername(registerData.name.toLowerCase().replace(" ", "_"));

        User savedUser = userRepository.save(user);
        return ResponseEntity.ok(new LoginResponse(savedUser));
    }

    public static class LoginData {
        public String email;
        public String password;
    }

    public static class RegisterData {
        public String name;
        public String email;
        public String password;
    }

    public static class UserResponse {
        public Long id;
        public String name;
        public String email;
        public String role;
        public String username;

        public UserResponse(User user) {
            this.id = user.getId();
            this.name = user.getName();
            this.email = user.getEmail();
            this.role = user.getRole().toString();
            this.username = user.getUsername();
        }
    }

    public static class LoginResponse {
        public UserResponse user;
        public String message = "Login successful";

        public LoginResponse(User user) {
            this.user = new UserResponse(user);
        }
    }
}