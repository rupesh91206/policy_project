package com.example.controller;

import com.example.model.Details;
import com.example.service.DetailsService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/details")
@RequiredArgsConstructor
@CrossOrigin(origins = "*")
public class DetailsController {
    private final DetailsService detailsService;

    @PostMapping
    public ResponseEntity<?> saveDetails(@RequestBody Details details) {
        try {
            Details saved = detailsService.saveDetails(details);
            return ResponseEntity.ok(saved);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }
}
