package com.example.Wellnessapp.controller;

import com.example.Wellnessapp.model.WellnessLog;
import com.example.Wellnessapp.repository.WellnessLogRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@CrossOrigin(origins = "*")
@RestController
@RequestMapping("/api/wellnesslogs")
public class WellnessLogController {

    private final WellnessLogRepository repo;

    @Autowired
    public WellnessLogController(WellnessLogRepository repo) {
        this.repo = repo;
    }

    @GetMapping
    public List<WellnessLog> getAll(@RequestParam(required = false) Integer employee_id) {
        if (employee_id != null) {
            return repo.findByEmployeeId(employee_id);
        }
        return repo.findAll();
    }

    @GetMapping("/{id}")
    public ResponseEntity<WellnessLog> getById(@PathVariable Integer id) {
        return repo.findById(id)
                .map(wellnessLog -> new ResponseEntity<>(wellnessLog, HttpStatus.OK))
                .orElse(new ResponseEntity<>(HttpStatus.NOT_FOUND));
    }

    @PostMapping
    public ResponseEntity<WellnessLog> add(@RequestBody WellnessLog wellnessLog) {
        WellnessLog savedLog = repo.save(wellnessLog);
        return new ResponseEntity<>(savedLog, HttpStatus.CREATED);
    }

    @PutMapping("/{id}")
    public ResponseEntity<WellnessLog> update(@PathVariable Integer id, @RequestBody WellnessLog wellnessLog) {
        if (!repo.existsById(id)) {
            return new ResponseEntity<>(HttpStatus.NOT_FOUND);
        }
        wellnessLog.setId(id);
        WellnessLog updated = repo.save(wellnessLog);
        return new ResponseEntity<>(updated, HttpStatus.OK);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Integer id) {
        if (!repo.existsById(id)) {
            return new ResponseEntity<>(HttpStatus.NOT_FOUND);
        }
        repo.deleteById(id);
        return new ResponseEntity<>(HttpStatus.NO_CONTENT);
    }
}
