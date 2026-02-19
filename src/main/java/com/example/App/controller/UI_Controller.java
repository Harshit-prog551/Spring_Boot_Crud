package com.example.App.controller;
import com.example.App.service.StudentService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;


@Controller
public class UI_Controller {

    @Autowired
    private StudentService stuService;

    @GetMapping("/")
    public String index(){

        return "index";
    }


}
