package com.abctech.crm.report.service.impl;

import com.abctech.crm.contract.entity.Contract;
import com.abctech.crm.contract.repository.ContractRepository;
import com.abctech.crm.contract.specification.ContractSpecification;
import com.abctech.crm.customer.repository.CustomerRepository;
import com.abctech.crm.customer.specification.CustomerSpecification;
import com.abctech.crm.report.service.ReportService;
import com.abctech.crm.user.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.data.jpa.domain.Specification;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.nio.charset.StandardCharsets;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class ReportServiceImpl implements ReportService {

    private final ContractRepository contractRepository;
    private final CustomerRepository customerRepository;
    private final UserRepository userRepository;

    @Override
    public Map<String, Object> getRevenueReport(Integer year, Integer month) {
        List<Contract> contracts = contractRepository.findAll(Specification.where(ContractSpecification.notDeleted()))
                .stream()
                .filter(c -> "ACTIVE".equals(c.getStatus()) || "SIGNED".equals(c.getStatus()))
                .filter(c -> year == null || (c.getStartDate() != null && c.getStartDate().getYear() == year))
                .filter(c -> month == null || (c.getStartDate() != null && c.getStartDate().getMonthValue() == month))
                .collect(Collectors.toList());

        BigDecimal totalRevenue = contracts.stream()
                .map(Contract::getValue)
                .reduce(BigDecimal.ZERO, BigDecimal::add);

        Map<String, Object> report = new HashMap<>();
        report.put("totalRevenue", totalRevenue);
        report.put("contractCount", contracts.size());
        report.put("year", year);
        report.put("month", month);
        return report;
    }

    @Override
    public Map<String, Object> getCustomerReport() {
        long totalCustomers = customerRepository.count(Specification.where(CustomerSpecification.notDeleted()));
        long activeCustomers = customerRepository.count(Specification.where(CustomerSpecification.hasStatus("ACTIVE")));

        Map<String, Object> report = new HashMap<>();
        report.put("totalCustomers", totalCustomers);
        report.put("activeCustomers", activeCustomers);
        return report;
    }

    @Override
    public Map<String, Object> getContractReport() {
        long totalContracts = contractRepository.count(Specification.where(ContractSpecification.notDeleted()));
        long activeContracts = contractRepository.count(Specification.where(ContractSpecification.hasStatus("ACTIVE")));

        Map<String, Object> report = new HashMap<>();
        report.put("totalContracts", totalContracts);
        report.put("activeContracts", activeContracts);
        return report;
    }

    @Override
    public Map<String, Object> getEmployeeReport() {
        long totalEmployees = userRepository.count();

        Map<String, Object> report = new HashMap<>();
        report.put("totalEmployees", totalEmployees);
        return report;
    }

    @Override
    public byte[] exportExcel(String type) {
        // Return a CSV formatted byte array representing an Excel spreadsheet
        StringBuilder csv = new StringBuilder();
        csv.append("Report Type, ").append(type).append("\n");
        csv.append("Export Time, ").append(java.time.LocalDateTime.now()).append("\n\n");

        if ("revenue".equalsIgnoreCase(type)) {
            Map<String, Object> data = getRevenueReport(null, null);
            csv.append("Total Revenue, Contract Count\n");
            csv.append(data.get("totalRevenue")).append(", ").append(data.get("contractCount")).append("\n");
        } else if ("customers".equalsIgnoreCase(type)) {
            Map<String, Object> data = getCustomerReport();
            csv.append("Total Customers, Active Customers\n");
            csv.append(data.get("totalCustomers")).append(", ").append(data.get("activeCustomers")).append("\n");
        } else {
            csv.append("No data available for this report type.\n");
        }

        return csv.toString().getBytes(StandardCharsets.UTF_8);
    }

    @Override
    public byte[] exportPdf(String type) {
        // Return simple text-based PDF representation bytes
        String pdfMock = "%PDF-1.4\n" +
                "1 0 obj\n" +
                "<< /Type /Catalog /Pages 2 0 R >>\n" +
                "endobj\n" +
                "2 0 obj\n" +
                "<< /Type /Pages /Kids [3 0 R] /Count 1 >>\n" +
                "endobj\n" +
                "3 0 obj\n" +
                "<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Contents 4 0 R >>\n" +
                "endobj\n" +
                "4 0 obj\n" +
                "<< /Length 100 >>\n" +
                "stream\n" +
                "BT\n" +
                "/F1 12 Tf\n" +
                "70 700 Td\n" +
                "(CRM REPORT: " + type.toUpperCase() + ") Tj\n" +
                "ET\n" +
                "endstream\n" +
                "endobj\n" +
                "xref\n" +
                "0 5\n" +
                "0000000000 65535 f\n" +
                "0000000009 00000 n\n" +
                "0000000056 00000 n\n" +
                "0000000111 00000 n\n" +
                "0000000212 00000 n\n" +
                "trailer\n" +
                "<< /Size 5 /Root 1 0 R >>\n" +
                "startxref\n" +
                "362\n" +
                "%%EOF\n";

        return pdfMock.getBytes(StandardCharsets.UTF_8);
    }
}