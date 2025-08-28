package com.example.model;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "details")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Details {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String firstname;

    @Column(nullable = false)
    private String lastname;

    @Column(nullable = false)
    private String gender;

    @Column(nullable = false)
    private java.sql.Date dob;

    @Column(nullable = false)
    private String smoking;
}
