// WellnessLog.java
package com.example.Wellnessapp.model;

import jakarta.persistence.*;

import java.sql.Date;

@Entity
public class WellnessLog {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer id;

    private Integer employeeId;
    private java.sql.Date logDate;
    private String mood;
    private Integer stressLevel;
    private Double sleepHours;
    private String notes;

    private Integer mealsLogged;
    private Integer calories;
    private Integer workouts;
    private Integer steps;

    // getters and setters

    public Integer getId() {
        return id;
    }

    public void setId(Integer id) {
        this.id = id;
    }

    public Integer getEmployeeId() {
        return employeeId;
    }

    public void setEmployeeId(Integer employeeId) {
        this.employeeId = employeeId;
    }

    public Date getLogDate() {
        return logDate;
    }

    public void setLogDate(Date logDate) {
        this.logDate = logDate;
    }

    public String getMood() {
        return mood;
    }

    public void setMood(String mood) {
        this.mood = mood;
    }

    public Integer getStressLevel() {
        return stressLevel;
    }

    public void setStressLevel(Integer stressLevel) {
        this.stressLevel = stressLevel;
    }

    public Double getSleepHours() {
        return sleepHours;
    }

    public void setSleepHours(Double sleepHours) {
        this.sleepHours = sleepHours;
    }

    public String getNotes() {
        return notes;
    }

    public void setNotes(String notes) {
        this.notes = notes;
    }

    public Integer getMealsLogged() {
        return mealsLogged;
    }

    public void setMealsLogged(Integer mealsLogged) {
        this.mealsLogged = mealsLogged;
    }

    public Integer getCalories() {
        return calories;
    }

    public void setCalories(Integer calories) {
        this.calories = calories;
    }

    public Integer getWorkouts() {
        return workouts;
    }

    public void setWorkouts(Integer workouts) {
        this.workouts = workouts;
    }

    public Integer getSteps() {
        return steps;
    }

    public void setSteps(Integer steps) {
        this.steps = steps;
    }
}
