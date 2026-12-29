package com.abctech.crm.mapper;

import org.mapstruct.ReportingPolicy;

/**
 * Shared MapStruct configuration.
 * All mapper interfaces should reference this config.
 */
@org.mapstruct.MapperConfig(
        componentModel = "spring",
        unmappedTargetPolicy = ReportingPolicy.IGNORE,
        unmappedSourcePolicy = ReportingPolicy.IGNORE
)
public interface MapperConfig {
}
