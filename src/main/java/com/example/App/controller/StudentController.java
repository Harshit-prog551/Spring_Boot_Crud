package com.example.App.controller;

import com.example.App.model.Student;
import com.example.App.service.StudentService;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;



@RestController
@RequestMapping("/students")
public class StudentController {

    @Autowired
    private StudentService stuService;


    @GetMapping
    public List<Student> getAllStudents(){
        return stuService.getAllStudents();
    }

    @PostMapping
    public String addStudent(@Valid @RequestBody Student student){
        stuService.addStudent(student);
        return "Student added successfully";
    }

    @DeleteMapping("/{id}")
    public String deleteStudent(@PathVariable int id){
        stuService.deleteStudent(id);
        return "Student deleted successfully";
    }

    @PutMapping("/{id}")
    public Student updateStudent(@PathVariable int id){
        return stuService.getStudentById(id);
    }

    @PutMapping
    public String updateStudent(@Valid @RequestBody Student student){
        stuService.updateStudent(student);
        return "Student updated successfully";
    }

}
