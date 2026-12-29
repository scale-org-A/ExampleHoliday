package com.abctech.crm.campaign.service.impl;

import com.abctech.crm.campaign.dto.request.CreateCampaignRequest;
import com.abctech.crm.campaign.dto.request.UpdateCampaignRequest;
import com.abctech.crm.campaign.dto.response.CampaignResponse;
import com.abctech.crm.campaign.entity.Campaign;
import com.abctech.crm.campaign.mapper.CampaignMapper;
import com.abctech.crm.campaign.repository.CampaignRepository;
import com.abctech.crm.campaign.service.CampaignService;
import com.abctech.crm.common.PageResponse;
import com.abctech.crm.exception.DuplicateResourceException;
import com.abctech.crm.exception.ResourceNotFoundException;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.domain.Specification;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

/**
 * Campaign service implementation.
 */
@Slf4j
@Service
@RequiredArgsConstructor
@Transactional
public class CampaignServiceImpl implements CampaignService {

    private final CampaignRepository campaignRepository;
    private final CampaignMapper campaignMapper;

    @Override
    public CampaignResponse create(CreateCampaignRequest request) {
        if (campaignRepository.existsByNameAndIsDeletedFalse(request.getName())) {
            throw new DuplicateResourceException("Campaign", "name", request.getName());
        }

        Campaign campaign = Campaign.builder()
                .name(request.getName())
                .type(request.getType())
                .status(request.getStatus() != null ? request.getStatus() : "PLANNING")
                .budget(request.getBudget())
                .expectedRevenue(request.getExpectedRevenue())
                .actualCost(request.getActualCost())
                .startDate(request.getStartDate())
                .endDate(request.getEndDate())
                .description(request.getDescription())
                .build();

        Campaign saved = campaignRepository.save(campaign);
        log.info("Created campaign: {}", saved.getName());
        return campaignMapper.toResponse(saved);
    }

    @Override
    public CampaignResponse update(Long id, UpdateCampaignRequest request) {
        Campaign campaign = campaignRepository.findByIdAndIsDeletedFalse(id)
                .orElseThrow(() -> new ResourceNotFoundException("Campaign", id));

        if (request.getName() != null
                && !request.getName().equals(campaign.getName())
                && campaignRepository.existsByNameAndIdNotAndIsDeletedFalse(request.getName(), id)) {
            throw new DuplicateResourceException("Campaign", "name", request.getName());
        }

        if (request.getName() != null) campaign.setName(request.getName());
        if (request.getType() != null) campaign.setType(request.getType());
        if (request.getStatus() != null) campaign.setStatus(request.getStatus());
        if (request.getBudget() != null) campaign.setBudget(request.getBudget());
        if (request.getExpectedRevenue() != null) campaign.setExpectedRevenue(request.getExpectedRevenue());
        if (request.getActualCost() != null) campaign.setActualCost(request.getActualCost());
        if (request.getStartDate() != null) campaign.setStartDate(request.getStartDate());
        if (request.getEndDate() != null) campaign.setEndDate(request.getEndDate());
        if (request.getDescription() != null) campaign.setDescription(request.getDescription());

        Campaign saved = campaignRepository.save(campaign);
        log.info("Updated campaign: {}", saved.getName());
        return campaignMapper.toResponse(saved);
    }

    @Override
    @Transactional(readOnly = true)
    public CampaignResponse getById(Long id) {
        Campaign campaign = campaignRepository.findByIdAndIsDeletedFalse(id)
                .orElseThrow(() -> new ResourceNotFoundException("Campaign", id));
        return campaignMapper.toResponse(campaign);
    }

    @Override
    @Transactional(readOnly = true)
    public PageResponse<CampaignResponse> getAll(String search, String status, String type, Pageable pageable) {
        Specification<Campaign> spec = Specification.where(
                (root, query, cb) -> cb.equal(root.get("isDeleted"), false));

        if (search != null && !search.isBlank()) {
            String pattern = "%" + search.toLowerCase() + "%";
            spec = spec.and((root, query, cb) -> cb.or(
                    cb.like(cb.lower(root.get("name")), pattern),
                    cb.like(cb.lower(root.get("description")), pattern)
            ));
        }
        if (status != null && !status.isBlank()) {
            spec = spec.and((root, query, cb) -> cb.equal(root.get("status"), status));
        }
        if (type != null && !type.isBlank()) {
            spec = spec.and((root, query, cb) -> cb.equal(root.get("type"), type));
        }

        Page<Campaign> page = campaignRepository.findAll(spec, pageable);
        return PageResponse.of(page.map(campaignMapper::toResponse));
    }

    @Override
    @Transactional(readOnly = true)
    public List<CampaignResponse> getAllActive() {
        return campaignRepository.findAllActive()
                .stream()
                .map(campaignMapper::toResponse)
                .collect(Collectors.toList());
    }

    @Override
    public void delete(Long id) {
        Campaign campaign = campaignRepository.findByIdAndIsDeletedFalse(id)
                .orElseThrow(() -> new ResourceNotFoundException("Campaign", id));
        campaign.setIsDeleted(true);
        campaignRepository.save(campaign);
        log.info("Soft-deleted campaign: {}", campaign.getName());
    }
}
