package com.example.service;

import com.example.model.Details;
import com.example.repository.DetailsRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class DetailsService {
    private final DetailsRepository detailsRepository;

    public Details saveDetails(Details details) {
        return detailsRepository.save(details);
    }
}
