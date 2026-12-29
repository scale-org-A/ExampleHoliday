package com.abctech.crm.dashboard.service.impl;

import com.abctech.crm.contract.entity.Contract;
import com.abctech.crm.contract.repository.ContractRepository;
import com.abctech.crm.contract.specification.ContractSpecification;
import com.abctech.crm.customer.repository.CustomerRepository;
import com.abctech.crm.customer.specification.CustomerSpecification;
import com.abctech.crm.dashboard.dto.DashboardResponse;
import com.abctech.crm.dashboard.service.DashboardService;
import com.abctech.crm.lead.repository.LeadRepository;
import com.abctech.crm.lead.specification.LeadSpecification;
import com.abctech.crm.opportunity.repository.OpportunityRepository;
import com.abctech.crm.opportunity.specification.OpportunitySpecification;
import com.abctech.crm.quotation.repository.QuotationRepository;
import com.abctech.crm.quotation.specification.QuotationSpecification;
import com.abctech.crm.user.entity.User;
import lombok.RequiredArgsConstructor;
import org.springframework.data.jpa.domain.Specification;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.*;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class DashboardServiceImpl implements DashboardService {

    private final CustomerRepository customerRepository;
    private final LeadRepository leadRepository;
    private final OpportunityRepository opportunityRepository;
    private final QuotationRepository quotationRepository;
    private final ContractRepository contractRepository;

    @Override
    public DashboardResponse getDashboardSummary() {
        long totalCustomers = customerRepository.count(Specification.where(CustomerSpecification.notDeleted()));
        long totalLeads = leadRepository.count(Specification.where(LeadSpecification.notDeleted()));
        long totalOpportunities = opportunityRepository.count(Specification.where(OpportunitySpecification.notDeleted()));
        long totalQuotations = quotationRepository.count(Specification.where(QuotationSpecification.notDeleted()));
        long totalContracts = contractRepository.count(Specification.where(ContractSpecification.notDeleted()));

        BigDecimal totalRevenue = contractRepository.sumActiveContractsValue();
        if (totalRevenue == null) {
            totalRevenue = BigDecimal.ZERO;
        }

        // Fetch all active contracts to construct monthly/yearly stats & top sales in Java for database-agnostic portability
        List<Contract> contracts = contractRepository.findAll(Specification.where(ContractSpecification.notDeleted()))
                .stream()
                .filter(c -> "ACTIVE".equals(c.getStatus()) || "SIGNED".equals(c.getStatus()))
                .collect(Collectors.toList());

        // 1. Monthly stats
        Map<String, List<Contract>> contractsByMonth = contracts.stream()
                .filter(c -> c.getStartDate() != null)
                .collect(Collectors.groupingBy(c -> {
                    LocalDate d = c.getStartDate();
                    return d.getYear() + "-" + String.format("%02d", d.getMonthValue());
                }));

        List<DashboardResponse.MonthlyStat> monthlyStats = new ArrayList<>();
        contractsByMonth.forEach((month, list) -> {
            BigDecimal rev = list.stream()
                    .map(Contract::getValue)
                    .filter(Objects::nonNull)
                    .reduce(BigDecimal.ZERO, BigDecimal::add);
            monthlyStats.add(new DashboardResponse.MonthlyStat(month, rev, list.size()));
        });
        monthlyStats.sort(Comparator.comparing(DashboardResponse.MonthlyStat::getMonth));

        // 2. Yearly stats
        Map<Integer, List<Contract>> contractsByYear = contracts.stream()
                .filter(c -> c.getStartDate() != null)
                .collect(Collectors.groupingBy(c -> c.getStartDate().getYear()));

        List<DashboardResponse.YearlyStat> yearlyStats = new ArrayList<>();
        contractsByYear.forEach((year, list) -> {
            BigDecimal rev = list.stream()
                    .map(Contract::getValue)
                    .filter(Objects::nonNull)
                    .reduce(BigDecimal.ZERO, BigDecimal::add);
            yearlyStats.add(new DashboardResponse.YearlyStat(year, rev, list.size()));
        });
        yearlyStats.sort(Comparator.comparing(DashboardResponse.YearlyStat::getYear));

        // 3. Top Sales
        Map<User, List<Contract>> contractsByOwner = contracts.stream()
                .filter(c -> c.getOwner() != null)
                .collect(Collectors.groupingBy(Contract::getOwner));

        List<DashboardResponse.TopSalesPerson> topSales = new ArrayList<>();
        contractsByOwner.forEach((owner, list) -> {
            BigDecimal rev = list.stream()
                    .map(Contract::getValue)
                    .filter(Objects::nonNull)
                    .reduce(BigDecimal.ZERO, BigDecimal::add);
            topSales.add(new DashboardResponse.TopSalesPerson(owner.getId(), owner.getUsername(), owner.getFullName(), rev, list.size()));
        });
        topSales.sort((s1, s2) -> s2.getTotalSales().compareTo(s1.getTotalSales())); // desc by sales volume

        return DashboardResponse.builder()
                .totalCustomers(totalCustomers)
                .totalLeads(totalLeads)
                .totalOpportunities(totalOpportunities)
                .totalQuotations(totalQuotations)
                .totalContracts(totalContracts)
                .totalRevenue(totalRevenue)
                .monthlyStats(monthlyStats)
                .yearlyStats(yearlyStats)
                .topSales(topSales)
                .build();
    }
}