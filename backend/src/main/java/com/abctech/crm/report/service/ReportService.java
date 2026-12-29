package com.abctech.crm.report.service;

import java.util.Map;

public interface ReportService {
    Map<String, Object> getRevenueReport(Integer year, Integer month);
    Map<String, Object> getCustomerReport();
    Map<String, Object> getContractReport();
    Map<String, Object> getEmployeeReport();
    byte[] exportExcel(String type);
    byte[] exportPdf(String type);
}