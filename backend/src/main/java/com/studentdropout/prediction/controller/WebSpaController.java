package com.studentdropout.prediction.controller;

import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.GetMapping;

@Controller
public class WebSpaController {

    /**
     * Forward non-API client routes to index.html for React SPA handling.
     */
    @GetMapping(value = {
        "/",
        "/login",
        "/register",
        "/dashboard",
        "/students",
        "/students/**",
        "/predict",
        "/counseling",
        "/chatbot",
        "/dataset",
        "/admin",
        "/notifications",
        "/profile"
    })
    public String forwardSpaRoutes() {
        return "forward:/index.html";
    }
}
