package com.example.App.service;


import com.example.App.model.Student;
import com.example.App.repository.StudentRepo;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.web.bind.annotation.RequestBody;

import java.util.List;

@Service
public class StudentService {

    @Autowired
    private StudentRepo stuRepo;


    //getAll
    public List<Student> getAllStudents(){
        return stuRepo.findAll();
    }

    //Add
    public void addStudent(Student student){
        stuRepo.save(student);
    }

    //delete
    public void deleteStudent(int id){
        stuRepo.deleteById(id);
    }

    //getById
    public Student getStudentById(int id){
        return stuRepo.findById(id).orElse(null);
    }

    //update student
    public void updateStudent(Student student){
        stuRepo.save(student);
    }
}
