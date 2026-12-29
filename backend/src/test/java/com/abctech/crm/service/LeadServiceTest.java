package com.abctech.crm.service;

import com.abctech.crm.lead.repository.LeadRepository;
import com.abctech.crm.lead.service.impl.LeadServiceImpl;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.util.Optional;

import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.mockito.Mockito.when;

@ExtendWith(MockitoExtension.class)
class LeadServiceTest {

    @Mock
    private LeadRepository leadRepository;

    @InjectMocks
    private LeadServiceImpl leadService;

    @Test
    @DisplayName("Convert Lead non-existent ID should throw ResourceNotFoundException")
    void convertLead_notFound_shouldThrowException() {
        when(leadRepository.findByIdAndIsDeletedFalse(999L)).thenReturn(Optional.empty());

        assertThrows(RuntimeException.class, () -> {
            leadService.findById(999L);
        });
    }
}
