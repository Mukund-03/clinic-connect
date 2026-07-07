package com.mb.clinicconnect.user.controller;

import com.mb.clinicconnect.user.service.UserService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/users")
@RequiredArgsConstructor
public class UserController {

        @GetMapping("/test")
        public String test() {
            return "JWT works!";
        }
    private final UserService userService;
}
