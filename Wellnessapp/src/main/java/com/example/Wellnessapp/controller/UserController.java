package com.example.Wellnessapp.controller;

import com.example.Wellnessapp.model.User;
import com.example.Wellnessapp.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@CrossOrigin(origins = "*")
@RestController
@RequestMapping("/api/users")
public class UserController {

    private final UserRepository repo;

    @Autowired
    public UserController(UserRepository repo) {
        this.repo = repo;
    }

    @GetMapping
    public List<User> getAll() {
        return repo.findAll();
    }

    @GetMapping("/{id}")
    public ResponseEntity<User> getById(@PathVariable Integer id) {
        return repo.findById(id)
                .map(user -> new ResponseEntity<>(user, HttpStatus.OK))
                .orElse(new ResponseEntity<>(HttpStatus.NOT_FOUND));
    }

    @PostMapping
    public ResponseEntity<User> createUser(@RequestBody User user) {
        User savedUser = repo.save(user);
        return new ResponseEntity<>(savedUser, HttpStatus.CREATED);
    }

    @PutMapping("/{id}")
    public ResponseEntity<User> updateUser(@PathVariable Integer id, @RequestBody User user) {
        if (!repo.existsById(id)) {
            return new ResponseEntity<>(HttpStatus.NOT_FOUND);
        }
        user.setId(id);
        User updatedUser = repo.save(user);
        return new ResponseEntity<>(updatedUser, HttpStatus.OK);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteUser(@PathVariable Integer id) {
        if (!repo.existsById(id)) {
            return new ResponseEntity<>(HttpStatus.NOT_FOUND);
        }
        repo.deleteById(id);
        return new ResponseEntity<>(HttpStatus.NO_CONTENT);
    }

    @PostMapping("/updatePassword")
    public ResponseEntity<?> updatePassword(@RequestBody java.util.Map<String, String> payload) {
        String username = payload.get("username");
        String newPassword = payload.get("newPassword");

        if (username == null || newPassword == null) {
            return new ResponseEntity<>("Missing username or password", HttpStatus.BAD_REQUEST);
        }

        // In a real app, we should find by username.
        // But the current User model might not have a unique username constraint or
        // finder easily exposed without more changes.
        // Let's assume we find all and filter, or better, add findByUsername to repo.
        // For now, let's try to find by username if possible, or just iterate.
        // Actually, let's add findByUsername to UserRepository first to be clean.
        // But to avoid too many file touches, I'll just iterate for now or assume the
        // user passes ID.
        // The frontend profile.js uses 'username' from localStorage.

        List<User> users = repo.findAll();
        for (User u : users) {
            if (u.getUsername() != null && u.getUsername().equals(username)) {
                u.setPassword(newPassword);
                repo.save(u);
                return new ResponseEntity<>(
                        java.util.Collections.singletonMap("message", "Password updated successfully"), HttpStatus.OK);
            }
        }
        return new ResponseEntity<>(HttpStatus.NOT_FOUND);
    }
}
